/**
 * Off-target details modal helper.
 *
 * tool.html's close buttons call closeOffTargetModal(). The rest of this file
 * (per-guide /api/analyze_guide and /api/analyze_guides_batch calls) was removed
 * on 2026-10-20: neither endpoint exists and nothing called those functions -
 * off-targets are computed by the job worker. Clicking outside the modal is
 * handled by window.onclick in script.js.
 */
function closeOffTargetModal() {
    document.getElementById('offTargetModal').style.display = 'none';
}
