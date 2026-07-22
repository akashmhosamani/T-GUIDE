/**
 * Off-Target Analysis Integration for CRISPR Guide RNA Designer
 * Connects to Flask backend for Cas-OFFinder analysis
 */

// Backend API configuration
const BACKEND_URL = '';

// Off-target analysis state
let offTargetAnalysisState = {
    analyzing: false,
    progress: { current: 0, total: 0 },
    results: {}  // Map of guide index to off-target results
};

/**
 * Test backend connection
 */
async function testBackendConnection() {
    try {
        const response = await fetch(`${BACKEND_URL}/api/health`);
        if (response.ok) {
            const data = await response.json();
            console.log('Backend connected:', data);
            return true;
        }
    } catch (error) {
        console.warn('Backend not available:', error.message);
        return false;
    }
    return false;
}

/**
 * Analyze a single guide for off-targets
 * @param {number} guideIndex - Index in allGuides array
 */
async function analyzeOffTargets(guideIndex) {
    const guide = window.allGuides[guideIndex];
    if (!guide) return;

    // Check if already analyzed
    if (guide.offTargets) {
        showOffTargetDetails(guide, guideIndex);
        return;
    }

    try {
        // Show loading indicator
        updateGuideOffTargetUI(guideIndex, 'analyzing');

        const response = await fetch(`${BACKEND_URL}/api/analyze_guide`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                pam: guide.pam,
                guide: guide.spacer,
                mismatches: 4  // Default 4 mismatches
            })
        });

        if (!response.ok) {
            throw new Error(`Backend error: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
            // Store results in guide object
            guide.offTargets = data.offTargets;
            guide.offTargetCount = data.count;
            guide.offTargetsAnalyzed = true;

            // Update UI
            updateGuideOffTargetUI(guideIndex, 'complete', data.count);

            // Show details modal
            showOffTargetDetails(guide, guideIndex);
        } else {
            throw new Error(data.error || 'Analysis failed');
        }
    } catch (error) {
        console.error('Off-target analysis error:', error);
        updateGuideOffTargetUI(guideIndex, 'error');

        // Show error to user
        if (error.message.includes('Failed to fetch')) {
            alert('Cannot connect to backend server. Please ensure the Flask backend is running on port 5000.');
        } else {
            alert(`Off-target analysis failed: ${error.message}`);
        }
    }
}

/**
 * Analyze all visible guides in batch
 */
async function analyzeAllOffTargets() {
    if (offTargetAnalysisState.analyzing) {
        alert('Batch analysis already in progress');
        return;
    }

    // Check backend connection first
    const connected = await testBackendConnection();
    if (!connected) {
        alert('Backend server not available. Please start the Flask backend:\n\npython backend.py');
        return;
    }

    const guidesToAnalyze = window.filteredGuides
        .map((g, idx) => ({ guide: g, index: window.allGuides.indexOf(g) }))
        .filter(item => !item.guide.offTargetsAnalyzed);

    if (guidesToAnalyze.length === 0) {
        alert('All visible guides have already been analyzed');
        return;
    }

    if (!confirm(`Analyze ${guidesToAnalyze.length} guides for off-targets?\n\nThis may take a few minutes.`)) {
        return;
    }

    offTargetAnalysisState.analyzing = true;
    offTargetAnalysisState.progress = {
        current: 0,
        total: guidesToAnalyze.length
    };

    // Show progress UI
    showBatchProgressUI();

    try {
        // Prepare batch request data
        const batchData = guidesToAnalyze.map((item, idx) => ({
            id: `g${item.index}`,
            pam: item.guide.pam,
            guide: item.guide.spacer
        }));

        // Call batch API
        const response = await fetch(`${BACKEND_URL}/api/analyze_guides_batch`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                guides: batchData,
                mismatches: 4
            })
        });

        if (!response.ok) {
            throw new Error(`Batch analysis failed: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
            // Store results in guide objects
            guidesToAnalyze.forEach(item => {
                const guideId = `g${item.index}`;
                const offTargets = data.results[guideId] || [];

                item.guide.offTargets = offTargets;
                item.guide.offTargetCount = offTargets.length;
                item.guide.offTargetsAnalyzed = true;

                offTargetAnalysisState.progress.current++;
                updateBatchProgressUI();
            });

            // Refresh the table view to show counts
            renderGuides();

            alert(`Batch analysis complete!\n\n${guidesToAnalyze.length} guides analyzed.`);
        } else {
            throw new Error(data.error || 'Batch analysis failed');
        }
    } catch (error) {
        console.error('Batch analysis error:', error);
        alert(`Batch analysis failed: ${error.message}`);
    } finally {
        offTargetAnalysisState.analyzing = false;
        hideBatchProgressUI();
    }
}

/**
 * Show off-target details in a modal
 */
function showOffTargetDetails(guide, guideIndex) {
    const modal = document.getElementById('offTargetModal');
    const offTargets = guide.offTargets || [];

    // Update modal header
    document.getElementById('modalGuideNum').textContent = guideIndex + 1;
    document.getElementById('modalGuideSeq').textContent = guide.pam + guide.spacer;
    document.getElementById('modalOffTargetCount').textContent = offTargets.length;

    // Render off-target table
    const tbody = document.getElementById('offTargetTableBody');
    tbody.innerHTML = '';

    if (offTargets.length === 0) {
        const row = tbody.insertRow();
        const cell = row.insertCell();
        cell.colSpan = 6;
        cell.style.textAlign = 'center';
        cell.style.padding = '2rem';
        cell.textContent = 'No off-target sites found (within 4 mismatches)';
        cell.style.color = '#38a169';  // Green
    } else {
        offTargets.forEach((ot, idx) => {
            const row = tbody.insertRow();

            // Index
            const cellIdx = row.insertCell();
            cellIdx.textContent = idx + 1;

            // Chromosome
            const cellChr = row.insertCell();
            cellChr.textContent = ot.chromosome;

            // Position
            const cellPos = row.insertCell();
            // Convert 0-based (backend) to 1-based (frontend standard)
            const pos1Based = parseInt(ot.position) + 1;
            cellPos.textContent = pos1Based.toLocaleString();

            // Strand
            const cellStrand = row.insertCell();
            cellStrand.textContent = ot.strand;

            // Mismatches
            const cellMM = row.insertCell();
            const mmClass = ot.mismatches === 0 ? 'exact-match' :
                ot.mismatches <= 2 ? 'low-mismatch' : 'high-mismatch';
            cellMM.innerHTML = `<span class="mismatch-badge ${mmClass}">${ot.mismatches}</span>`;

            // Target sequence (with mismatches highlighted)
            const cellSeq = row.insertCell();
            cellSeq.className = 'sequence-cell';
            cellSeq.innerHTML = formatTargetSequence(ot.targetSequence, ot.targetPAM, ot.targetGuide);
        });
    }

    // Show modal
    modal.style.display = 'flex';
}

/**
 * Format target sequence with mismatch highlighting
 * Lowercase letters in Cas-OFFinder output = mismatches
 */
function formatTargetSequence(fullSeq, pam, guide) {
    if (!fullSeq) return '';

    let html = '';
    for (let i = 0; i < fullSeq.length; i++) {
        const char = fullSeq[i];
        const isUpperCase = char === char.toUpperCase();

        if (isUpperCase) {
            html += `<span style="color: #2d3748">${char}</span>`;
        } else {
            // Lowercase = mismatch (highlight in red)
            html += `<span style="color: #e53e3e; font-weight: bold">${char.toUpperCase()}</span>`;
        }
    }

    return html;
}

/**
 * Close the off-target details modal
 */
function closeOffTargetModal() {
    document.getElementById('offTargetModal').style.display = 'none';
}

/**
 * Update UI for a single guide's off-target status
 */
function updateGuideOffTargetUI(guideIndex, status, count = 0) {
    const cell = document.querySelector(`tr[data-index="${guideIndex}"] .offtarget-cell`);
    if (!cell) return;

    if (status === 'analyzing') {
        cell.innerHTML = '<span class="analyzing">Analyzing...</span>';
    } else if (status === 'complete') {
        const countClass = count === 0 ? 'zero-offtargets' :
            count <= 10 ? 'low-offtargets' : 'high-offtargets';
        cell.innerHTML = `
            <button class="offtarget-count-btn ${countClass}" onclick="analyzeOffTargets(${guideIndex}); event.stopPropagation();">
                ${count} sites
            </button>
        `;
    } else if (status === 'error') {
        cell.innerHTML = '<span class="error">Error</span>';
    }
}

/**
 * Show batch progress UI
 */
function showBatchProgressUI() {
    const progressDiv = document.getElementById('offTargetProgress');
    if (progressDiv) {
        progressDiv.style.display = 'block';
        updateBatchProgressUI();
    }
}

/**
 * Update batch progress UI
 */
function updateBatchProgressUI() {
    const progressText = document.getElementById('progressText');
    if (progressText) {
        const { current, total } = offTargetAnalysisState.progress;
        progressText.textContent = `${current}/${total}`;

        const percent = total > 0 ? Math.round((current / total) * 100) : 0;
        const progressBar = document.getElementById('progressBar');
        if (progressBar) {
            progressBar.style.width = `${percent}%`;
        }
    }
}

/**
 * Hide batch progress UI
 */
function hideBatchProgressUI() {
    const progressDiv = document.getElementById('offTargetProgress');
    if (progressDiv) {
        progressDiv.style.display = 'none';
    }
}

/**
 * Export off-target results to CSV
 */
function exportOffTargetsToCSV() {
    const guides = window.allGuides.filter(g => g.offTargetsAnalyzed);

    if (guides.length === 0) {
        alert('No off-target data to export. Analyze guides first.');
        return;
    }

    let csv = 'Guide #,Guide Sequence,PAM,Position,Strand,Off-Target Count,Chromosome,Off-Target Position,Off-Target Strand,Mismatches,Target Sequence\n';

    guides.forEach((guide, idx) => {
        const guideNum = idx + 1;
        const guideSeq = guide.spacer;
        const pam = guide.pam;
        const position = guide.genomicPosition;
        const strand = guide.strand;
        const count = guide.offTargetCount;

        if (guide.offTargets && guide.offTargets.length > 0) {
            guide.offTargets.forEach(ot => {
                csv += `${guideNum},"${guideSeq}","${pam}",${position},${strand},${count},${ot.chromosome},${ot.position},${ot.strand},${ot.mismatches},"${ot.targetSequence}"\n`;
            });
        } else {
            csv += `${guideNum},"${guideSeq}","${pam}",${position},${strand},${count},,,,,\n`;
        }
    });

    // Download CSV
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `offtarget_analysis_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
}

// Initialize backend connection check on page load
window.addEventListener('DOMContentLoaded', async () => {
    const connected = await testBackendConnection();
    if (connected) {
        console.log('✓ Backend server is running');
    } else {
        console.warn('✗ Backend server not detected. Off-target analysis will be unavailable.');
        console.warn('  Start backend with: python backend.py');
    }
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const modal = document.getElementById('offTargetModal');
    if (event.target === modal) {
        closeOffTargetModal();
    }
});
