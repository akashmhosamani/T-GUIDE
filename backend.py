"""
Flask Backend for TnpB Guide RNA Design Tool
Provides off-target analysis using Cas-OFFinder with job-based architecture
"""

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import subprocess
import tempfile
import os
import csv
import json
import uuid
import threading
import shutil
import glob
from datetime import datetime, timedelta
import config
import ucsc_map
import primer3
import twobitreader
import traceback

app = Flask(__name__, static_folder=None)

# Enable CORS for local development
if config.ENABLE_CORS:
    CORS(app)

# ── Visitor counter + location tracking (file-backed, survives restarts) ──
import urllib.request as _ureq

_counter_lock  = threading.Lock()
_COUNTER_FILE  = os.path.join(os.path.dirname(__file__), 'data', 'visitor_count.json')
_LOCATION_FILE = os.path.join(os.path.dirname(__file__), 'data', 'visitor_locations.json')

def _read_visitor_count():
    try:
        with open(_COUNTER_FILE, 'r') as f:
            return json.load(f).get('count', 0)
    except Exception:
        return 0

def _write_visitor_count(n):
    os.makedirs(os.path.dirname(_COUNTER_FILE), exist_ok=True)
    with open(_COUNTER_FILE, 'w') as f:
        json.dump({'count': n}, f)

def _read_locations():
    try:
        with open(_LOCATION_FILE, 'r') as f:
            return json.load(f)
    except Exception:
        return []

def _write_locations(locs):
    os.makedirs(os.path.dirname(_LOCATION_FILE), exist_ok=True)
    with open(_LOCATION_FILE, 'w') as f:
        json.dump(locs, f)

def _track_location(ip):
    try:
        # Skip private / loopback addresses
        if not ip or any(ip.startswith(p) for p in ('127.', '10.', '192.168.', '172.', '::1')):
            return
        url  = f'http://ip-api.com/json/{ip}?fields=status,lat,lon'
        resp = _ureq.urlopen(url, timeout=5)
        geo  = json.loads(resp.read())
        if geo.get('status') == 'success':
            with _counter_lock:
                locs = _read_locations()
                locs.append({'lat': round(geo['lat'], 1), 'lon': round(geo['lon'], 1)})
                if len(locs) > 10000:
                    locs = locs[-10000:]
                _write_locations(locs)
    except Exception:
        pass

# Global lock — only one Cas-OFFinder process runs at a time across all jobs
_cas_offinder_lock = threading.Lock()
_CAS_OFFINDER_COOLDOWN = 20  # seconds to let OS reclaim memory after each run

# ============================================================
# PRIMER DESIGN
# ============================================================

def design_primers(genome_key, chrom, target_pos, strand, genome_handle=None):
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
        target_len = 25
        
        # 5. Run Primer3
        results = primer3.bindings.designPrimers(
            {
                'SEQUENCE_ID': 'TnpB_Target',
                'SEQUENCE_TEMPLATE': sequence,
                'SEQUENCE_TARGET': [target_relative_start, target_len]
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
        
        # 6. Parse Results - Return ALL pairs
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
            
    except Exception as e:
        print(f"Primer design failed: {e}")
        
    return None

# ============================================================
# FRONTEND SERVING (Unified Server Mode)
# ============================================================

@app.route('/api/health')
def health_check():
    """Health check endpoint for frontend to verify backend is running"""
    return jsonify({'status': 'ok', 'message': 'Backend is running'})

@app.route('/api/visitor_count', methods=['POST'])
def increment_visitor_count():
    with _counter_lock:
        n = _read_visitor_count() + 1
        _write_visitor_count(n)
    # Resolve visitor IP and track location in a background thread (non-blocking)
    ip = request.headers.get('X-Forwarded-For', request.remote_addr or '')
    if ip and ',' in ip:
        ip = ip.split(',')[0].strip()
    threading.Thread(target=_track_location, args=(ip,), daemon=True).start()
    return jsonify({'count': n})

@app.route('/api/visitor_count', methods=['GET'])
def get_visitor_count():
    with _counter_lock:
        n = _read_visitor_count()
    return jsonify({'count': n})

@app.route('/api/visitor_locations', methods=['GET'])
def get_visitor_locations():
    with _counter_lock:
        locs = _read_locations()
    return jsonify(locs)

@app.route('/')
def serve_home():
    if not os.path.exists(os.path.join(os.getcwd(), 'home.html')):
        return "Error: home.html not found in " + os.getcwd(), 404
    return send_from_directory(os.getcwd(), 'home.html')

@app.route('/tool')
def serve_tool():
    if not os.path.exists(os.path.join(os.getcwd(), 'tool.html')):
        return "Error: tool.html not found in " + os.getcwd(), 404
    return send_from_directory(os.getcwd(), 'tool.html')

@app.route('/<path:path>')
def serve_static(path):
    # Security: Prevent serving source code, logs, hidden files, or internal data
    # 1. Block specific extensions
    if path.endswith('.py') or path.endswith('.sh') or path.endswith('.bat') or path.endswith('.log'):
        return "Access denied", 403
    
    # 2. Block hidden files
    if path.startswith('.'):
        return "Access denied", 403
        
    # 3. Block sensitive directories (force API usage)
    if path.startswith('jobs/') or path.startswith('__pycache__/'):
        return "Access denied (Use API)", 403
        
    return send_from_directory(os.getcwd(), path)

# ============================================================ 
# JOB SYSTEM CONFIGURATION
# ============================================================ 

JOBS_DIR = 'jobs/active'
JOB_ID_PREFIX = 'tnpb_'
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
    
    metadata_path = os.path.join(JOBS_DIR, job_id, 'metadata.json')
    with open(metadata_path, 'w') as f:
        json.dump(metadata, f, indent=2)
    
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


def cleanup_expired_jobs():
    """Delete jobs older than retention period"""
    now = datetime.utcnow()
    cleaned = 0
    
    for job_id in os.listdir(JOBS_DIR):
        metadata = get_job_metadata(job_id)
        if metadata:
            expires = datetime.fromisoformat(metadata['expires'].replace('Z', ''))
            if now > expires:
                job_dir = os.path.join(JOBS_DIR, job_id)
                shutil.rmtree(job_dir)
                print(f"Cleaned up expired job: {job_id}")
                cleaned += 1
    
    if cleaned > 0:
        print(f"Total expired jobs cleaned: {cleaned}")
    
    return cleaned


# ============================================================ 
# CAS-OFFINDER EXECUTION
# ============================================================ 

def run_cas_offinder(pam, guide, mismatches, guide_id="guide", genome_key='hg38'):
    """
    Run Cas-OFFinder for a single guide
    """
    
    # Validate inputs
    if not validate_dna_sequence(pam):
        raise ValueError(f"Invalid PAM sequence: {pam}")
    
    if not validate_guide_sequence(guide):
        raise ValueError(f"Invalid guide sequence (must be ACGT only): {guide}")
    
    if not (0 <= mismatches <= config.MAX_ALLOWED_MISMATCHES):
        raise ValueError(f"Mismatches must be between 0 and {config.MAX_ALLOWED_MISMATCHES}")
    
    # Get genome config
    genome_config = config.GENOMES.get(genome_key)
    if not genome_config:
        raise ValueError(f"Unknown genome: {genome_key}")
    
    genome_wsl_path = genome_config['wsl_path']
    
    # Create temporary directory for input/output files
    with tempfile.TemporaryDirectory() as tmpdir:
        input_path = os.path.join(tmpdir, "input.txt")
        output_path = os.path.join(tmpdir, "output.txt")
        
        pam_len = len(pam)
        guide_len = len(guide)
        
        pattern = pam + ("N" * guide_len)
        query_seq = ("N" * pam_len) + guide
        
        # Convert tmpdir path for WSL if needed
        if config.USE_WSL and os.name == 'nt':
            tmpdir_wsl = tmpdir.replace('\\', '/').replace('C:', '/mnt/c').replace('c:', '/mnt/c')
            input_path_wsl = f"{tmpdir_wsl}/input.txt"
            output_path_wsl = f"{tmpdir_wsl}/output.txt"
        else:
            input_path_wsl = input_path
            output_path_wsl = output_path
        
        # Write Cas-OFFinder input file
        with open(input_path, "w") as f:
            f.write(genome_wsl_path + "\n")
            f.write(pattern + "\n")
            f.write(f"{query_seq} {mismatches} {guide_id}\n")
        
        # Build command
        if config.USE_WSL:
            cmd = [
                config.WSL_PREFIX,
                config.CAS_OFFINDER_PATH,
                input_path_wsl,
                config.COMPUTE_DEVICE,
                output_path_wsl
            ]
        else:
            cmd = [
                config.CAS_OFFINDER_PATH,
                input_path,
                config.COMPUTE_DEVICE,
                output_path
            ]
        
        print(f"Running Cas-OFFinder...")
        try:
            # Run Cas-OFFinder
            result = subprocess.run(
                cmd,
                capture_output=True,
                text=True,
                timeout=config.OFFINDER_TIMEOUT
            )
            
            if result.returncode != 0:
                error_msg = f"Cas-OFFinder failed:\n{result.stderr}"
                print(error_msg)
                raise RuntimeError(error_msg)
            
            print(f"Cas-OFFinder completed successfully")
            
            # Parse results
            off_targets = []
            
            if os.path.exists(output_path):
                with open(output_path, 'r') as f:
                    reader = csv.reader(f, delimiter='\t')
                    for row in reader:
                        if not row or len(row) != 7:
                            continue
                        
                        off_target = {
                            'chromosome': row[1],
                            'position': int(row[2]),
                            'targetSequence': row[3],
                            'strand': row[4],
                            'mismatches': int(row[5]),
                            'guideId': row[6]
                        }
                        
                        target_full = row[3]
                        if len(target_full) >= pam_len + guide_len:
                            off_target['targetPAM'] = target_full[:pam_len]
                            off_target['targetGuide'] = target_full[pam_len:pam_len + guide_len]
                        
                        off_targets.append(off_target)
                
                print(f"Found {len(off_targets)} off-target sites")
            else:
                print("No output file generated")
            
            return off_targets
            
        except subprocess.TimeoutExpired:
            raise RuntimeError(f"Cas-OFFinder timed out after {config.OFFINDER_TIMEOUT} seconds")
        except Exception as e:
            raise RuntimeError(f"Error running Cas-OFFinder: {str(e)}")


def _run_offinder_on_path(guides_data, mismatches, pam_orientation, genome_path):
    """
    Core Cas-OFFinder runner. Runs against a single genome path and returns
    {guide_id: [off_target, ...]} for all guides in guides_data.
    """
    with tempfile.TemporaryDirectory() as tmpdir:
        input_path  = os.path.join(tmpdir, "input.txt")
        output_path = os.path.join(tmpdir, "output.txt")

        if config.USE_WSL and os.name == 'nt':
            tmpdir_wsl      = tmpdir.replace('\\', '/').replace('C:', '/mnt/c').replace('c:', '/mnt/c')
            input_path_wsl  = f"{tmpdir_wsl}/input.txt"
            output_path_wsl = f"{tmpdir_wsl}/output.txt"
        else:
            input_path_wsl  = input_path
            output_path_wsl = output_path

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
            return {}

        cmd = ([config.WSL_PREFIX, config.CAS_OFFINDER_PATH, input_path_wsl,
                config.COMPUTE_DEVICE, output_path_wsl]
               if config.USE_WSL else
               [config.CAS_OFFINDER_PATH, input_path, config.COMPUTE_DEVICE, output_path])

        start_time = time.time()
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=config.OFFINDER_TIMEOUT)
        elapsed = time.time() - start_time
        print(f"  Cas-OFFinder finished in {elapsed:.2f}s (exit {result.returncode})")

        if result.returncode != 0:
            raise RuntimeError(f"Cas-OFFinder failed with exit code {result.returncode}:\n{result.stderr}")

        hits = {gd['id']: [] for gd in guides_data}
        if os.path.exists(output_path):
            with open(output_path, 'r') as f:
                for row in csv.reader(f, delimiter='\t'):
                    if not row or len(row) != 7:
                        continue
                    guide_id = row[6]
                    if guide_id in hits and len(hits[guide_id]) < config.MAX_OFFTARGETS_PER_GUIDE:
                        hits[guide_id].append({
                            'chromosome':     row[1],
                            'position':       int(row[2]),
                            'targetSequence': row[3],
                            'strand':         row[4],
                            'mismatches':     int(row[5]),
                            'guideId':        guide_id,
                        })
        return hits


def run_cas_offinder_batch(guides_data, mismatches, pam_orientation='5prime', genome_key='hg38'):
    """
    Run Cas-OFFinder for multiple guides in a single batch.
    For chunked genomes (wheat, barley) automatically runs per chromosome chunk
    and merges results so peak RAM stays low.
    """
    genome_config = config.GENOMES.get(genome_key)
    if not genome_config:
        print(f"ERROR: Invalid genome key: {genome_key}")
        return {}

    if not guides_data:
        print("WARNING: No guides provided to batch analysis")
        return {}

    print(f"\n{'='*60}")
    print(f"BATCH ANALYSIS STARTED")
    print(f"  Genome: {genome_config['name']}")
    print(f"  Guides: {len(guides_data)}")
    print(f"  PAM Orientation: {pam_orientation}")
    print(f"  Max Mismatches: {mismatches}")
    print(f"{'='*60}")

    try:
        # ── Chunked mode (wheat / barley) ────────────────────────────────────
        if genome_config.get('chunked'):
            split_dir = os.path.join(config.GENOME_DIR, genome_config['split_dir'])
            chunk_files = sorted(glob.glob(os.path.join(split_dir, '*.2bit')))

            if not chunk_files:
                raise RuntimeError(
                    f"Chunked genome '{genome_key}' has no split files in {split_dir}. "
                    f"Run scripts/split_genome_chunks.py first."
                )

            print(f"  Mode: CHUNKED — {len(chunk_files)} chromosome files")
            merged = {gd['id']: [] for gd in guides_data}

            for i, chunk_path in enumerate(chunk_files, 1):
                chrom_name = os.path.splitext(os.path.basename(chunk_path))[0]
                print(f"\n  [{i}/{len(chunk_files)}] Chromosome: {chrom_name}")
                chunk_hits = _run_offinder_on_path(guides_data, mismatches, pam_orientation, chunk_path)
                for guide_id, hits in chunk_hits.items():
                    remaining = config.MAX_OFFTARGETS_PER_GUIDE - len(merged[guide_id])
                    if remaining > 0:
                        merged[guide_id].extend(hits[:remaining])

            total = sum(len(v) for v in merged.values())
            print(f"\n  CHUNKED run complete — {total} off-targets across all chromosomes")
            return merged

        # ── Normal mode ──────────────────────────────────────────────────────
        print(f"\nExecuting Cas-OFFinder...")
        results = _run_offinder_on_path(
            guides_data, mismatches, pam_orientation,
            genome_config['wsl_path']
        )
        total = sum(len(v) for v in results.values())
        print(f"\nResults parsed successfully:\n  Total off-targets retained: {total}")
        return results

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
        
        job_id = create_job(data)
        
        return jsonify({
            'jobId': job_id,
            'url': f'?jobId={job_id}',
            'status': 'created',
            'estimatedTime': '2-5 minutes'
        })
        
    except Exception as e:
        print(f"Error submitting job: {e}")
        return jsonify({'error': str(e)}), 500


def get_queue_position(job_id):
    """Calculate position in queue for a given job"""
    try:
        current_metadata = get_job_metadata(job_id)
        if not current_metadata or current_metadata['status'] not in ['pending', 'queued']:
            return 0
            
        current_created = current_metadata['created']
        position = 1
        
        for other_id in os.listdir(JOBS_DIR):
            if other_id == job_id:
                continue
            
            other_metadata = get_job_metadata(other_id)
            if other_metadata and other_metadata['status'] in ['queued', 'running']:
                if other_metadata['created'] < current_created:
                    position += 1
        
        return position
    except:
        return 0

@app.route('/api/job/<job_id>/status', methods=['GET'])
def get_job_status_endpoint(job_id):
    metadata = get_job_metadata(job_id)
    if not metadata:
        return jsonify({'error': 'Job not found or expired'}), 404
    
    # Add queue position if still waiting
    if metadata['status'] in ['pending', 'queued']:
        metadata['queuePosition'] = get_queue_position(job_id)
        # Estimate 2 mins per job in front
        metadata['estimatedWaitMinutes'] = metadata['queuePosition'] * 2
    elif metadata['status'] == 'running':
        metadata['queuePosition'] = 0
        metadata['estimatedWaitMinutes'] = 2
        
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
    return jsonify(results)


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

    def sort_key(g):
        is_exon = 1 if g.get('regionType', '') in ('Exon', 'CDS') else 0
        eff = (float(g.get('cnnEfficiency', 0)) + float(g.get('rnnEfficiency', 0))) / 2.0
        # When the user has filtered to one region the is_exon bit is
        # constant — the effective ordering becomes pure efficiency desc,
        # which is exactly what we want.
        return (-is_exon, -eff)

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
        cnn     = round(float(g.get('cnnEfficiency', 0)), 1)
        rnn     = round(float(g.get('rnnEfficiency', 0)), 1)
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
    genome (unsupported assembly, or an unmappable chromosome/custom sequence).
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
    try:
        results = request.json
        save_job_results(job_id, results)
        update_job_status(job_id, 'completed', {'step': 'done', 'percent': 100, 'message': 'Analysis complete'})
        return jsonify({'status': 'saved'})
    except Exception as e:
        print(f"Error saving results: {e}")
        return jsonify({'error': str(e)}), 500


@app.route('/api/job/<job_id>/analyze', methods=['POST'])
def analyze_job_endpoint(job_id):
    try:
        data = request.json
        job_dir = os.path.join(JOBS_DIR, job_id)
        with open(os.path.join(job_dir, 'input.json'), 'w') as f:
            json.dump(data, f)
        update_job_status(job_id, 'queued', {'step': 'queued', 'percent': 0, 'message': 'Waiting in queue...'}) 
        JOB_QUEUE.put(job_id)
        return jsonify({'status': 'queued', 'message': 'Job added to queue'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500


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
        
        update_job_status(job_id, 'running', {'step': 'offtarget', 'percent': 0, 'message': 'Initializing analysis...'}) 
        
        guides = full_data.get('guides', [])
        
        guides_data_for_tool = []
        for g in guides:
            guides_data_for_tool.append({
                'id': g['id'],
                'guide': g['spacer'],
                'pam': g['pam']
            })
            
        mismatches = 3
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
            raw_results = run_cas_offinder_batch(
                guides_data_for_tool,
                mismatches=mismatches,
                pam_orientation=pam_orientation,
                genome_key=genome
            )
        finally:
            time.sleep(_CAS_OFFINDER_COOLDOWN)
            _cas_offinder_lock.release()

        update_job_status(job_id, 'running', {'step': 'offtarget', 'percent': 80, 'message': 'Processing results...'}) 
        
        try:
            from ml.real_model_wrapper import batch_predict_efficiency
            spacers = [g['guide'] for g in guides_data_for_tool]
            # real_model_wrapper now returns {spacer: {'cnn': X, 'rnn': Y}}
            all_scores = batch_predict_efficiency(spacers)
            print(f"[{job_id}] Calculated CNN and RNN efficiency scores for {len(spacers)} guides")
        except Exception as e:
            print(f"[{job_id}] Warning: Failed to calculate efficiency scores: {e}")
            all_scores = {}

        gene_info = full_data.get('geneInfo', {})
        gene_chr = str(gene_info.get('chromosome', '')).replace('chr', '')
        
        genome_handle = None
        try:
            if genome in config.GENOMES:
                path = config.GENOMES[genome]['path']
                if os.path.exists(path):
                    genome_handle = twobitreader.TwoBitFile(path)
        except Exception as e:
            print(f"[{job_id}] Warning: Failed to open genome for primers: {e}")

        for g in guides:
            try:
                if genome_handle and gene_chr and gene_chr != 'custom':
                    pos = g.get('genomicPosition')
                    strand = g.get('strand')
                    if pos:
                        primer_data = design_primers(genome, gene_chr, pos, strand, genome_handle=genome_handle)
                        if primer_data:
                            g['primers'] = primer_data['primers']
            except Exception as e:
                print(f"[{job_id}] Primer design error for {g.get('id')}: {e}")

            g_id = g['id']
            g_results = raw_results.get(g_id, [])
            filtered_results = []
            counts = {0:0, 1:0, 2:0, 3:0, 4:0}
            
            g_scores = all_scores.get(g['spacer'], {'cnn': 0.0, 'rnn': 0.0})
            g['cnnEfficiency'] = g_scores.get('cnn', 0.0)
            g['rnnEfficiency'] = g_scores.get('rnn', 0.0)
            g['efficiency'] = (g['cnnEfficiency'] + g['rnnEfficiency']) / 2.0
            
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
                
                if not is_self:
                    filtered_results.append(ot)
                    if ot_mm <= 4:
                        counts[ot_mm] += 1
            
            g['offTargets'] = filtered_results
            g['offTargetCounts'] = counts
            
        full_data['guides'] = guides 
        
        update_job_status(job_id, 'running', {'step': 'offtarget', 'percent': 95, 'message': 'Saving results...'}) 
        
        save_job_results(job_id, full_data)
        update_job_status(job_id, 'completed', {'step': 'done', 'percent': 100, 'message': 'Analysis complete'})
        print(f"[{job_id}] Analysis completed successfully")
        
    except Exception as e:
        print(f"[{job_id}] Job failed: {e}")
        traceback.print_exc()
        update_job_status(job_id, 'failed', {}, error=str(e))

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

def initialize_job_queue():
    """
    Recover unfinished jobs on startup
    """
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

    # Display metadata for the page header (gene, location, scores)
    gene_symbol = data_source.get("gene_symbol", "").strip()
    cnn_score = data_source.get("cnn", "").strip()
    rnn_score = data_source.get("rnn", "").strip()
    gc_content = data_source.get("gc", "").strip()
    region_type = data_source.get("region_type", "").strip()
    exon_id = data_source.get("exon_id", "").strip()
    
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
        error = "Invalid PAM sequence"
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
                 p_data = design_primers(genome_key, chrom, pos_str, strand)
                 if p_data:
                     primers = p_data['primers']
                     # Only override if not already fetched independently
                     if not sequence_context:
                         sequence_context = p_data.get('context_seq')
                         target_rel_start = p_data.get('target_relative_start', target_rel_start)
                         genomic_start = p_data.get('context_start', 0) + 1

            # 3. Off-Target Search
            if cached_results_json:
                results = json.loads(cached_results_json)
                search_done = True
            else:
                off_targets = run_cas_offinder(pam, guide, mismatches)
                results = off_targets
                search_done = True
                
        except Exception as e:
            error = f"Analysis failed: {str(e)}"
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
      <link rel="stylesheet" href="/static/css/style.css?v=20260608b">
      <style>
        /* Off-target page specific overrides */
        .guide-meta {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            row-gap: 0.2rem;
            font-size: 0.92rem;
            color: #64748b;
            line-height: 1.4;
            margin: 0;
        }
        .guide-meta > span { white-space: nowrap; }
        .guide-meta > span:not(:last-child)::after {
            content: "·";
            margin: 0 0.65rem;
            color: #cbd5e1;
            font-weight: 400;
        }
        .guide-meta .gm-gene { font-weight: 700; color: #334155; }
        .guide-meta strong { font-weight: 600; color: #334155; }
        .browser-container {
            background: #fff;
            border: 1px solid var(--border-light);
            border-radius: var(--radius-lg);
            padding: 1rem;
            margin-bottom: 2rem;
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
            padding: 1.5rem;
            margin-bottom: 2rem;
            box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }
        
        .primer-header {
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 1rem;
            color: var(--primary);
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
            padding: 0.5rem;
            background: #f8fafc;
            border-bottom: 1px solid #e2e8f0;
            color: #64748b;
            font-weight: 600;
        }
        
        .primer-table td {
            padding: 0.5rem;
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
            padding: 1rem;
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
      
      <div class="container wide-container" style="margin-top: 2rem;">
        <header style="margin-bottom: 1.5rem; text-align: center;">
            <h1 style="font-size: 1.6rem; font-weight: 700; color: #0f172a; margin: 0 0 0.4rem 0; line-height: 1.2;">
                {% if guide_rank %}Guide #{{ guide_rank }} · {% endif %}<span style="font-family: ui-monospace, 'SF Mono', Menlo, monospace; letter-spacing: 0.03em;">{{ guide }}</span>
            </h1>
            <div class="guide-meta">
                {% if gene_symbol %}<span class="gm-gene">{{ gene_symbol }}</span>{% endif %}
                {% if chrom and position and chrom != 'custom' %}<span>chr{{ chrom|replace('chr','') }}:{{ "{:,}".format(position|int) }} ({{ '−' if strand in ['-','-1'] else '+' }})</span>{% endif %}
                {% if region_type %}<span>{{ region_type }}{% if exon_id and exon_id not in ['N/A',''] %} ({{ exon_id }}){% endif %}</span>{% endif %}
                {% if cnn_score %}<span>CNN <strong>{{ cnn_score }}%</strong></span>{% endif %}
                {% if rnn_score %}<span>RNN <strong>{{ rnn_score }}%</strong></span>{% endif %}
                {% if gc_content %}<span>GC <strong>{{ gc_content }}%</strong></span>{% endif %}
            </div>
        </header>
      
        {% if error %}
          <div class="error-message" style="color:red; background:#fee; padding:1rem; border-radius:4px; margin-bottom:1rem;">{{ error }}</div>
        {% endif %}
      
        {% if search_done %}
          
          <!-- VISUALIZATION SECTION -->
          {% if sequence_context %}
          <div class="browser-container">
            <h3 style="margin-bottom: 1rem; color: var(--secondary-dark);">Genome Browser View</h3>
            <svg id="genomeBrowser"></svg>
            <div style="margin-top: 0.5rem; font-size: 0.8rem; color: #64748b; text-align: center;">
                Scroll to zoom • Drag to pan • Shows target guide and all designed primers
            </div>
          </div>
          {% endif %}

          <!-- PRIMERS TABLE -->
          {% if primers %}
          <div class="primer-section">
            <div class="primer-header">
                <span>🧬 Primer Pairs ({{ primers|length }})</span>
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
                <h3>Off-Target Sites ({{ results|length }})</h3>
              </div>
              <div class="table-container">
                <table style="width:100%; border-collapse:collapse;">
                  <thead>
                    <tr style="background:#f8fafc; text-align:left;">
                      <th style="padding:8px;">#</th>
                      <th style="padding:8px;">Chr</th>
                      <th style="padding:8px;">Pos</th>
                      <th style="padding:8px;">Strand</th>
                      <th style="padding:8px;">MM</th>
                      <th style="padding:8px;">Sequence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {% for r in results %}
                    <tr style="border-bottom:1px solid #eee;">
                      <td style="padding:8px;">{{ loop.index }}</td>
                      <td style="padding:8px;">{{ r.chromosome }}</td>
                      <td style="padding:8px;">{{ r.position }}</td>
                      <td style="padding:8px;">{{ r.strand }}</td>
                      <td style="padding:8px;"><span class="mm-badge mm-{{ r.mismatches }}">{{ r.mismatches }}</span></td>
                      <td style="padding:8px; font-family:monospace;">{{ r.targetSequence }}</td>
                    </tr>
                    {% endfor %}
                  </tbody>
                </table>
              </div>
            </div>
            <div class="table-footer-notes" style="margin-top: 2rem; font-size: 0.85rem; color: #64748b; line-height: 1.6; padding: 1rem; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                <p><strong>Off-target Analysis Reference:</strong> Identified using Cas-OFFinder. <em>Bae, S., et al. (2014). Cas-OFFinder: a fast and versatile algorithm that searches for potential off-target sites of Cas9 RNA-guided endonucleases. Bioinformatics, 30(10), 1473–1475.</em></p>
            </div>
        {% endif %}
      </div>

      <!-- Scripts -->
      <script src="/static/js/script.js"></script>
      <script>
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
        cnn_score=cnn_score,
        rnn_score=rnn_score,
        gc_content=gc_content,
        region_type=region_type,
        exon_id=exon_id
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
    print(f"Use WSL prefix: {config.USE_WSL}")
    print("=" * 60)

    
    app.run(
        host='0.0.0.0',
        port=config.BACKEND_PORT,
        debug=config.DEBUG_MODE
    )