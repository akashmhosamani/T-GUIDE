"""
Flask Backend for TnpB Guide RNA Design Tool
Provides off-target analysis using Cas-OFFinder with job-based architecture
"""

from flask import Flask, request, jsonify, send_from_directory, send_file, redirect
from flask_cors import CORS
from werkzeug.utils import safe_join
import subprocess
import tempfile
import os
import posixpath
import csv
import heapq
import mimetypes
import json
import hashlib
import uuid
import threading
import shutil
import gzip
import re
from datetime import datetime, timedelta
import config
import ucsc_map
import primer3
import twobitreader
import traceback
import sequence_locator

app = Flask(__name__, static_folder=None)

# Cap request bodies so an unbounded POST can't fill the disk (see MAX_UPLOAD_MB).
app.config['MAX_CONTENT_LENGTH'] = config.MAX_UPLOAD_MB * 1024 * 1024


# Gunicorn listens on 0.0.0.0:5010, so the tool also answers directly on
# http://<server-ip>:5010 — in plain HTTP, bypassing Apache. Apache preserves
# the original Host (ProxyPreserveHost On), so a request that arrives with any
# other Host came in through that side door and is sent to the canonical HTTPS
# address instead.
#
# Loop-safe by construction: a redirected request comes back through the proxy
# with the canonical Host, which is allowlisted, so it cannot bounce twice.
# The X-Forwarded-* check (Apache adds those; ProxyAddHeaders is not disabled)
# is a second, independent guard. Only GET/HEAD are redirected, so a job
# submission already in flight cannot be turned into a GET.
# Deployment-specific and OFF by default, so a fresh clone never redirects
# anywhere. Set TGUIDE_CANONICAL_URL to your own public HTTPS address to turn
# it on, and TGUIDE_ALLOWED_HOSTS to a comma-separated list of the Host values
# that should be served directly (the canonical host is added automatically).
BACKEND_PORT_FOR_HOSTS = os.environ.get('PORT') or str(getattr(config, 'BACKEND_PORT', 5010))
CANONICAL_URL = os.environ.get('TGUIDE_CANONICAL_URL', '').strip().rstrip('/')
_ALLOWED_HOSTS = {h.strip().lower() for h in
                  os.environ.get('TGUIDE_ALLOWED_HOSTS', '').split(',') if h.strip()}
if CANONICAL_URL:
    _host = CANONICAL_URL.split('://', 1)[-1].strip('/').lower()
    _ALLOWED_HOSTS |= {_host, 'www.' + _host}
_ALLOWED_HOSTS |= {'127.0.0.1', 'localhost',
                   f'127.0.0.1:{BACKEND_PORT_FOR_HOSTS}', f'localhost:{BACKEND_PORT_FOR_HOSTS}'}


@app.before_request
def _redirect_direct_port_access():
    # Not configured: serve every host directly. This is the default, and the
    # only sensible behaviour for someone running their own copy.
    if not CANONICAL_URL:
        return None
    if request.method not in ('GET', 'HEAD'):
        return None
    # Monitoring may well watch this on the raw address; never redirect it.
    if request.path == '/api/health':
        return None
    host = (request.headers.get('Host') or '').strip().lower()
    if not host or host in _ALLOWED_HOSTS:
        return None
    # Came through Apache, so leave it alone whatever the Host says.
    if request.headers.get('X-Forwarded-For') or request.headers.get('X-Forwarded-Server'):
        return None
    target = CANONICAL_URL + request.full_path[:-1] if request.full_path.endswith('?') \
        else CANONICAL_URL + request.full_path
    return redirect(target, code=302)


# Reject oversize bodies before any route runs: the routes wrap request.json in
# a broad `except Exception`, which would otherwise turn Flask's 413 into a 500.
@app.before_request
def _reject_oversize_body():
    limit = app.config['MAX_CONTENT_LENGTH']
    if request.content_length is not None and request.content_length > limit:
        return jsonify({'error': f'Request too large (limit {config.MAX_UPLOAD_MB} MB).'}), 413


@app.errorhandler(413)
def _too_large(e):
    return jsonify({'error': f'Request too large (limit {config.MAX_UPLOAD_MB} MB).'}), 413


# Browsers must trust the Content-Type rather than guess it from the content.
# Every script/style T-GUIDE serves is already labelled correctly, so nothing
# the pages load is affected. Set here because Apache is shared with other sites.
@app.after_request
def _security_headers(resp):
    resp.headers.setdefault('X-Content-Type-Options', 'nosniff')
    return resp

# Enable CORS for local development — restricted to our own origins rather than
# every site on the internet; the front end is same-origin so this is invisible
# to it. See config.CORS_ORIGINS.
if config.ENABLE_CORS:
    CORS(app, origins=config.CORS_ORIGINS)

# Global lock — only one Cas-OFFinder process runs at a time across all jobs
_cas_offinder_lock = threading.Lock()
_CAS_OFFINDER_COOLDOWN = 20  # seconds to let OS reclaim memory after each run

# ============================================================
# PRIMER DESIGN
# ============================================================

# Largest region /api/sequence will read out of a .2bit at once. Genes are far
# smaller than this; the cap just keeps a hand-typed range from eating RAM.
MAX_SEQUENCE_BP = 5_000_000


def _resolve_seq_id(genome, chrom):
    """Match a chromosome name to a .2bit sequence, with/without 'chr'."""
    if chrom in genome:
        return chrom
    if f"chr{chrom}" in genome:
        return f"chr{chrom}"
    if chrom.replace("chr", "") in genome:
        return chrom.replace("chr", "")
    return None


# Minimum distance (bp) between any primer and the 25-mer, used for submitted
# sequences. TnpB cuts at the distal end of the target, so a primer placed
# flush against the 25-mer sits exactly where the indel forms: that allele
# then fails to amplify and an edited sample reads as wild type. Measured on
# stored jobs, 19% of pairs land within 20 bp without this.


# TEEP is defined on a 20-nt protospacer: Marquart et al. (Nat Methods 2024)
# benchmarked TnpBmax at 20 bp with a 5'-TTGAT TAM, and the released CNN/RNN
# are built with seq_len=20 (ml/uzh-dqbm-cmi_TnpB), so no other length can be
# fed to them at all.
TEEP_SPACER_LEN = 20
# Selectable guide length. The lower bound is the native ISDra2 oRNA guide
# (16 nt); the upper bound is where a longer spacer stops being plausible.
MIN_SPACER_LEN = 16
MAX_SPACER_LEN = 25
# Shortest sequence worth submitting. Three things set this floor:
#  - the packed-2bit search needs 4 whole bytes after the phase lead, so below
#    19 bp some byte alignments have no searchable pattern at all and a sequence
#    that IS present is reported "not found" (proved: a 16 bp query is found
#    only when its genomic start is a multiple of 4);
#  - below TAM+spacer no guide can physically fit (25 bp at the default 20 nt
#    spacer with a 5 nt TAM);
#  - and measured TAM density makes anything near that floor futile: across 400
#    random rice windows, EVERY 25 bp window yielded zero ISDra2 guides, and
#    92% of 50 bp windows did. 100 bp is the round figure that is clear of all
#    three. Note that even at 100 bp about 79% of windows contain no TTGAT site,
#    which is why the empty-result message below has to be honest about why.
MIN_LOCATE_BP = 100
_REVCOMP = str.maketrans('ACGTNacgtn', 'TGCANtgcan')


def _revcomp(seq):
    return seq.translate(_REVCOMP)[::-1]


def teep_scoring_spacer(guide, chrom, genome_handle):
    """The 20-mer TEEP is scored on, for a guide of any user-chosen length.

    Every guide length shares the same TAM-proximal start, so the 20-mer is
    that same site read out to 20 nt: a shorter guide is extended with the
    genomic bases just past its distal end, a longer one is trimmed. The
    direction depends on the strand, because genomicPosition is always the
    leftmost (plus-strand) base of the TAM+spacer unit (see findAllGuides):
    on the plus strand the TAM is at that left edge, on the minus strand it is
    at the right edge and the protospacer runs leftwards.

    Returns None when the 20-mer cannot be read - no coordinates, unknown
    chromosome, a chromosome edge, or any non-ACGT base - so the caller can
    show "no score" instead of a 0.00 that reads as "predicted inactive".

    A 20-nt guide returns its own spacer untouched, so the default behaviour
    is bit-for-bit what it was before guide length became selectable.
    """
    spacer = (guide.get('spacer') or '').upper()
    if len(spacer) == TEEP_SPACER_LEN:
        return spacer

    if not genome_handle or not chrom:
        return None
    pos = guide.get('genomicPosition')
    if not pos:
        return None
    pam_len = len(guide.get('pam') or '')
    strand = str(guide.get('strand', '+'))
    length = len(spacer)
    if not length or not pam_len:
        return None

    try:
        seq_id = None
        for cand in (chrom, f'chr{chrom}', str(chrom).replace('chr', '')):
            if cand in genome_handle:
                seq_id = cand
                break
        if seq_id is None:
            return None

        # plus: TAM at the left edge, so extend to the right from pos
        # minus: TAM at the right edge, so the window starts further left
        start = int(pos) - 1
        if strand in ('-', '-1'):
            start -= (TEEP_SPACER_LEN - length)
        need = pam_len + TEEP_SPACER_LEN
        if start < 0 or start + need > len(genome_handle[seq_id]):
            return None

        raw = genome_handle[seq_id][start:start + need].upper()
        if strand in ('-', '-1'):
            raw = _revcomp(raw)
        out = raw[pam_len:pam_len + TEEP_SPACER_LEN]
        if len(out) != TEEP_SPACER_LEN or set(out) - set('ACGT'):
            return None
        return out
    except Exception as e:
        print(f"Could not read the scoring 20-mer at {chrom}:{pos}: {e}")
        return None


def design_primers(genome_key, chrom, target_pos, strand, genome_handle=None,
                   target_len=None):
    """
    Design primers flanking the target site using genomic context.
    Optionally accepts an existing TwoBitFile handle to reuse open files.
    """
    try:
        # 1. Validation
        if not genome_key or genome_key not in config.GENOMES:
            return None
            
        genome_path = config.GENOMES[genome_key]['path']
        if not os.path.exists(genome_path):
            return None

        # 2. Load Genome
        if genome_handle:
            genome = genome_handle
        else:
            genome = twobitreader.TwoBitFile(genome_path)
        
        # 3. Resolve Chromosome Name
        # Try exact match, then with/without 'chr'
        seq_id = None
        if chrom in genome:
            seq_id = chrom
        elif f"chr{chrom}" in genome:
            seq_id = f"chr{chrom}"
        elif chrom.replace("chr", "") in genome:
            seq_id = chrom.replace("chr", "")
            
        if not seq_id:
            print(f"Primer Design: Chromosome {chrom} not found in {genome_key}")
            return None

        # 4. Extract Context
        # Target pos is 1-based. Convert to 0-based index.
        # We want 500bp FLANKING the target.
        # The target guide is ~24bp.
        center = int(target_pos) - 1 # Convert to 0-based center
        
        # Define extraction window (Genome coordinates)
        # Grab 600bp upstream and 600bp downstream to be safe
        window_start = max(0, center - 600)
        window_end = center + 600
        
        # Read sequence
        sequence = genome[seq_id][window_start:window_end].upper()
        
        # Calculate where the target is within this snippet
        # SEQUENCE_TARGET = [start, length] relative to input sequence
        target_relative_start = center - window_start
        # The span Primer3 must not place a primer in: the TAM plus the spacer.
        # Defaults to 25 (a 5-nt TAM and the 20-nt default spacer) so a caller
        # that does not know the guide length behaves exactly as before.
        if not target_len or target_len < 1:
            target_len = 25
        
        # 5+6. Run Primer3 on the extracted window
        return _design_primers_on_template(sequence, target_relative_start,
                                           window_start, target_len)

    except Exception as e:
        print(f"Primer design failed: {e}")

    return None


def _design_primers_on_template(sequence, target_relative_start, window_start,
                                target_len=25, padding=0):
    """Run Primer3 against an explicit template and parse the pairs.

    Shared entry point for Primer3; the template is always genomic sequence
    read around the cut site by design_primers().

    `padding` would keep every primer at least that many bases away from the
    25-mer, so an indel at the cut site cannot land on a primer binding site
    (allele dropout) and readable room is left before the cut site in a Sanger
    trace. NOTE: no caller passes it any more, so it is 0 on every path.
    design_primers() has never passed it, and submitted sequences used to get
    20 bp through the since-removed design_primers_in_sequence(); they now go
    through the genome path, so all three input modes get identical primers.
    Turning it on would change gene-mode output, so it is left off.
    """
    # Widen the protected region by `padding` on each side, clamped to the
    # template so a guide near either end still gets a valid request.
    target_start = max(0, target_relative_start - padding)
    target_end = min(len(sequence), target_relative_start + target_len + padding)
    protected_len = target_end - target_start
    if protected_len < 1:
        return None

    results = primer3.bindings.design_primers(
        {
            'SEQUENCE_ID': 'TnpB_Target',
            'SEQUENCE_TEMPLATE': sequence,
            'SEQUENCE_TARGET': [target_start, protected_len]
        },
        {
            'PRIMER_OPT_SIZE': 20,
            'PRIMER_MIN_SIZE': 18,
            'PRIMER_MAX_SIZE': 23,
            'PRIMER_OPT_TM': 60.0,
            'PRIMER_MIN_TM': 57.0,
            'PRIMER_MAX_TM': 63.0,
            'PRIMER_MIN_GC': 20.0,
            'PRIMER_MAX_GC': 80.0,
            # Prioritize ~250bp amplicons, then widening ranges
            'PRIMER_PRODUCT_SIZE_RANGE': [[220, 280], [200, 350], [180, 500]],
            'PRIMER_NUM_RETURN': 5
        }
    )

    # Parse Results - Return ALL pairs
    primer_list = []
    num_returned = results.get('PRIMER_PAIR_NUM_RETURNED', 0)

    for i in range(num_returned):
        # Primer3 returns (start, len) tuple
        # Left: start is 5' end.
        # Right: start is 5' end on reverse strand.
        left_tuple = results.get(f'PRIMER_LEFT_{i}', (0,0))
        right_tuple = results.get(f'PRIMER_RIGHT_{i}', (0,0))

        pair = {
            'rank': i + 1,
            'left': results.get(f'PRIMER_LEFT_{i}_SEQUENCE', ''),
            'right': results.get(f'PRIMER_RIGHT_{i}_SEQUENCE', ''),
            'left_tm': round(results.get(f'PRIMER_LEFT_{i}_TM', 0), 1),
            'right_tm': round(results.get(f'PRIMER_RIGHT_{i}_TM', 0), 1),
            'product_size': results.get(f'PRIMER_PAIR_{i}_PRODUCT_SIZE', 0),
            'left_gc': round(results.get(f'PRIMER_LEFT_{i}_GC_PERCENT', 0), 1),
            'right_gc': round(results.get(f'PRIMER_RIGHT_{i}_GC_PERCENT', 0), 1),
            'left_pos': left_tuple,   # (start, len)
            'right_pos': right_tuple  # (start, len)
        }
        primer_list.append(pair)

    if primer_list:
        # Return context info as well for visualization
        return {
            'primers': primer_list,
            'context_seq': sequence,
            'context_start': window_start, # Genomic start of the window
            'target_relative_start': target_relative_start,
            'target_len': target_len
        }

    return None

# ============================================================
# FRONTEND SERVING (Unified Server Mode)
# ============================================================

@app.route('/api/health')
def health_check():
    """Health check endpoint for frontend to verify backend is running"""
    return jsonify({'status': 'ok', 'message': 'Backend is running'})

@app.route('/api/sequence', methods=['GET'])
def get_sequence():
    """Extract a genomic region from a local .2bit.

    For assemblies Ensembl no longer serves (see local_only in script.js),
    this replaces Ensembl's /sequence/region. Coordinates are 1-based and
    inclusive, matching Ensembl, and the response uses the same 'seq' key.
    """
    genome_key = request.args.get('genome', '')
    chrom = request.args.get('chrom', '')
    try:
        start = int(request.args.get('start', ''))
        end = int(request.args.get('end', ''))
    except ValueError:
        return jsonify({'error': 'start and end must be integers'}), 400

    genome_config = config.GENOMES.get(genome_key)
    if not genome_config:
        return jsonify({'error': f'Unknown genome {genome_key}'}), 404
    genome_path = genome_config['path']
    if not os.path.exists(genome_path):
        return jsonify({'error': 'Genome file not available'}), 503
    if start < 1 or end < start:
        return jsonify({'error': 'Invalid range'}), 400
    if end - start + 1 > MAX_SEQUENCE_BP:
        return jsonify({'error': f'Region exceeds {MAX_SEQUENCE_BP} bp'}), 400

    try:
        genome = twobitreader.TwoBitFile(genome_path)
        seq_id = _resolve_seq_id(genome, chrom)
        if seq_id is None:
            return jsonify({'error': f'Chromosome {chrom} not in {genome_key}'}), 404
        chrom_len = len(genome[seq_id])
        if start > chrom_len:
            return jsonify({'error': 'Start is past the end of the chromosome'}), 400
        stop = min(end, chrom_len)
        seq = genome[seq_id][start - 1:stop].upper()
    except Exception as e:
        print(f"Error reading sequence {genome_key}:{chrom}:{start}-{end}: {e}")
        return jsonify({'error': 'Could not read the sequence from the genome file.'}), 500

    return jsonify({'seq': seq, 'chrom': seq_id, 'start': start, 'end': stop})

# Longest sequence we will try to locate. Kept equal to the front end's
# MAX_SEQUENCE_LENGTH (static/js/script.js) so the API cannot accept a sequence
# the tool itself would refuse; change both together.
MAX_LOCATE_BP = 500_000


@app.route('/api/locate', methods=['POST'])
def locate_sequence():
    """Find a submitted sequence's exact position in the selected genome.

    Exact matches only (N is a wildcard); nothing fuzzy. A miss is a normal
    200 response with status != 'found' -- the caller then designs guides on
    the submitted sequence with no genomic claims, which is what the tool did
    before this endpoint existed.

    Alt scaffolds are searched but ranked, never dropped: an alt is an
    alternate representation of a region already in the primary assembly, so a
    hit there is the same locus written twice rather than a second place. See
    _is_alt_scaffold(). Unplaced scaffolds are NOT alts and are real loci.
    """
    data = request.json or {}
    genome_key = data.get('genome', '')
    sequence = data.get('sequence', '')

    genome_config = config.GENOMES.get(genome_key)
    if not genome_config:
        return jsonify({'error': f'Unknown genome {genome_key}'}), 404
    genome_path = genome_config.get('path')
    if not genome_path or not os.path.exists(genome_path):
        return jsonify({'error': 'Genome file not available'}), 503
    if not isinstance(sequence, str) or not sequence.strip():
        return jsonify({'error': 'No sequence supplied'}), 400
    if len(sequence) > MAX_LOCATE_BP:
        return jsonify({'error': f'Sequence exceeds {MAX_LOCATE_BP} bp'}), 400
    # Too short: answered as a normal result with its own status, not a 4xx, so
    # the page can say WHY instead of falling back to "not found" - which would
    # be untrue, since a short sequence is usually present many times over.
    if len(''.join(sequence.split())) < MIN_LOCATE_BP:
        return jsonify({
            'status': 'too_short', 'genome': genome_key, 'hits': [],
            'primaries': [], 'alts': [], 'chosen': None, 'ambiguous': False,
            'onAltOnly': False, 'seconds': 0,
            'reason': f'shorter than {MIN_LOCATE_BP} bp'})

    # Where a sequence sits in a genome cannot change, so the answer is cached
    # on the job itself. The scan is client-driven, so reloading the page while
    # a job is still pending restarts it and would otherwise rescan the whole
    # genome again — on human that is ~15 s of work for an answer we already
    # had. Keyed by a sha256 of the cleaned sequence plus the genome, so a
    # different sequence in the same job can never hit it.
    job_id = data.get('jobId')
    seq_key = hashlib.sha256(
        (genome_key + '|' + ''.join(sequence.split()).upper()).encode()
    ).hexdigest()
    metadata = get_job_metadata(job_id) if job_id else None
    if metadata:
        cached = metadata.get('locateCache')
        if cached and cached.get('key') == seq_key:
            payload = dict(cached['result'])
            payload['cached'] = True
            return jsonify(payload)

    try:
        status, hits, stats = sequence_locator.find_sequence(genome_path, sequence)
    except Exception as e:
        print(f"Error locating sequence in {genome_key}: {e}")
        return jsonify({'error': 'Could not search the genome file.'}), 500

    primaries = [h for h in hits if not _is_alt_scaffold(h['chrom'])]
    alts = [h for h in hits if _is_alt_scaffold(h['chrom'])]

    # One real locus (plus any number of alternate representations of it) needs
    # no question put to the user; two real loci do.
    if len(primaries) == 1:
        chosen, ambiguous = primaries[0], False
    elif len(primaries) > 1:
        chosen, ambiguous = None, True
    elif len(alts) == 1:
        chosen, ambiguous = alts[0], False
    else:
        chosen, ambiguous = None, len(alts) > 1

    payload = {
        'status': status,
        'genome': genome_key,
        'reason': stats.get('reason'),
        'hits': hits,
        'primaries': primaries,
        'alts': alts,
        'chosen': chosen,
        'ambiguous': ambiguous,
        'onAltOnly': bool(chosen) and _is_alt_scaffold(chosen['chrom']),
        'seconds': stats.get('seconds_total', stats.get('seconds')),
    }

    # Remember it on the job, so a reload does not repeat the scan. Failing to
    # write the cache must never fail the request.
    if metadata is not None:
        try:
            metadata['locateCache'] = {'key': seq_key, 'result': payload}
            _write_job_metadata(job_id, metadata)
        except Exception as e:
            print(f"Could not cache locate result for {job_id}: {e}")

    return jsonify(payload)


@app.route('/')
def serve_home():
    # This distribution ships the tool page only, so the site root is the tool.
    if not os.path.exists(os.path.join(os.getcwd(), 'tool.html')):
        return "Error: page not found", 404
    return send_from_directory(os.getcwd(), 'tool.html')

@app.route('/tool')
def serve_tool():
    if not os.path.exists(os.path.join(os.getcwd(), 'tool.html')):
        return "Error: page not found", 404
    return send_from_directory(os.getcwd(), 'tool.html')

# Extensions that must never be served, matched ANYWHERE in the path rather
# than only at the end. endswith() alone let `backend.py.bak_20261016` through —
# it ends in `.bak_20261016`, not `.py` — so the whole backend source was
# downloadable over HTTP.
_BLOCKED_EXT_RE = re.compile(
    r'\.(py|pyc|pyo|pyw|sh|bash|bat|cmd|log|bak|old|orig|save|swp|sql|sqlite3?|db|'
    r'ini|cfg|conf|env|key|pem|crt|p12|pfx)(?=$|[._-])',
    re.IGNORECASE)

# Directories the browser never needs. genomes/ held multi-GB .2bit files that
# anyone could pull repeatedly; ml/ holds model weights; env/ is the whole
# virtualenv; _backups/ is where *.bak* files now live.
_BLOCKED_DIRS = ('jobs/', '__pycache__/', 'genomes/', 'ml/', 'env/', '_backups/')

# Internal notes and files no page loads. The backend reads data/ from disk
# (UCSC chromosome aliases), never over HTTP. The `data/visitor_` prefix is
# kept as a guard only: this distribution has no visitor tracking, so no such
# file is ever written.
_BLOCKED_PATHS = ('docs/', 'deployment/', 'data/chromalias/', 'data/visitor_', 'requirements.txt')

# Anchored to this file, not os.getcwd(), so what is served cannot change with
# the process's working directory.
_WEB_ROOT = os.path.dirname(os.path.abspath(__file__))


@app.route('/<path:path>')
def serve_static(path):
    """Serve front-end files, refusing source code, logs and internal data."""
    lowered = path.lower()

    # 1. Block source code, logs, backups and credential-ish files
    if _BLOCKED_EXT_RE.search(lowered):
        return "Access denied", 403

    # 2. Block hidden files, in any path segment
    if any(seg.startswith('.') for seg in lowered.split('/') if seg):
        return "Access denied", 403

    # 3. Block internal directories (force API usage) and internal files.
    #    Checked on the cleaned-up path as well, because Apache passes `//`
    #    through and `data//visitor_count.json` would not start with
    #    `data/visitor_`. Normal paths are unchanged by normpath.
    normalized = posixpath.normpath(lowered).lstrip('/')
    blocked = _BLOCKED_DIRS + _BLOCKED_PATHS
    if lowered.startswith(blocked) or normalized.startswith(blocked):
        return "Access denied (Use API)", 403

    # 4. Serve a precompressed sibling when one exists and is not older than
    #    the file it mirrors. The gene CSVs the autocomplete loads are the
    #    reason: rice japonica is 2.7 MB of text that gzips to ~0.8 MB, and
    #    nothing in front of this app compresses. A stale .gz is ignored
    #    rather than served, so rebuilding a CSV can never ship old data.
    #    The checks above all ran on the requested path, so this cannot be
    #    used to reach something they refused.
    #    safe_join is what resolves the path here: plain os.path.join would
    #    follow a `..` straight out of the web root, which send_from_directory
    #    (below) would have refused.
    if 'gzip' in request.headers.get('Accept-Encoding', ''):
        plain = safe_join(_WEB_ROOT, path)
        packed = (plain + '.gz') if plain else None
        try:
            fresh = (packed and os.path.isfile(packed) and os.path.isfile(plain) and
                     os.path.getmtime(packed) >= os.path.getmtime(plain))
        except OSError:
            fresh = False
        if fresh:
            resp = send_file(packed, conditional=True,
                             mimetype=mimetypes.guess_type(plain)[0] or 'application/octet-stream')
            resp.headers['Content-Encoding'] = 'gzip'
            resp.headers['Vary'] = 'Accept-Encoding'
            return resp

    return send_from_directory(_WEB_ROOT, path)

# ============================================================
# JOB SYSTEM CONFIGURATION
# ============================================================ 

# Absolute and anchored to this file, never relative: cleanup_expired_jobs()
# deletes directories under here. A relative 'jobs/active' would follow the
# process's working directory, so starting the server from elsewhere could
# point deletion at an unrelated folder.
JOBS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'jobs', 'active')
JOB_ID_PREFIX = 'tnpb_'
JOB_ID_RE = re.compile(r'^tnpb_[0-9a-f]{10}$')   # generate_job_id(): prefix + uuid4().hex[:10]
JOB_RETENTION_HOURS = 48

# Ensure jobs directory exists
os.makedirs(JOBS_DIR, exist_ok=True)

# ============================================================ 
# UTILITY FUNCTIONS
# ============================================================ 

def validate_dna_sequence(seq):
    """Validate that sequence contains only valid DNA bases"""
    valid_bases = set('ACGTNRYSWKMBDHV')  # Include IUPAC codes
    return all(c in valid_bases for c in seq.upper())


def validate_guide_sequence(seq):
    """Validate that guide contains only ACGT"""
    return all(c in 'ACGT' for c in seq.upper())


# ============================================================ 
# JOB MANAGEMENT FUNCTIONS
# ============================================================ 

def generate_job_id():
    """Generate unique job ID"""
    unique = uuid.uuid4().hex[:10]
    return f"{JOB_ID_PREFIX}{unique}"


def create_job(parameters):
    """Create new job directory and metadata"""
    job_id = generate_job_id()
    job_dir = os.path.join(JOBS_DIR, job_id)
    os.makedirs(job_dir, exist_ok=True)

    metadata =  {
        'jobId': job_id,
        'created': datetime.utcnow().isoformat() + 'Z',
        'expires': (datetime.utcnow() + timedelta(hours=JOB_RETENTION_HOURS)).isoformat() + 'Z',
        'status': 'pending',
        'parameters': parameters,
        'progress': {'step': 'initializing', 'percent': 0, 'message': 'Job submitted'},
        'error': None
    }
    
    with open(os.path.join(job_dir, 'metadata.json'), 'w') as f:
        json.dump(metadata, f, indent=2)
    
    print(f"Created job: {job_id}")
    return job_id


def get_job_metadata(job_id):
    """Load job metadata"""
    metadata_path = os.path.join(JOBS_DIR, job_id, 'metadata.json')
    if not os.path.exists(metadata_path):
        return None
    
    with open(metadata_path, 'r') as f:
        return json.load(f)


def _write_job_metadata(job_id, metadata):
    """Write atomically so concurrent status polls never read a half-written file"""
    metadata_path = os.path.join(JOBS_DIR, job_id, 'metadata.json')
    tmp_path = metadata_path + '.tmp'
    with open(tmp_path, 'w') as f:
        json.dump(metadata, f, indent=2)
    os.replace(tmp_path, metadata_path)


def update_job_status(job_id, status, progress=None, error=None):
    """Update job status and progress"""
    metadata = get_job_metadata(job_id)
    if not metadata:
        return False
    
    metadata['status'] = status
    if progress:
        metadata['progress'] = progress
    if error:
        metadata['error'] = error
    
    _write_job_metadata(job_id, metadata)

    print(f"Job {job_id}: {status} - {progress.get('message') if progress else ''}")
    return True


def save_job_results(job_id, results):
    """Save complete results"""
    job_dir = os.path.join(JOBS_DIR, job_id)
    with open(os.path.join(job_dir, 'results.json'), 'w') as f:
        json.dump(results, f, indent=2)
    print(f"Saved results for job: {job_id}")


def get_job_results(job_id):
    """Load job results"""
    results_path = os.path.join(JOBS_DIR, job_id, 'results.json')
    if not os.path.exists(results_path):
        return None
    
    with open(results_path, 'r') as f:
        return json.load(f)


def _safe_remove_job_dir(job_id):
    """Delete ONE job directory, or refuse and return False.

    This is the only place in T-GUIDE that deletes a tree, so every guard
    below is deliberate and
    independent — a single one holding is enough to keep deletion inside
    jobs/active:

      1. the name must look exactly like a generated job id (tnpb_ + 10 hex),
         so an unrelated folder that somehow lands in jobs/active is left alone;
      2. the name must be a bare filename — no separators, no '..', so it can
         never climb out of JOBS_DIR;
      3. the resolved path must still sit directly inside the resolved
         JOBS_DIR, which catches symlinked parents;
      4. it must not itself be a symlink (deleting the link's target would
         reach outside), and it must be a real directory.

    Refusals are loud rather than silent: a job directory that trips a guard is
    a bug worth seeing, not something to quietly skip.
    """
    if not JOB_ID_RE.match(job_id or ''):
        print(f"REFUSING to delete '{job_id}': not a job id")
        return False
    if job_id != os.path.basename(job_id) or os.path.isabs(job_id):
        print(f"REFUSING to delete '{job_id}': not a bare directory name")
        return False

    target = os.path.join(JOBS_DIR, job_id)
    root = os.path.realpath(JOBS_DIR)
    real = os.path.realpath(target)
    if os.path.dirname(real) != root:
        print(f"REFUSING to delete '{job_id}': {real} is outside {root}")
        return False
    if os.path.islink(target):
        print(f"REFUSING to delete '{job_id}': it is a symlink")
        return False
    if not os.path.isdir(target):
        print(f"REFUSING to delete '{job_id}': not a directory")
        return False

    try:
        shutil.rmtree(target)
    except OSError as e:
        print(f"Could not remove expired job {job_id}: {e}")
        return False
    return True


def cleanup_expired_jobs():
    """Delete jobs past JOB_RETENTION_HOURS. Run by the janitor thread.

    A job still queued or running is never deleted, however old it looks: a
    long job that outlives its own expiry stamp must not have its directory
    pulled out from under it. Anything unreadable is skipped rather than
    allowed to abort the whole sweep.
    """
    if not os.path.exists(JOBS_DIR):
        return 0
    now = datetime.utcnow()
    cleaned = 0

    for job_id in os.listdir(JOBS_DIR):
        metadata = get_job_metadata(job_id)
        if not metadata:
            continue
        if metadata.get('status') in ('queued', 'running'):
            continue
        raw = metadata.get('expires')
        if not raw:
            continue
        try:
            expires = datetime.fromisoformat(str(raw).replace('Z', ''))
        except ValueError:
            continue
        if now > expires:
            if not _safe_remove_job_dir(job_id):
                continue
            print(f"Cleaned up expired job: {job_id}")
            cleaned += 1

    if cleaned > 0:
        print(f"Total expired jobs cleaned: {cleaned}")

    return cleaned


def janitor_loop():
    """Delete expired jobs now, then once an hour.

    The 48 h retention existed since the beginning but nothing ever called
    cleanup_expired_jobs(), so jobs accumulated for months (126 stale jobs /
    322 MB by 2026-10-19). Startup alone is not enough — the service can run
    for weeks between restarts — hence the hourly tick.
    """
    while True:
        try:
            cleanup_expired_jobs()
        except Exception as e:
            print(f"Janitor error: {e}")
        time.sleep(3600)


# ============================================================ 
# CAS-OFFINDER EXECUTION
# ============================================================ 

class CasOffinderError(RuntimeError):
    def __init__(self, returncode, stderr):
        super().__init__(f"Cas-OFFinder failed with exit code {returncode}:\n{stderr}")
        self.returncode = returncode


# Cas-OFFinder 2.4.1 (POCL CPU) can segfault while loading a 2bit when a
# sequence's length falls in a ~15 bp band just below its internal block size
# (e.g. cow chr13, 83,472,345 bp, with a 25-nt pattern). The same sequence
# as FASTA runs fine, so on a segfault the file is retried once as FASTA.
_SEGFAULT = -11


def _write_2bit_as_fasta(twobit_path, fasta_path, block=10_000_000):
    """Stream every sequence of a .2bit file into a FASTA file (low memory)."""
    tb = twobitreader.TwoBitFile(twobit_path)
    with open(fasta_path, 'w') as f:
        for name, length in tb.sequence_sizes().items():
            f.write(f'>{name}\n')
            for start in range(0, length, block):
                chunk = str(tb[name][start:min(length, start + block)])
                for i in range(0, len(chunk), 60):
                    f.write(chunk[i:i + 60] + '\n')


class _OffTargetCollector:
    """
    Gathers Cas-OFFinder hits for a batch of guides.

    Every hit is counted per mismatch level, so the reported counts are true
    genome-wide totals. Only MAX_OFFTARGETS_PER_GUIDE hits are kept per guide,
    and they are the ones most likely to be cleaved rather than simply the ones
    with the fewest mismatches: a site is ranked by how far its innermost
    mismatch lies from the TAM, because the TAM-proximal seed is the
    specificity determinant (Marquart et al. 2024, and see SEED_LEN below).
    A site differing only at the TAM-distal end therefore survives truncation
    while a site with fewer but TAM-proximal mismatches may not.

    An exact match has no mismatches at all, so it ranks above everything and
    is always retained. That matters because the worker identifies the guide's
    own on-target site among the stored hits and removes it by coordinate
    identity.
    """
    def __init__(self, guide_ids, limit, guide_meta=None):
        self.limit = limit
        self.totals = {gid: {} for gid in guide_ids}
        self.kept = {gid: [] for gid in guide_ids}   # min-heap on the rank key
        self.meta = guide_meta or {}                 # gid -> (spacer, pam_len, tam_first)
        self._tick = 0

    def _innermost(self, guide_id, hit):
        """Distance from the TAM of the mismatch nearest to it, or spacer
        length + 1 when the site matches exactly. Larger is more dangerous."""
        m = self.meta.get(guide_id)
        if not m:
            return 0
        spacer, pam_len, tam_first = m
        seq = str(hit.get('targetSequence') or '').upper()
        L = len(spacer)
        if not L or len(seq) != L + pam_len:
            return 0
        part = seq[pam_len:] if tam_first else seq[:L]
        best = L + 1
        for i, (a, b) in enumerate(zip(spacer, part)):
            if a != b:
                pos = (i + 1) if tam_first else (L - i)
                if pos < best:
                    best = pos
        return best

    def add(self, guide_id, hit):
        if guide_id not in self.totals:
            return
        mm = hit['mismatches']
        self.totals[guide_id][mm] = self.totals[guide_id].get(mm, 0) + 1
        # The tick keeps keys unique, so the heap never has to compare the hit
        # dicts themselves (which are not orderable).
        self._tick += 1
        key = (self._innermost(guide_id, hit), -mm, self._tick)
        heap = self.kept[guide_id]
        if len(heap) < self.limit:
            heapq.heappush(heap, (key, hit))
        elif key > heap[0][0]:
            heapq.heapreplace(heap, (key, hit))

    def best_hits(self):
        out = {}
        for gid, heap in self.kept.items():
            out[gid] = [hit for _k, hit in sorted(heap, key=lambda x: x[0], reverse=True)]
        return out


def _run_offinder_with_fallback(guides_data, mismatches, pam_orientation, genome_path, collector):
    try:
        _run_offinder_on_path(guides_data, mismatches, pam_orientation, genome_path, collector)
    except CasOffinderError as e:
        if e.returncode != _SEGFAULT or not genome_path.endswith('.2bit'):
            raise
        print(f"  Cas-OFFinder crashed on {os.path.basename(genome_path)}; retrying as FASTA")
        with tempfile.TemporaryDirectory() as tmpdir:
            fasta_path = os.path.join(tmpdir, os.path.basename(genome_path)[:-5] + '.fa')
            _write_2bit_as_fasta(genome_path, fasta_path)
            _run_offinder_on_path(guides_data, mismatches, pam_orientation, fasta_path, collector)


def _is_alt_scaffold(name):
    """True for alt-locus sequences, which must not be counted as off-targets.

    An alt scaffold is an alternate representation of a region that is already
    in the primary assembly (zebrafish `ALT_CTG*`, human `HSCHR*` / `*PATCH*`),
    not an additional place in the genome. A hit there duplicates one already
    counted on a chromosome, and because the name differs from the gene's
    chromosome the self-hit filter below cannot recognise it — so a guide's own
    target site came back as a 0-mismatch "off-target". Verified on zebrafish:
    for every alt hit, the same guide also had a hit on that alt's parent
    chromosome, so dropping them loses no site.

    Filtered here, at ingestion, so alt hits reach neither the stored list nor
    the genome-wide totals (which are counted separately from the capped list).
    """
    n = str(name).upper()
    return n.startswith('ALT_CTG') or n.startswith('HSCHR') or 'PATCH' in n


def _run_offinder_on_path(guides_data, mismatches, pam_orientation, genome_path, collector):
    """
    Core Cas-OFFinder runner. Runs against a single genome path and adds
    every hit for the guides in guides_data to collector.
    """
    with tempfile.TemporaryDirectory() as tmpdir:
        input_path  = os.path.join(tmpdir, "input.txt")
        output_path = os.path.join(tmpdir, "output.txt")

        first_guide = guides_data[0]
        pam_len     = len(first_guide['pam'])
        guide_len   = len(first_guide['guide'])
        pattern     = ("N" * guide_len) + first_guide['pam'] if pam_orientation == '3prime' \
                      else first_guide['pam'] + ("N" * guide_len)

        try:
            with open(input_path, "w") as f:
                f.write(genome_path + "\n")
                f.write(pattern + "\n")
                valid_guides = 0
                for gd in guides_data:
                    if not validate_guide_sequence(gd['guide']):
                        print(f"  WARNING: Skipping invalid guide {gd['id']}: {gd['guide']}")
                        continue
                    query_seq = gd['guide'] + ("N" * pam_len) if pam_orientation == '3prime' \
                                else ("N" * pam_len) + gd['guide']
                    f.write(f"{query_seq} {mismatches} {gd['id']}\n")
                    valid_guides += 1
            print(f"  Valid guides written: {valid_guides}/{len(guides_data)}")
        except Exception as e:
            print(f"ERROR: Failed to write input file: {e}")
            traceback.print_exc()
            return

        cmd = [config.CAS_OFFINDER_PATH, input_path, config.COMPUTE_DEVICE, output_path]

        start_time = time.time()
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=config.OFFINDER_TIMEOUT)
        elapsed = time.time() - start_time
        print(f"  Cas-OFFinder finished in {elapsed:.2f}s (exit {result.returncode})")

        if result.returncode != 0:
            raise CasOffinderError(result.returncode, result.stderr)

        if os.path.exists(output_path):
            with open(output_path, 'r') as f:
                for row in csv.reader(f, delimiter='\t'):
                    if not row or len(row) != 7:
                        continue
                    if _is_alt_scaffold(row[1]):
                        continue
                    collector.add(row[6], {
                        'chromosome':     row[1],
                        'position':       int(row[2]),
                        'targetSequence': row[3],
                        'strand':         row[4],
                        'mismatches':     int(row[5]),
                        'guideId':        row[6],
                    })


def run_cas_offinder_batch(guides_data, mismatches, pam_orientation='5prime', genome_key='hg38'):
    """
    Run Cas-OFFinder for multiple guides in a single batch against the
    whole assembly.

    Returns (hits, totals): hits = {guide_id: [off_target, ...]} limited to
    the MAX_OFFTARGETS_PER_GUIDE lowest-mismatch hits; totals =
    {guide_id: {mismatches: count}} over ALL hits genome-wide.
    """
    genome_config = config.GENOMES.get(genome_key)
    if not genome_config:
        print(f"ERROR: Invalid genome key: {genome_key}")
        return {}, {}

    if not guides_data:
        print("WARNING: No guides provided to batch analysis")
        return {}, {}

    # The collector ranks hits by where their mismatches fall, so it needs each
    # guide's spacer and motif length.
    _tam_first = pam_orientation != '3prime'
    guide_meta = {gd['id']: (str(gd.get('guide') or '').upper(),
                             len(str(gd.get('pam') or '')),
                             _tam_first)
                  for gd in guides_data}
    collector = _OffTargetCollector([gd['id'] for gd in guides_data],
                                    config.MAX_OFFTARGETS_PER_GUIDE, guide_meta)

    print(f"\n{'='*60}")
    print(f"BATCH ANALYSIS STARTED")
    print(f"  Genome: {genome_config['name']}")
    print(f"  Guides: {len(guides_data)}")
    print(f"  PAM Orientation: {pam_orientation}")
    print(f"  Max Mismatches: {mismatches}")
    print(f"{'='*60}")

    try:
        # One file per assembly: Cas-OFFinder searches it in a single pass.
        genome_path = genome_config.get('path')
        if not genome_path or not os.path.isfile(genome_path):
            raise RuntimeError(
                f"Genome '{genome_key}' is not installed. Expected {genome_path}. "
                f"See GENOMES.md for how to download it."
            )

        print(f"\nExecuting Cas-OFFinder...")
        _run_offinder_with_fallback(guides_data, mismatches, pam_orientation,
                                    genome_path, collector)

        hits = collector.best_hits()
        found = sum(sum(t.values()) for t in collector.totals.values())
        print(f"\n  Off-targets found: {found}; retained: {sum(len(v) for v in hits.values())}")
        return hits, collector.totals

    except subprocess.TimeoutExpired:
        print(f"ERROR: Cas-OFFinder timed out after {config.OFFINDER_TIMEOUT} seconds")
        raise RuntimeError(f"Cas-OFFinder timed out after {config.OFFINDER_TIMEOUT} seconds")
    except Exception as e:
        print(f"ERROR: Exception during Cas-OFFinder execution:\n  {e}")
        traceback.print_exc()
        raise e


# ============================================================ 
# API ENDPOINTS
# ============================================================ 

@app.route('/api/submit_job', methods=['POST'])
def submit_job():
    try:
        data = request.json
        if 'mode' not in data or 'genome' not in data or 'protein' not in data:
            return jsonify({'error': 'Missing required fields'}), 400

        # Guide length is stored on the job and handed back to the browser, so
        # it is coerced here rather than trusted. Out of range or unparsable
        # means the default, which is also what the browser falls back to.
        if 'spacerLength' in data:
            try:
                want = int(data['spacerLength'])
            except (TypeError, ValueError):
                want = TEEP_SPACER_LEN
            data['spacerLength'] = want if MIN_SPACER_LEN <= want <= MAX_SPACER_LEN else TEEP_SPACER_LEN

        job_id = create_job(data)

        return jsonify({
            'jobId': job_id,
            'url': f'?jobId={job_id}',
            'status': 'created',
            'estimatedTime': '2-5 minutes'
        })
        
    except Exception as e:
        print(f"Error submitting job: {e}")
        return jsonify({'error': 'Could not create the job.'}), 500


def get_queue_position(job_id, status):
    """
    1-based position of a waiting job in the whole pipeline, in real order:
    running analysis -> waiting for analysis (by time queued) -> fetching
    gene data -> waiting to fetch. Running jobs count as ahead, so the job
    right behind a running one is #2. Returns 0 if the job isn't waiting.
    """
    running, queued = 0, []
    for other_id in os.listdir(JOBS_DIR):
        try:
            other = get_job_metadata(other_id)
        except Exception:
            continue
        if not other:
            continue
        if other['status'] == 'running':
            running += 1
        elif other['status'] == 'queued':
            # jobs restored from before queuedAt existed sort first
            queued.append((other.get('queuedAt', 0), other_id))
    queued = [jid for _, jid in sorted(queued)]

    if status == 'queued':
        ahead = queued.index(job_id) if job_id in queued else len(queued)
        return running + ahead + 1
    if status == 'pending':
        with _fetch_state_lock:
            _purge_stale_fetch(time.time())
            if _fetch_holder['job_id'] == job_id:
                fetch_ahead = 0
            elif job_id in _fetch_waiters:
                fetch_ahead = list(_fetch_waiters).index(job_id) + (1 if _fetch_holder['job_id'] else 0)
            else:
                return 0  # page closed: not in the queue
        return running + len(queued) + fetch_ahead + 1
    return 0


@app.route('/api/job/<job_id>/status', methods=['GET'])
def get_job_status_endpoint(job_id):
    metadata = get_job_metadata(job_id)
    if not metadata:
        return jsonify({'error': 'Job not found or expired'}), 404
    metadata['queuePosition'] = get_queue_position(job_id, metadata['status'])
    return jsonify(metadata)


@app.route('/api/job/<job_id>/results', methods=['GET'])
def get_job_results_endpoint(job_id):
    results = get_job_results(job_id)
    if not results:
        metadata = get_job_metadata(job_id)
        if not metadata:
            return jsonify({'error': 'Job not found or expired'}), 404
        elif metadata['status'] != 'completed':
            return jsonify({'error': 'Results not ready', 'status': metadata['status']}), 404
        else:
            return jsonify({'error': 'Results file missing'}), 500
    resp = jsonify(results)
    # Results are the one big response (several MB for large genes) and JSON
    # shrinks ~10x. Compressed here because Apache is shared with other lab
    # sites and must not be reconfigured. Browsers decode it transparently, so
    # the JSON the page receives is byte-for-byte what it got before.
    resp.vary.add('Accept-Encoding')
    if 'gzip' in request.headers.get('Accept-Encoding', '').lower():
        resp.set_data(gzip.compress(resp.get_data(), compresslevel=1))
        resp.headers['Content-Encoding'] = 'gzip'
    return resp


# Per-browser region preference for the UCSC custom track.
# UCSC stores custom tracks keyed by their fetch URL, so to make UCSC
# replace (rather than stack) our track each time the user picks a
# different region, the customText URL has to stay constant *per
# browser*. The frontend generates a persistent token (stored in
# localStorage) and POSTs the current region to /api/ucsc_filter/<job>
# before opening UCSC; the BED endpoint then looks the region up by
# (job_id, token). Result: every "Open in UCSC" click from the same
# browser hits the exact same URL, so UCSC refreshes the existing
# track instead of adding another one.
_ucsc_filter_state = {}            # {(job_id, token): region}
_ucsc_filter_state_lock = threading.Lock()


@app.route('/api/ucsc_filter/<job_id>', methods=['POST'])
def set_ucsc_filter(job_id):
    data = request.get_json(silent=True) or {}
    token = (data.get('token') or '').strip()
    region = (data.get('region') or 'all').strip()
    if not token:
        return jsonify({'error': 'missing token'}), 400
    if region not in ('all', 'Exon', 'UTR', 'Intron'):
        region = 'all'
    with _ucsc_filter_state_lock:
        _ucsc_filter_state[(job_id, token)] = region
        # Cap the dict so it can't grow unbounded across many users/jobs.
        if len(_ucsc_filter_state) > 5000:
            # Drop an arbitrary entry — this is best-effort scratch state.
            _ucsc_filter_state.pop(next(iter(_ucsc_filter_state)), None)
    return jsonify({'ok': True, 'region': region})


@app.route('/api/job/<job_id>/bed', methods=['GET'])
def _score(guide, key):
    """A guide's CNN/RNN score as a number, 0.0 when it has none.

    The key is present but None for a guide with no readable 20-mer, and for
    every guide when the TEEP model is not installed. `.get(key, 0)` does not
    help there - it returns the stored None, and float(None) raises - so the
    coercion has to be explicit.
    """
    value = guide.get(key)
    return float(value) if value is not None else 0.0


def get_job_bed(job_id):
    from flask import Response
    results = get_job_results(job_id)
    if not results:
        return Response("Job not found or results not ready", status=404, mimetype='text/plain')

    guides = results.get('guides', [])
    if not guides:
        return Response("No guides in job results", status=404, mimetype='text/plain')

    gene_info = results.get('geneInfo', {})
    chrom = str(gene_info.get('chromosome', ''))
    # Translate our local (Ensembl) chromosome name into the name the target
    # UCSC assembly uses, via UCSC's chromAlias table (see ucsc_map). This
    # replaces the old blanket chr-prefix heuristic, which only worked for
    # native UCSC vertebrates and broke every GenArk-hosted genome (bacteria,
    # fungi, most plants) whose sequences are named by RefSeq accession.
    genome_key = results.get('genome', '')
    db = ucsc_map.resolve_db(genome_key)
    chrom_bed = ucsc_map.resolve_chrom(db, chrom)
    if not chrom_bed:
        # Direct-link fallback (the normal flow checks /api/job/<id>/ucsc first
        # and won't reach here for unavailable genomes): keep the raw name.
        chrom_bed = chrom[3:] if chrom.lower().startswith('chr') else chrom

    # Resolve the active region filter.
    # Priority:
    #   1. ?_t=<browser-token>  → look up region stored via /api/ucsc_filter
    #      (so UCSC always fetches the same URL even when the filter
    #      changes; see _ucsc_filter_state docstring above).
    #   2. ?region=<value>      → explicit query param (still supported
    #      for direct linking / debugging).
    #   3. default 'all'.
    token = (request.args.get('_t') or '').strip()
    if token:
        with _ucsc_filter_state_lock:
            region = _ucsc_filter_state.get((job_id, token), 'all')
    else:
        region = request.args.get('region', 'all')
    if region == 'Exon':
        guides = [g for g in guides if g.get('regionType', '') in ('Exon', 'CDS')]
    elif region in ('UTR', 'Intron'):
        guides = [g for g in guides if g.get('regionType', '') == region]
    # else 'all' — no filter

    if not guides:
        return Response(f"No guides matching region={region}", status=404, mimetype='text/plain')

    # Mirror the table's ranking. With no efficiency model installed every
    # score is None, so ordering by efficiency would be arbitrary; the table
    # falls back to specificity in that case and this must agree, because the
    # BED track's guide numbers are meant to match the table's rows.
    _any_scored = any(g.get('cnnEfficiency') is not None
                      or g.get('rnnEfficiency') is not None for g in guides)

    def _offtarget_total(g):
        counts = g.get('offTargetCounts')
        if g.get('offTargetsAnalyzed') is False or not counts:
            return float('inf')        # never searched: rank last, not "none"
        return sum(int(v or 0) for v in counts.values())

    def sort_key(g):
        is_exon = 1 if g.get('regionType', '') in ('Exon', 'CDS') else 0
        if _any_scored:
            eff = (_score(g, 'cnnEfficiency') + _score(g, 'rnnEfficiency')) / 2.0
            # When the user has filtered to one region the is_exon bit is
            # constant — the effective ordering becomes pure efficiency desc,
            # which is exactly what we want.
            return (-is_exon, -eff, 0)
        return (-is_exon, _offtarget_total(g), int(g.get('genomicPosition', 0)))

    sorted_guides = sorted(guides, key=sort_key)
    n = len(sorted_guides)

    # IMPORTANT: keep the track *name* identical across all filter values.
    # UCSC stores custom tracks per-session by name — a new BED with the
    # same name replaces the old one, but a new name is treated as an
    # additional track sitting alongside the previous one. So we vary
    # only the description (visible in the UCSC track label) and not the
    # name, otherwise switching between "All" and "Exons" would leave
    # both tracks layered on top of each other.
    track_name = "T-GUIDE_Guides"
    track_desc = f"{n} guides ({region})" if region != 'all' else f"{n} guides"
    lines = [f'track name="{track_name}" description="{track_desc}" visibility=pack itemRgb=On']
    for i, g in enumerate(sorted_guides):
        pam     = g.get('pam', '')
        spacer  = g.get('spacer', '')
        tam_len = len(pam)
        start0  = int(g.get('genomicPosition', 0)) - 1
        end0    = start0 + tam_len + len(spacer)
        # 'NA' rather than 0.0 for an unscored guide: a BED track name of
        # CNN0.0 would be read as a real prediction of no activity.
        cnn     = round(g['cnnEfficiency'], 1) if g.get('cnnEfficiency') is not None else '-'
        rnn     = round(g['rnnEfficiency'], 1) if g.get('rnnEfficiency') is not None else '-'
        name    = f"G{i+1}_{pam}{spacer}_CNN{cnn}_RNN{rnn}"
        strand  = '-' if str(g.get('strand', '+')) in ('-', '-1') else '+'
        if strand == '+':
            thick_start, thick_end, rgb = start0 + tam_len, end0, '220,20,60'
        else:
            thick_start, thick_end, rgb = start0, end0 - tam_len, '30,100,200'
        lines.append(
            f"{chrom_bed}\t{start0}\t{end0}\t{name}\t0\t{strand}"
            f"\t{thick_start}\t{thick_end}\t{rgb}"
        )

    bed_text = '\n'.join(lines) + '\n'
    return Response(bed_text, mimetype='text/plain',
                    headers={'Cache-Control': 'public, max-age=3600'})


@app.route('/api/job/<job_id>/ucsc', methods=['GET'])
def get_job_ucsc(job_id):
    """Resolve the UCSC assembly + target position for a job, server-side.

    Single source of truth for the "Open in UCSC" button: returns the UCSC db,
    the translated chromosome name and a padded position string, or ok=False
    with a user-facing message when UCSC visualization isn't available for the
    genome (unsupported assembly, or an unmappable chromosome).
    """
    results = get_job_results(job_id)
    if not results:
        return jsonify({'ok': False, 'message': 'Job not found or results not ready.'}), 404

    genome_key = results.get('genome', '')
    reason = ucsc_map.unavailable_reason(genome_key)
    if reason:
        return jsonify({'ok': False, 'message': reason})

    db = ucsc_map.resolve_db(genome_key)
    if not db:
        return jsonify({'ok': False, 'message': 'No UCSC assembly is available for this genome.'})

    gene_info = results.get('geneInfo', {})
    chrom = str(gene_info.get('chromosome', ''))
    uchrom = ucsc_map.resolve_chrom(db, chrom)
    if not uchrom:
        return jsonify({'ok': False,
                        'message': f'Chromosome "{chrom}" could not be matched to the UCSC assembly.'})

    try:
        start = int(gene_info.get('genomicStart') or gene_info.get('start') or 0)
        end = int(gene_info.get('genomicEnd') or gene_info.get('end') or 0)
    except (TypeError, ValueError):
        start, end = 0, 0
    pad = 3000
    s = max(1, start - pad)
    e = end + pad
    return jsonify({'ok': True, 'db': db, 'chrom': uchrom, 'position': f'{uchrom}:{s}-{e}'})


@app.route('/api/job/<job_id>/save_results', methods=['POST'])
def save_results_endpoint(job_id):
    # Nothing in the front end calls this; the live path is /analyze, which lets
    # the worker produce results. It stays for compatibility but must never
    # overwrite finished work: anyone holding a result link (they appear in
    # ?jobId= URLs, history and logs) could otherwise replace or wipe it.
    metadata = get_job_metadata(job_id)
    if not metadata:
        return jsonify({'error': 'Job not found or expired'}), 404
    if metadata.get('status') in ('completed', 'failed', 'running'):
        return jsonify({'error': 'This job is already finished and cannot be modified.'}), 409
    try:
        results = request.json
        save_job_results(job_id, results)
        update_job_status(job_id, 'completed', {'step': 'done', 'percent': 100, 'message': 'Analysis complete'})
        return jsonify({'status': 'saved'})
    except Exception as e:
        print(f"Error saving results for {job_id}: {e}")
        return jsonify({'error': 'Could not save results.'}), 500


_BASES_RE = re.compile(r'^[ACGTN]+$', re.IGNORECASE)


def _invalid_guide_fields(data):
    """Return why submitted guides are malformed, or None if they look right.

    Only fields the browser computes itself are checked. Names and
    descriptions are free text (custom-sequence names, NCBI titles, symbols
    such as ATB' ALPHA) and are escaped where displayed instead. spacer and
    pam are also written into the Cas-OFFinder input file, so they must be
    plain bases of a sane length (every TAM is 3-5 nt, every spacer 16-25).
    """
    if not isinstance(data, dict) or not isinstance(data.get('guides', []), list):
        return 'malformed job data'
    for g in data.get('guides', []):
        if not isinstance(g, dict):
            return 'malformed guide'
        spacer, pam = g.get('spacer'), g.get('pam')
        if not (isinstance(spacer, str) and 10 <= len(spacer) <= 40 and _BASES_RE.match(spacer)):
            return 'invalid guide sequence'
        if not (isinstance(pam, str) and 2 <= len(pam) <= 10 and _BASES_RE.match(pam)):
            return 'invalid TAM sequence'
        if g.get('strand') not in ('+', '-'):
            return 'invalid strand'
    return None


@app.route('/api/job/<job_id>/analyze', methods=['POST'])
def analyze_job_endpoint(job_id):
    # The browser calls this once, straight after it has found the candidate
    # guides, while the job is still pending. Checking that here costs the
    # normal flow nothing and stops a finished job being re-queued or its
    # input replaced by anyone who has seen the job id. It also replaces the
    # previous crash-on-missing-job (metadata was used without a None check).
    metadata = get_job_metadata(job_id)
    if not metadata:
        return jsonify({'error': 'Job not found or expired'}), 404
    if metadata.get('status') not in ('pending', 'created'):
        return jsonify({'error': 'This job has already been submitted for analysis.'}), 409
    try:
        data = request.json
        problem = _invalid_guide_fields(data)
        if problem:
            # Mark it failed too: the page doesn't read this reply, so without
            # it the user would watch a job that never starts.
            update_job_status(job_id, 'failed', error=f'The job data was rejected ({problem}). Please start a new search.')
            _release_fetch_slot(job_id)
            return jsonify({'error': f'Job data rejected: {problem}'}), 400
        job_dir = os.path.join(JOBS_DIR, job_id)
        with open(os.path.join(job_dir, 'input.json'), 'w') as f:
            json.dump(data, f)
        metadata['queuedAt'] = time.time()  # analysis queue order (see get_queue_position)
        _write_job_metadata(job_id, metadata)
        update_job_status(job_id, 'queued', {'step': 'queued', 'percent': 0, 'message': 'Waiting in queue...'})
        JOB_QUEUE.put(job_id)
        _release_fetch_slot(job_id)
        return jsonify({'status': 'queued', 'message': 'Job added to queue'})
    except Exception as e:
        print(f"Error queueing job {job_id}: {e}")
        return jsonify({'error': 'Could not queue this job.'}), 500


# ============================================================
# FETCH QUEUE (gene data / Ensembl initialization)
# Only one job at a time may fetch its gene data (done in the user's
# browser). Pages ask for the slot and heartbeat while waiting/fetching;
# a page that goes silent (tab closed) drops out after _FETCH_STALE_SECONDS
# so abandoned jobs never block or inflate the queue. In-memory state is
# fine: gunicorn runs a single worker.
# ============================================================
_FETCH_STALE_SECONDS = 90  # generous: background tabs throttle timers to ~1/min
_fetch_state_lock = threading.Lock()
_fetch_holder = {'job_id': None, 'last_seen': 0.0}
_fetch_waiters = {}  # job_id -> last_seen (dict keeps arrival order)


def _purge_stale_fetch(now):
    if _fetch_holder['job_id'] and now - _fetch_holder['last_seen'] > _FETCH_STALE_SECONDS:
        print(f"[{_fetch_holder['job_id']}] Fetch slot freed (page went silent)")
        _fetch_holder['job_id'] = None
    for jid in [j for j, seen in _fetch_waiters.items() if now - seen > _FETCH_STALE_SECONDS]:
        del _fetch_waiters[jid]


def _release_fetch_slot(job_id):
    with _fetch_state_lock:
        if _fetch_holder['job_id'] == job_id:
            _fetch_holder['job_id'] = None
        _fetch_waiters.pop(job_id, None)


@app.route('/api/job/<job_id>/fetch_slot', methods=['POST'])
def fetch_slot_endpoint(job_id):
    """Ask for (or heartbeat) the single fetch slot. Returns granted + queue position."""
    metadata = get_job_metadata(job_id)
    if not metadata:
        return jsonify({'error': 'Job not found or expired'}), 404
    if metadata['status'] not in ['pending', 'created']:
        return jsonify({'granted': True, 'position': 0})

    now = time.time()
    with _fetch_state_lock:
        _purge_stale_fetch(now)
        if _fetch_holder['job_id'] == job_id:
            _fetch_holder['last_seen'] = now
            granted = True
        else:
            _fetch_waiters[job_id] = now
            if _fetch_holder['job_id'] is None and next(iter(_fetch_waiters)) == job_id:
                del _fetch_waiters[job_id]
                _fetch_holder['job_id'] = job_id
                _fetch_holder['last_seen'] = now
                granted = True
                print(f"[{job_id}] Fetch slot granted")
            else:
                granted = False

    return jsonify({'granted': granted, 'position': get_queue_position(job_id, 'pending')})


@app.route('/api/job/<job_id>/fetch_slot/release', methods=['POST'])
def fetch_slot_release_endpoint(job_id):
    _release_fetch_slot(job_id)
    return jsonify({'status': 'released'})


# ============================================================ 
# JOB QUEUE SYSTEM
# ============================================================ 

import queue
import time

# Thread-safe job queue
JOB_QUEUE = queue.Queue()

def process_job(job_id):
    print(f"[{job_id}] Processing started")
    try:
        job_dir = os.path.join(JOBS_DIR, job_id)
        input_path = os.path.join(job_dir, 'input.json')
        
        if not os.path.exists(input_path):
            raise FileNotFoundError("Job input file missing")
            
        with open(input_path, 'r') as f:
            full_data = json.load(f)
            
        genome = full_data.get('genome', 'hg38')
        protein_config = full_data.get('proteinConfig', {})
        
        update_job_status(job_id, 'running', {'step': 'offtarget', 'percent': 0, 'message': 'Starting analysis...'}) 
        
        guides = full_data.get('guides', [])

        gene_info = full_data.get('geneInfo', {})
        gene_chr = str(gene_info.get('chromosome', '')).replace('chr', '')

        # Opened once here and reused for both the scoring 20-mer and primers.
        genome_handle = None
        try:
            if genome in config.GENOMES:
                path = config.GENOMES[genome]['path']
                if os.path.exists(path):
                    genome_handle = twobitreader.TwoBitFile(path)
        except Exception as e:
            print(f"[{job_id}] Warning: Failed to open genome: {e}")

        # TEEP only accepts 20-mers, so each guide is scored on the 20 nt at its
        # own site (see teep_scoring_spacer). At the default length that IS the
        # guide, so nothing changes; at another length the score describes the
        # 20-nt version of the site, which the results table footnotes.
        for g in guides:
            g['scoringSpacer'] = teep_scoring_spacer(g, gene_chr, genome_handle)

        # Score every candidate first (fast) so an oversized job can be cut to
        # its best guides before the slow off-target search. Huge jobs (e.g.
        # 1,683 guides with a 4-nt TAM) never finish within OFFINDER_TIMEOUT
        # and produce GBs of Cas-OFFinder output.
        try:
            from ml.real_model_wrapper import batch_predict_efficiency
            # returns {spacer: {'cnn': X, 'rnn': Y}}
            # When every guide is already a 20-mer (the default), the batch is
            # passed exactly as it always was: the RNN is order-sensitive at
            # float precision, so changing the batch would shift scores in the
            # 7th decimal and a default job's results would stop matching.
            if all(g['scoringSpacer'] == g.get('spacer') for g in guides):
                to_score = [g['spacer'] for g in guides]
            else:
                to_score = sorted({g['scoringSpacer'] for g in guides if g['scoringSpacer']})
            all_scores = batch_predict_efficiency(to_score)
            unscored = sum(1 for g in guides if not g['scoringSpacer'])
            print(f"[{job_id}] Calculated CNN and RNN efficiency scores for "
                  f"{len(guides)} guides ({len(to_score)} distinct 20-mers"
                  + (f", {unscored} without a readable 20-mer)" if unscored else ")"))
        except Exception as e:
            print(f"[{job_id}] Warning: Failed to calculate efficiency scores: {e}")
            all_scores = {}

        # Every guide is kept, scored, and searched for off-targets. All of
        # them go into a single Cas-OFFinder run, so the genome is scanned once
        # however many guides a locus returns.
        analyzed = guides
        analyzed_ids = {g['id'] for g in analyzed}

        guides_data_for_tool = []
        for g in analyzed:
            guides_data_for_tool.append({
                'id': g['id'],
                'guide': g['spacer'],
                'pam': g['pam']
            })
            
        # Raised from 3 to 5 so that sites differing from the guide only at the
        # TAM-distal positions are enumerated. Measured cost on a whole gene
        # (BRCA1, 140 guides, GRCh38): runtime 88s -> 99s, stored rows 11,760 ->
        # 34,201, results.json 1.66 MB -> 4.82 MB.
        mismatches = 5
        pam_orientation = protein_config.get('pamOrientation', '5prime')

        # Wait for the lock — blocks until any currently-running Cas-OFFinder job
        # (including its post-run cooldown) finishes. Guarantees only one
        # Cas-OFFinder process runs on this server at a time.
        update_job_status(job_id, 'running', {'step': 'offtarget', 'percent': 5,
            'message': 'Waiting for analysis server to be available...'})
        _cas_offinder_lock.acquire()
        try:
            update_job_status(job_id, 'running', {'step': 'offtarget', 'percent': 10,
                'message': 'Running Cas-OFFinder...'})
            raw_results, raw_totals = run_cas_offinder_batch(
                guides_data_for_tool,
                mismatches=mismatches,
                pam_orientation=pam_orientation,
                genome_key=genome
            )
        finally:
            time.sleep(_CAS_OFFINDER_COOLDOWN)
            _cas_offinder_lock.release()

        update_job_status(job_id, 'running', {'step': 'offtarget', 'percent': 80, 'message': 'Processing results...'}) 
        
        for g in guides:
            g_scores = all_scores.get(g.get('scoringSpacer'))
            if g_scores is None:
                # No readable 20-mer (chromosome edge, Ns): report no score at
                # all rather than 0.0, which would read as "predicted inactive".
                g['cnnEfficiency'] = None
                g['rnnEfficiency'] = None
                g['efficiency'] = None
            else:
                g['cnnEfficiency'] = g_scores.get('cnn', 0.0)
                g['rnnEfficiency'] = g_scores.get('rnn', 0.0)
                g['efficiency'] = (g['cnnEfficiency'] + g['rnnEfficiency']) / 2.0

            if g['id'] not in analyzed_ids:
                # Shown with scores but no off-target search: counts are None
                # (displayed as "not analyzed", never as 0 = "safe"); primers
                # are designed on demand when the guide's page is opened
                g['offTargetsAnalyzed'] = False
                g['offTargets'] = []
                g['offTargetCounts'] = None
                continue
            g['offTargetsAnalyzed'] = True

            try:
                # Every job has a locus - a submitted sequence that cannot be
                # placed is refused - so the template is always read from the
                # genome. That is what lets guides flush against the ends of a
                # submitted sequence get primers at all.
                if genome_handle and gene_chr:
                    pos = g.get('genomicPosition')
                    strand = g.get('strand')
                    if pos:
                        primer_data = design_primers(
                            genome, gene_chr, pos, strand,
                            genome_handle=genome_handle,
                            target_len=len(g.get('pam') or '') + len(g.get('spacer') or ''))
                        if primer_data:
                            g['primers'] = primer_data['primers']
            except Exception as e:
                print(f"[{job_id}] Primer design error for {g.get('id')}: {e}")

            g_id = g['id']
            g_results = raw_results.get(g_id, [])
            filtered_results = []
            # Genome-wide totals (the stored list is capped); the self-hit is
            # subtracted below when it's found in the list
            counts = {0:0, 1:0, 2:0, 3:0, 4:0, 5:0}
            for mm, n in raw_totals.get(g_id, {}).items():
                if mm <= 5:
                    counts[mm] = n

            guide_genomic_pos = g.get('genomicPosition', 0)
            guide_strand = g.get('strand', 1) 
            guide_strand_str = '+' if str(guide_strand) == '1' or str(guide_strand) == '+' else '-'
            
            pam_len = len(g.get('pam', ''))
            spacer_len = len(g.get('spacer', ''))
            total_len = pam_len + spacer_len
            
            guide_start_0bs = guide_genomic_pos - 1
            guide_end_0bs = guide_start_0bs + total_len
            
            for ot in g_results:
                ot_chr = str(ot['chromosome']).replace('chr', '')
                ot_pos = int(ot['position'])
                ot_strand = ot['strand']
                ot_mm = int(ot['mismatches'])
                
                is_self = False
                if (ot_mm == 0 and 
                    ot_chr == gene_chr and 
                    ot_strand == guide_strand_str and 
                    ot_pos >= (guide_start_0bs - 5) and 
                    ot_pos <= (guide_end_0bs + 5)):
                    is_self = True
                
                if is_self:
                    counts[ot_mm] -= 1
                else:
                    filtered_results.append(ot)
            
            g['offTargets'] = filtered_results
            g['offTargetCounts'] = counts
            
        # The scoring 20-mer is only worth storing when it is NOT the guide, i.e.
        # when a non-default length was chosen. Dropping it otherwise keeps a
        # default job's results byte-for-byte what they were before.
        for g in guides:
            if g.get('scoringSpacer') == g.get('spacer'):
                g.pop('scoringSpacer', None)

        full_data['guides'] = guides 
        
        update_job_status(job_id, 'running', {'step': 'offtarget', 'percent': 95, 'message': 'Saving results...'}) 
        
        save_job_results(job_id, full_data)
        update_job_status(job_id, 'completed', {'step': 'done', 'percent': 100, 'message': 'Analysis complete'})
        print(f"[{job_id}] Analysis completed successfully")
        
    except Exception as e:
        print(f"[{job_id}] Job failed: {e}")
        traceback.print_exc()
        # The status endpoint shows this to anyone with the job link, and raw
        # errors can carry server paths or Cas-OFFinder's stderr. The timeout
        # message is the one worth showing as-is; the rest stays in the log.
        message = str(e)
        if not message.startswith('Cas-OFFinder timed out'):
            message = ('The analysis failed because of an internal error. '
                       'Please try again, or contact us if it keeps happening.')
        update_job_status(job_id, 'failed', {}, error=message)

def worker_loop():
    """
    Main worker loop that consumes jobs from the queue
    """
    print("Worker thread started")
    while True:
        try:
            job_id = JOB_QUEUE.get()
            if job_id is None:
                break
            
            process_job(job_id)
            JOB_QUEUE.task_done()
        except Exception as e:
            print(f"Worker error: {e}")

_job_queue_initialized = False
_MAX_RUNNING_RESTORES = 1  # a job running when the server died may have caused it


def initialize_job_queue():
    """
    Recover unfinished jobs on startup
    """
    # Called from both gunicorn post_fork and module import; only run once,
    # otherwise two worker threads start and every job is restored twice.
    global _job_queue_initialized
    if _job_queue_initialized:
        return
    _job_queue_initialized = True

    print("Checking for interrupted jobs...")
    count = 0
    if os.path.exists(JOBS_DIR):
        for job_id in os.listdir(JOBS_DIR):
            metadata = get_job_metadata(job_id)
            if metadata:
                status = metadata.get('status')
                # If job was queued or running when server died, re-queue it
                if status in ['queued', 'running']:
                    # Check if input file exists
                    job_dir = os.path.join(JOBS_DIR, job_id)
                    if os.path.exists(os.path.join(job_dir, 'input.json')):
                        if status == 'running':
                            # Don't re-run forever a job that keeps crashing the server
                            restores = metadata.get('restoreCount', 0)
                            if restores >= _MAX_RUNNING_RESTORES:
                                print(f"Not recovering job {job_id}: interrupted {restores + 1} times")
                                update_job_status(job_id, 'failed', error="The analysis was interrupted repeatedly (server ran out of memory). Please try again later or contact us.")
                                continue
                            metadata['restoreCount'] = restores + 1
                            _write_job_metadata(job_id, metadata)
                        print(f"Recovering job {job_id} (was {status})")
                        update_job_status(job_id, 'queued', {'step': 'queued', 'percent': 0, 'message': 'Restored from queue'})
                        JOB_QUEUE.put(job_id)
                        count += 1
                    else:
                        print(f"Cannot recover job {job_id}: Missing input.json")
                        update_job_status(job_id, 'failed', error="Server restart interrupted job and input data was lost")
    
    print(f"Recovered {count} jobs")
    
    # Start worker thread
    t = threading.Thread(target=worker_loop, daemon=True)
    t.start()

    # Start janitor thread (expired-job cleanup, now and hourly)
    j = threading.Thread(target=janitor_loop, daemon=True)
    j.start()


# Mismatch-tolerance zones along the spacer, numbered from the TAM-proximal end,
# taken from the measured profile for ISDra2 TnpB in Marquart et al., Nat Methods
# 21:2084-2093 (2024), Fig. 2d-h. They scanned single and double transition and
# transversion mismatches, and single-nucleotide deletions, across the guide:
#   positions 1-12   "a critical seed region spanning the first 12 bases of the
#                    omegaRNA, which did not tolerate transition-, transversion-
#                    or deletion mutations"
#   positions 13-15  "mismatches were partially tolerated"
#   positions 16-20  "neither mismatches nor deletions negatively influenced
#                    editing efficiencies"
# Their GUIDE-seq off-targets support using the seed as the risk criterion: the
# sites that were actually cleaved "did not display mismatches at the
# TAM-proximal end", and for the K76A variant "the HPRT1 off-target sites ... did
# not show any mismatches to the 12bp seed region" (Fig. 2j-k, Fig. 3i).
SEED_LEN = 12          # positions 1-12: no tolerance
PARTIAL_END = 15       # positions 13-15: partial tolerance; beyond: tolerated


def annotate_offtargets(results, guide, pam, pam_orientation='5prime'):
    """
    Annotate candidate off-target sites with the positions of their mismatches
    relative to the TAM, and order them so that the sites most likely to retain
    cleavage activity come first.

    Cas-OFFinder reports a mismatch count only, so a site differing at the
    three TAM-proximal positions ranks identically to one differing at the
    three TAM-distal positions although the two are not biologically
    equivalent. Each site therefore gets:

      positions    mismatch positions numbered from the TAM-proximal end
      n_seed       how many fall in the seed, positions 1-12
      n_partial    how many fall in the partially tolerant zone, 13-15
      n_tol        how many fall where mismatches did not reduce editing, 16+
      seed_intact  nothing in the seed -> most likely to still cleave
      segs         the target sequence split into matched / mismatched runs
                   for highlighting (text only; the template escapes it)

    The returned list is sorted by how far the innermost mismatch sits from the
    TAM (furthest first), then by mismatch count. Mismatch positions and the
    highlighting are derived by comparing against the guide, not from
    Cas-OFFinder's lowercase convention, so they hold even if the stored
    sequence has been case-folded somewhere.

    Sites whose sequence cannot be lined up against the guide are left
    unannotated and ordered after the rest; nothing here can fail a page load.
    """
    guide = (guide or '').upper()
    spacer_len = len(guide)
    pam_len = len(pam or '')
    tam_first = pam_orientation != '3prime'
    # Zone boundaries are absolute positions counted from the TAM, not
    # fractions of the spacer, because that is how the tolerance was measured.
    seed_end = min(SEED_LEN, spacer_len)
    partial_end = min(PARTIAL_END, spacer_len)

    annotated = []
    for r in results:
        if not isinstance(r, dict):
            continue
        seq = str(r.get('targetSequence') or '')
        annot = None
        if spacer_len and len(seq) == spacer_len + pam_len:
            tam_part = seq[:pam_len] if tam_first else seq[len(seq) - pam_len:]
            spacer_part = seq[pam_len:] if tam_first else seq[:len(seq) - pam_len]
            if set(spacer_part.upper()) <= set('ACGTN'):
                flags = [a != b for a, b in zip(guide, spacer_part.upper())]
                # Number from the TAM-proximal end: left to right for a 5'
                # TAM, right to left for a 3' TAM.
                positions = sorted(
                    (i + 1) if tam_first else (spacer_len - i)
                    for i, bad in enumerate(flags) if bad
                )
                # Merge consecutive matched / mismatched bases into runs so a
                # row renders as a handful of spans rather than 25.
                segs = []
                for ch, bad in zip(spacer_part, flags):
                    if segs and segs[-1]['mm'] == bad:
                        segs[-1]['t'] += ch
                    else:
                        segs.append({'t': ch, 'mm': bad})
                n_seed = sum(1 for p in positions if p <= seed_end)
                n_partial = sum(1 for p in positions if seed_end < p <= partial_end)
                annot = {
                    'tam': tam_part,
                    'tam_first': tam_first,
                    'segs': segs,
                    'positions': positions,
                    'n_seed': n_seed,
                    'n_partial': n_partial,
                    'n_tol': len(positions) - n_seed - n_partial,
                    # The seed is the specificity determinant: a site that
                    # matches positions 1-12 exactly is the one to worry about,
                    # whatever its total mismatch count.
                    'seed_intact': n_seed == 0,
                    # Distance from the TAM of the innermost mismatch. A site
                    # with none (an exact match) is the most dangerous of all.
                    'min_pos': min(positions) if positions else spacer_len + 1,
                }
        # Cas-OFFinder reports 0-based positions and the stored value stays
        # 0-based, because both self-hit matchers compare against it
        # (backend.py, in the job worker, and the client-side filter in
        # script.js). Only the displayed coordinate is converted, on a copy, so
        # that it agrees with Ensembl, UCSC and the guide's own position.
        r = dict(r)
        try:
            r['_pos1'] = int(r.get('position')) + 1
        except (TypeError, ValueError):
            r['_pos1'] = r.get('position')
        r['_annot'] = annot
        annotated.append(r)

    def risk_key(r):
        a = r.get('_annot')
        if not a:
            return (1, 0, 0)
        try:
            mm = int(r.get('mismatches') or 0)
        except (TypeError, ValueError):
            mm = 0
        return (0, -a['min_pos'], mm)

    annotated.sort(key=risk_key)
    return annotated, seed_end


@app.route('/offtargets', methods=['GET', 'POST'])
def offtargets_page():
    """
    Display off-targets in a new tab/page (like app4.py)
    """
    from flask import render_template_string
    import json
    
    error = None
    results = []
    search_done = False
    # Last spacer position inside the seed; set by annotate_offtargets.
    seed_end = 0

    # Support both GET and POST
    data_source = request.form if request.method == 'POST' else request.args
    
    pam = data_source.get("pam", "").strip().upper()
    guide = data_source.get("guide", "").strip().upper()
    mismatches_str = data_source.get("mismatches", "4").strip()
    cached_results_json = data_source.get("cached_results")
    cached_primers_json = data_source.get("primers")
    guide_rank = data_source.get("guide_rank", "")  # Guide number from results table

    # Genomic context for primers
    genome_key = data_source.get("genome")
    chrom = data_source.get("chromosome")
    pos_str = data_source.get("position")
    strand = data_source.get("strand")
    pam_orientation = data_source.get("pam_orientation", "5prime")

    # Display metadata for the page header (gene, species, location, scores)
    gene_symbol = data_source.get("gene_symbol", "").strip()
    # Which genome these off-targets were searched against. Derived from the
    # genome key the page already receives, so nothing extra is posted; worded
    # from the same table as the results page header.
    _sp = config.GENOME_SPECIES.get(genome_key)
    species = f"{_sp[0]} ({_sp[1]})" if _sp else ""
    cnn_score = data_source.get("cnn", "").strip()
    rnn_score = data_source.get("rnn", "").strip()
    gc_content = data_source.get("gc", "").strip()
    region_type = data_source.get("region_type", "").strip()
    exon_id = data_source.get("exon_id", "").strip()
    try:
        total_offtargets = int(data_source.get("total_offtargets", "0") or 0)
    except ValueError:
        total_offtargets = 0
    offtargets_analyzed = data_source.get("offtargets_analyzed", "1") != "0"

    primers = None
    sequence_context = ""
    target_rel_start = 0
    genomic_start = 0  # Starting genomic position of the sequence context
    target_len = len(guide) + len(pam) if guide and pam else 25
    guide_len = len(guide) if guide else 0
    
    # Validate
    if not guide:
        error = "Guide sequence is required"
    elif not validate_guide_sequence(guide):
        error = "Guide must contain only A, C, G, T"
    elif not pam or not validate_dna_sequence(pam):
        error = "Invalid TAM sequence"
    else:
        try:
            mismatches = int(mismatches_str)
            if mismatches < 0:
                raise ValueError
        except ValueError:
            error = "Max mismatches must be a non-negative integer"
    
    if not error:
        try:
            # 1. Fetch Sequence Context independently
            if genome_key and chrom and pos_str and genome_key in config.GENOMES:
                try:
                    genome_path = config.GENOMES[genome_key]['path']
                    if os.path.exists(genome_path):
                        center = int(pos_str) - 1
                        window_start = max(0, center - 600)
                        window_end = center + 600
                        target_rel_start = center - window_start
                        genomic_start = window_start + 1  # Convert to 1-based for display
                        
                        g_handle = twobitreader.TwoBitFile(genome_path)
                        seq_id = None
                        if chrom in g_handle: seq_id = chrom
                        elif f"chr{chrom}" in g_handle: seq_id = f"chr{chrom}"
                        elif chrom.replace("chr", "") in g_handle: seq_id = chrom.replace("chr", "")
                        
                        if seq_id:
                            sequence_context = g_handle[seq_id][window_start:window_end].upper()
                except Exception as e:
                    print(f"Context fetch failed: {e}")

            # 2. Get Primers (Cached or Design)
            if cached_primers_json and cached_primers_json != 'null':
                try:
                    primers = json.loads(cached_primers_json)
                    if not isinstance(primers, list): primers = [primers] 
                except:
                    pass
            
            # Always ensure we have sequence context even if primers are cached
            if not primers:
                 # Guides outside a big job's analyzed set have no cached
                 # primers; design them now from the genome.
                 p_data = design_primers(genome_key, chrom, pos_str, strand,
                                         target_len=len(pam) + len(guide))
                 if p_data:
                     primers = p_data['primers']
                     # Only override if not already fetched independently
                     if not sequence_context:
                         sequence_context = p_data.get('context_seq')
                         target_rel_start = p_data.get('target_relative_start', target_rel_start)
                         genomic_start = p_data.get('context_start', 0) + 1


            # 3. Off-Target Search
            # The tool always sends the job's results (an empty list for guides
            # outside the searched set). There is deliberately no live search
            # here: it would run Cas-OFFinder outside the job queue and its lock
            # for anyone who typed the URL.
            if cached_results_json:
                results = json.loads(cached_results_json)
                if not isinstance(results, list):
                    results = []
                # Mark where each site's mismatches fall relative to the TAM and
                # bring the seed-intact sites to the top (see
                # annotate_offtargets).
                results, seed_end = annotate_offtargets(
                    results, guide, pam, pam_orientation)
                search_done = True
            else:
                error = ("Off-target results are only available from a finished job. "
                         "Please open this guide from the results table.")
                
        except Exception as e:
            error = "Could not load this guide's details. Please reopen it from the results page."
            print(f"Error in offtargets_page: {str(e)}")
            import traceback
            traceback.print_exc()

    # HTML template with integrated JS Genome Browser
    OFFTARGET_TEMPLATE = """
    <!doctype html>
    <html lang="en">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Off-targets & Primers | T-GUIDE</title>
      <link rel="stylesheet" href="/static/css/style.css?v=20261128a">
      <style>
        /* Mismatch-position annotation on the off-target table */
        .ot-mm {
            background: #fee2e2;
            color: #991b1b;
            font-weight: 700;
            border-radius: 2px;
            padding: 0 1px;
        }
        .ot-tam { color: #94a3b8; }
        .ot-guide-ref { color: #0f172a; font-weight: 600; }
        /* Risk marker on an off-target row. Only the two tiers that matter are
           marked: a site whose mismatches all lie beyond position 15 (red) and
           one with mismatches in the partially tolerated 13-15 band (amber).
           A site with a mismatch inside the seed carries no marker, being both
           the commonest case and the least likely to be cleaved. The zones are
           those of Marquart et al. 2024; the legend above the table names them,
           so the colour is never the only carrier of the meaning. */
        .ot-tri {
            margin-left: 5px;
            font-size: 0.8rem;
            line-height: 1;
            cursor: help;
        }
        .ot-tri-high { color: #dc2626; }
        .ot-tri-mid  { color: #ca8a04; }
        /* Off-target table header, matching the primer table and the results
           page. The sort colours were #1d4ed8, which is 1.45:1 on this navy -
           invisible - and the grey sub-labels in the header markup are changed
           to a light tone further down for the same reason. */
        #otTable th {
            background: #23466B;
            color: #ffffff;
            border-bottom: 1px solid #1A3655;
        }
        th.ot-sort { cursor: pointer; user-select: none; }
        th.ot-sort:hover { color: #BFD7F5; }
        th.ot-sort-active { color: #BFD7F5; }

        /* Off-target page specific overrides */
        .guide-meta {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            row-gap: 0.12rem;
            font-size: 0.75rem;
            color: #64748b;
            line-height: 1.35;
            margin: 0;
        }
        .guide-meta > span { white-space: nowrap; }
        .guide-meta > span:not(:last-child)::after {
            content: "·";
            margin: 0 0.65rem;
            color: #cbd5e1;
            font-weight: 400;
        }
        /* One colour per item, the same assignment the results page uses, so
           the two read alike. Each is >=5:1 on white as small text; the raw
           palette accents are too light for that. */
        .guide-meta .gm-gene { font-weight: 700; color: #23466B; }
        .guide-meta .gm-species { color: #2A6FB8; }
        .guide-meta .gm-locus { color: #0E7A73; }
        .guide-meta .gm-region { color: #7A5BA6; }
        .guide-meta strong { font-weight: 600; color: #334155; }
        .browser-container {
            background: #fff;
            border: 1px solid var(--border-light);
            border-radius: var(--radius-lg);
            padding: 0.5rem 0.75rem;
            margin-bottom: 0.5rem;
            box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }
        #genomeBrowser {
            width: 100%;
            height: 350px;
            display: block;
            cursor: grab;
        }
        #genomeBrowser:active {
            cursor: grabbing;
        }
        
        .primer-section {
            background: #fff;
            border: 1px solid var(--border-light);
            border-radius: var(--radius-lg);
            padding: 0.5rem 0.75rem;
            margin-bottom: 0.5rem !important;
            box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }
        
        .primer-header {
            padding: 0 !important;
            font-size: 0.82rem;
            font-weight: 600;
            margin-bottom: 0.25rem !important;
            color: #23466B;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .primer-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.85rem;
        }
        
        .primer-table th {
            text-align: left;
            padding: 0.3rem 0.5rem;
            background: #23466B;
            color: #ffffff;
            border-bottom: 1px solid #1A3655;
            font-weight: 600;
        }
        
        .primer-table td {
            padding: 0.3rem 0.5rem;
            border-bottom: 1px solid #f1f5f9;
            color: #334155;
        }
        
        .table-card {
            background: var(--bg-card);
            border: 1px solid var(--border-light);
            border-radius: var(--radius-lg);
            overflow: hidden;
            box-shadow: var(--shadow-sm);
        }
        
        .table-header {
            background: var(--bg-section);
            padding: 0.5rem 0.75rem;
            border-bottom: 1px solid var(--border-light);
        }
        
        .table-header h3 {
            margin: 0;
            font-size: 1rem;
            font-weight: 600;
            color: var(--text-primary);
        }
        
        .mm-badge {
            display: inline-block;
            padding: 2px 8px;
            border-radius: 99px;
            font-size: 0.75rem;
            font-weight: 600;
            min-width: 24px;
            text-align: center;
        }
        .mm-0 { background: #ecfdf5; color: var(--success); }
        .mm-1 { background: #fef3c7; color: #b45309; }
        .mm-2 { background: #ffedd5; color: #c2410c; }
        .mm-3 { background: #fef2f2; color: #b91c1c; }
      </style>
    </head>
    <body>
      <div id="page-top"></div>
      <nav class="navbar">
          <div class="nav-container">
              <a href="/" class="nav-logo">
                  <img src="/static/images/logos/Tool_logo.png" alt="T-GUIDE Logo" class="logo-img">
                  T-GUIDE
              </a>
          </div>
      </nav>
      
      <div class="container wide-container" style="margin-top: 0.5rem;">
        <header style="margin-bottom: 0.4rem; text-align: center;">
            <h1 style="font-size: 1.05rem; font-weight: 700; color: #23466B; margin: 0 0 0.15rem 0; line-height: 1.2;">
                {% if guide_rank %}Guide #{{ guide_rank }} · {% endif %}<span style="font-family: ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: 0.03em;">{{ guide }}</span>
            </h1>
            <div class="guide-meta">
                {% if gene_symbol %}<span class="gm-gene">{{ gene_symbol }}</span>{% endif %}
                {% if species %}<span class="gm-species">{{ species }}</span>{% endif %}
                {% if chrom and position %}<span class="gm-locus">chr{{ chrom|replace('chr','') }}:{{ "{:,}".format(position|int) }} ({{ '−' if strand in ['-','-1'] else '+' }})</span>{% endif %}
                {% if region_type %}<span class="gm-region">{{ region_type }}{% if exon_id and exon_id not in ['N/A',''] %} ({{ exon_id }}){% endif %}</span>{% endif %}
            </div>
        </header>
      
        {% if error %}
          <div class="error-message" style="color:red; background:#fee; padding:1rem; border-radius:4px; margin-bottom:1rem;">{{ error }}</div>
        {% endif %}
      
        {% if search_done %}
          
          <!-- VISUALIZATION SECTION -->
          {% if sequence_context %}
          <div class="browser-container">
            <svg id="genomeBrowser"></svg>
          </div>
          {% endif %}

          <!-- PRIMERS TABLE -->
          {% if primers %}
          <div class="primer-section">
            <div class="primer-header">
                <span>Primer Pairs</span>
            </div>
            <div class="table-container">
                <table class="primer-table">
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Forward Sequence</th>
                            <th>Tm</th>
                            <th>Reverse Sequence</th>
                            <th>Tm</th>
                            <th>Product</th>
                        </tr>
                    </thead>
                    <tbody>
                        {% for p in primers %}
                        <tr>
                            <td style="text-align:center;"><strong>{{ p.rank }}</strong></td>
                            <td class="seq-cell" style="font-family:monospace;">{{ p.left }}</td>
                            <td>{{ p.left_tm }}</td>
                            <td class="seq-cell" style="font-family:monospace;">{{ p.right }}</td>
                            <td>{{ p.right_tm }}</td>
                            <td style="font-weight:600; color:#059669;">{{ p.product_size }}bp</td>
                        </tr>
                        {% endfor %}
                    </tbody>
                </table>
            </div>
          </div>
          {% endif %}

          <!-- OFF-TARGETS -->
          <div class="table-card">
              <div class="table-header">
                {% if not offtargets_analyzed %}
                <h3>Potential Off-Target Sites (not analyzed)</h3>
                <p style="margin:0.25rem 0 0; font-size:0.85rem; color:#64748b;">Off-targets were not analysed for this guide.</p>
                {% else %}
                <h3>Potential Off-Target Sites ({{ results|length }})</h3>
                {% endif %}
                {% if offtargets_analyzed and total_offtargets > results|length %}
                <p style="margin:0.25rem 0 0; font-size:0.85rem; color:#64748b;">Showing the {{ "{:,}".format(results|length) }} closest of {{ "{:,}".format(total_offtargets) }} potential off-target sites (fewest mismatches were kept first, then ordered as below).</p>
                {% endif %}
                {% if offtargets_analyzed and results %}
                <p style="margin:0.5rem 0 0; font-size:0.85rem; color:#475569; font-family:monospace;">
                  On-target guide:
                  {% if pam_orientation != '3prime' %}<span class="ot-tam">{{ pam }}</span>{% endif %}<span class="ot-guide-ref">{{ guide }}</span>{% if pam_orientation == '3prime' %}<span class="ot-tam">{{ pam }}</span>{% endif %}
                </p>
                {% endif %}
                {% if offtargets_analyzed and results %}
                <p style="margin:0.4rem 0 0; font-size:0.72rem; color:#64748b;">
                  <span class="ot-tri ot-tri-high" style="margin-left:0;">&#9650;</span> all mismatches at 16+ &ndash; most likely cleaved
                  &nbsp;&nbsp;<span class="ot-tri ot-tri-mid" style="margin-left:0;">&#9670;</span> some at 13&ndash;15 &ndash; partly tolerated
                  &nbsp;&nbsp;unmarked &ndash; mismatch in the seed (1&ndash;12)
                </p>
                {% endif %}
              </div>
              <div class="table-container">
                <table id="otTable" style="width:100%; border-collapse:collapse;">
                  <thead>
                    <tr style="background:#f8fafc; text-align:left;">
                      <th style="padding:5px 8px;">Rank</th>
                      <th style="padding:5px 8px;">Chr</th>
                      <th style="padding:5px 8px;">Pos<br><span style="font-weight:400; color:#C8D6E5;">(1-based)</span></th>
                      <th style="padding:5px 8px;">Strand</th>
                      <th style="padding:5px 8px;" class="ot-sort" data-sort="mm" title="Order by mismatch count">MM &#8597;</th>
                      <th style="padding:5px 8px;" class="ot-sort" data-sort="risk" title="Order by distance of the innermost mismatch from the TAM">Mismatch positions<br><span style="font-weight:400; color:#C8D6E5;">(from TAM) &#8597;</span></th>
                      <th style="padding:5px 8px;">Sequence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {% for r in results %}
                    {% set a = r._annot %}
                    <tr style="border-bottom:1px solid #eee;"
                        data-mm="{{ r.mismatches }}"
                        data-minpos="{{ a.min_pos if a else -1 }}"
                        data-seed="{{ 1 if a and a.seed_intact else 0 }}">
                      <td style="padding:5px 8px;" class="ot-rank">{{ loop.index }}</td>
                      <td style="padding:5px 8px;">{{ r.chromosome }}</td>
                      <td style="padding:5px 8px;">{{ r._pos1 }}</td>
                      <td style="padding:5px 8px;">{{ r.strand }}</td>
                      <td style="padding:5px 8px;"><span class="mm-badge mm-{{ r.mismatches }}">{{ r.mismatches }}</span></td>
                      <td style="padding:5px 8px; font-family:monospace; white-space:nowrap;">
                        {%- if a -%}
                          {{ a.positions | join(', ') if a.positions else '—' }}
                          {%- if a.seed_intact %}{%- if a.n_partial %} <span class="ot-tri ot-tri-mid" title="Mismatches at positions 13-15, where tolerance is only partial.">&#9670;</span>{%- else %} <span class="ot-tri ot-tri-high" title="No mismatch before position 16; most likely to be cleaved.">&#9650;</span>{%- endif %}{% endif -%}
                        {%- else -%}&ndash;{%- endif -%}
                      </td>
                      <td style="padding:5px 8px; font-family:monospace; white-space:nowrap;">
                        {%- if a -%}
                          {% if a.tam_first %}<span class="ot-tam">{{ a.tam }}</span>{% endif %}
                          {%- for s in a.segs %}{% if s.mm %}<span class="ot-mm">{{ s.t }}</span>{% else %}{{ s.t }}{% endif %}{% endfor -%}
                          {% if not a.tam_first %}<span class="ot-tam">{{ a.tam }}</span>{% endif %}
                        {%- else -%}
                          {{ r.targetSequence }}
                        {%- endif -%}
                      </td>
                    </tr>
                    {% endfor %}
                  </tbody>
                </table>
              </div>
            </div>
            <div class="table-footer-notes" style="margin-top: 1rem; font-size: 0.85rem; color: #64748b; line-height: 1.6; padding: 1rem; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                <p><strong>Off-target Analysis Reference:</strong> Identified using Cas-OFFinder. <em>Bae, S., et al. (2014). Cas-OFFinder: a fast and versatile algorithm that searches for potential off-target sites of Cas9 RNA-guided endonucleases. Bioinformatics, 30(10), 1473–1475.</em></p>
            </div>
        {% endif %}
      </div>

      <!-- Scripts -->
      <script src="/static/js/script.js"></script>
      <script>
        // Off-target table ordering. Default ("risk") is the server's order:
        // innermost mismatch furthest from the TAM first, so seed-intact sites
        // lead regardless of mismatch count. "mm" restores the familiar
        // fewest-mismatches-first order, keeping the risk order within each
        // mismatch class.
        (function initOffTargetSort() {
            const table = document.getElementById('otTable');
            if (!table) return;
            const body = table.tBodies[0];
            if (!body) return;
            const rows = Array.from(body.rows);
            const num = (row, attr) => Number(row.dataset[attr] || 0);
            const comparators = {
                risk: (a, b) => (num(b, 'minpos') - num(a, 'minpos'))
                             || (num(a, 'mm') - num(b, 'mm')),
                mm:   (a, b) => (num(a, 'mm') - num(b, 'mm'))
                             || (num(b, 'minpos') - num(a, 'minpos'))
            };
            let active = 'risk';

            function apply(mode) {
                active = mode;
                rows.slice().sort(comparators[mode]).forEach((row, i) => {
                    const rank = row.querySelector('.ot-rank');
                    if (rank) rank.textContent = i + 1;
                    body.appendChild(row);
                });
                table.querySelectorAll('th.ot-sort').forEach(th => {
                    th.classList.toggle('ot-sort-active', th.dataset.sort === mode);
                });
            }

            table.querySelectorAll('th.ot-sort').forEach(th => {
                th.addEventListener('click', () => {
                    const mode = th.dataset.sort;
                    if (comparators[mode] && mode !== active) apply(mode);
                });
            });
            apply('risk');
        })();

        // Initialize Browser if data available
        document.addEventListener('DOMContentLoaded', () => {
            const sequence = "{{ sequence_context }}";
            const targetStart = {{ target_rel_start }};
            const targetLen = {{ target_len }};
            const genomicStart = {{ genomic_start }};  
            const primers = {{ primers | tojson if primers else '[]' }};
            const pamSeq = "{{ pam }}";
            const spacerSeq = "{{ guide }}";
            const pamLen = {{ pam|length }};
            const spacerLen = {{ guide_len }};
            const strand = "{{ strand or '+' }}";
            const pamOrientation = "{{ pam_orientation or '5prime' }}";

            if (sequence && typeof initPrimerBrowser === 'function') {
                initPrimerBrowser(sequence, targetStart, targetLen, primers, {
                    pam: pamSeq,
                    spacer: spacerSeq,
                    pamLen: pamLen,
                    spacerLen: spacerLen,
                    strand: strand,
                    genomicStart: genomicStart,
                    pamOrientation: pamOrientation
                });
            }
        });
      </script>
    </body>
    </html>
    """
    
    return render_template_string(
        OFFTARGET_TEMPLATE,
        error=error,
        results=results,
        search_done=search_done,
        pam=pam,
        guide=guide,
        guide_len=guide_len,
        guide_rank=guide_rank,
        mismatches=mismatches_str,
        primers=primers,
        sequence_context=sequence_context,
        target_rel_start=target_rel_start,
        target_len=target_len,
        genomic_start=genomic_start,
        strand=strand,
        chrom=chrom,
        position=pos_str,
        gene_symbol=gene_symbol,
        species=species,
        cnn_score=cnn_score,
        rnn_score=rnn_score,
        gc_content=gc_content,
        region_type=region_type,
        exon_id=exon_id,
        total_offtargets=total_offtargets,
        offtargets_analyzed=offtargets_analyzed,
        seed_end=seed_end,
        pam_orientation=pam_orientation
    )


# ============================================================ 
# INITIALIZATION
# ============================================================ 

# Ensure jobs directory exists (idempotent)
os.makedirs(JOBS_DIR, exist_ok=True)

# Start worker thread for this process
# This ensures that when Gunicorn imports this module, the worker thread starts
# handling jobs pushed to this process's local queue.
print("Initializing worker thread...")
initialize_job_queue()

# ============================================================ 
# MAIN
# ============================================================ 

if __name__ == '__main__':
    print("=" * 60)
    print("TnpB Guide RNA Design Tool - Backend API")
    print("=" * 60)
    print(f"Server starting on http://localhost:{config.BACKEND_PORT}")
    print(f"Default Genome: {config.DEFAULT_GENOME}")
    print(f"Available Genomes: {len(config.GENOMES)}")
    print(f"Cas-OFFinder: {config.CAS_OFFINDER_PATH}")
    print("=" * 60)

    
    app.run(
        host='0.0.0.0',
        port=config.BACKEND_PORT,
        debug=config.DEBUG_MODE
    )