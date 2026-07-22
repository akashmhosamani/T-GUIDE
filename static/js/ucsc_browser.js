// UCSC Genome Browser integration for T-GUIDE
// Edit this file to update species mappings, URL format, or BED track settings.

// Persistent per-browser token so the customText URL we hand to UCSC
// never changes when the user switches regions. UCSC keys custom tracks
// by fetch URL, so a constant URL → UCSC refreshes the same track
// instead of stacking a new one each time.
function getUcscBrowserToken() {
    try {
        let t = localStorage.getItem('tguide_ucsc_token');
        if (!t) {
            t = 'tg' + Math.random().toString(36).slice(2, 10)
                     + Math.random().toString(36).slice(2, 10);
            localStorage.setItem('tguide_ucsc_token', t);
        }
        return t;
    } catch (_) {
        // localStorage disabled (private mode etc.) — fall back to a
        // per-session token kept on window so it's at least stable for
        // this tab.
        if (!window.__tguideUcscToken) {
            window.__tguideUcscToken = 'tg' + Math.random().toString(36).slice(2, 18);
        }
        return window.__tguideUcscToken;
    }
}

// Open the current job in the UCSC Genome Browser.
//
// All assembly/chromosome resolution now lives server-side in ucsc_map.py and
// is exposed via GET /api/job/<id>/ucsc — this function is a thin client that
// asks the server for {db, position}, stashes the region filter, and opens
// hgTracks with a constant customText URL (so UCSC refreshes the same track
// instead of stacking new ones when the user switches regions).
async function openBrowser() {
    const jobId = (typeof currentJobId !== 'undefined' && currentJobId) ? currentJobId : null;
    if (!jobId) {
        alert('Run a guide design job first.');
        return;
    }

    const regionSelect = document.getElementById('locationFilter');
    const region = regionSelect ? regionSelect.value : 'all';
    const token = getUcscBrowserToken();

    // Open the tab synchronously so the popup blocker treats it as a direct
    // user click; navigate it once we've resolved the assembly server-side.
    const newTab = window.open('about:blank', '_blank');

    // 1. Resolve UCSC assembly + position from the server (single source of
    //    truth, chromAlias-aware). ok=false carries a user-facing message for
    //    genomes UCSC can't show.
    let meta;
    try {
        const resp = await fetch(window.location.origin + '/api/job/' + jobId + '/ucsc');
        meta = await resp.json();
    } catch (e) {
        if (newTab && !newTab.closed) newTab.close();
        alert('Could not contact the server to open UCSC. Please try again.');
        return;
    }
    if (!meta || !meta.ok) {
        if (newTab && !newTab.closed) newTab.close();
        alert((meta && meta.message) || 'UCSC visualization is not available for this genome.');
        return;
    }

    // 2. Stash the active region filter server-side under our persistent
    //    browser token, so the BED URL below stays constant across region
    //    switches and UCSC refreshes the same custom track.
    try {
        await fetch(window.location.origin + '/api/ucsc_filter/' + encodeURIComponent(jobId), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token: token, region: region })
        });
    } catch (e) {
        console.warn('Could not store UCSC region filter (continuing anyway):', e);
    }

    // Constant URL per browser → UCSC replaces the existing track rather than
    // stacking a new one. The backend resolves the BED chromosome name the
    // same way it resolved `position`, so the track lands on the right contig.
    const bedUrl = window.location.origin
        + '/api/job/' + jobId + '/bed?_t=' + encodeURIComponent(token);

    // UCSC defaults to a ~950px track image, leaving big gutters on modern
    // monitors. Draw at roughly the user's screen width minus UCSC's own
    // ~250px chrome, clamped to a range UCSC accepts.
    const screenW = window.screen ? window.screen.width : window.innerWidth;
    const pixWidth = Math.max(1200, Math.min(3000, (screenW || 1600) - 250));

    const ucscUrl = 'https://genome.ucsc.edu/cgi-bin/hgTracks'
        + '?db='             + encodeURIComponent(meta.db)
        + '&position='       + encodeURIComponent(meta.position)
        + '&pix='            + pixWidth
        + '&hgt.customText=' + encodeURIComponent(bedUrl);

    if (newTab && !newTab.closed) {
        newTab.location.href = ucscUrl;
    } else {
        // Popup was blocked — fall back to same-tab navigation.
        window.open(ucscUrl, '_blank');
    }
}
