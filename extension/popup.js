// ClariFact Extension Popup Script

const appDiv = document.getElementById('app');
const fullCheckBtn = document.querySelector('.btn-primary');
const optionsBtn = document.querySelector('.btn-secondary');

// Load current verification status
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const tab = tabs[0];
  loadPageStatus(tab.id);
});

// Full check button
fullCheckBtn.addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    chrome.runtime.sendMessage({
      action: 'full-check',
      tabId: tab.id
    });
  });
});

// Options button
optionsBtn.addEventListener('click', () => {
  chrome.runtime.openOptionsPage();
});

// Load page verification status
function loadPageStatus(tabId) {
  chrome.tabs.sendMessage(tabId, { action: 'get-page-analysis' }, (response) => {
    if (chrome.runtime.lastError) {
      console.log('Page analysis not available');
      return;
    }
    
    if (response && response.analysis) {
      displayResults(response.analysis);
    }
  });
}

// Display verification results
function displayResults(analysis) {
  if (!analysis || analysis.claims.length === 0) {
    return; // Keep empty state
  }

  const { truthScore, verdict, claims, confidence } = analysis;
  
  const html = `
    <div class="section">
      <div class="section-title">Truth Score</div>
      <div class="truth-score">${truthScore}</div>
      <div style="text-align: center; font-size: 12px; opacity: 0.8;">
        ${getVerdictLabel(verdict)} • ${confidence}% confident
      </div>
    </div>

    <div class="section">
      <div class="section-title">Detected Claims</div>
      ${claims.slice(0, 3).map(claim => `
        <div class="claim-item">
          ${claim.text}
          <span class="claim-badge ${getBadgeClass(claim.score)}">
            ${claim.score}%
          </span>
        </div>
      `).join('')}
    </div>
  `;

  appDiv.innerHTML = html;
}

// Get verdict label
function getVerdictLabel(verdict) {
  switch (verdict) {
    case 'likely_reliable':
      return '✓ Likely Reliable';
    case 'suspicious':
      return '⚠ Suspicious';
    case 'likely_false':
      return '✕ Likely False';
    default:
      return 'Unknown';
  }
}

// Get badge CSS class
function getBadgeClass(score) {
  if (score > 66) return 'badge-reliable';
  if (score > 33) return 'badge-suspicious';
  return 'badge-false';
}

// Listen for updates from background
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'update-popup') {
    displayResults(request.result);
  }
});
