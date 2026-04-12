// ClariFact Extension Content Script

const API_URL = 'http://localhost:8000/api';

// Initialize content script
console.log('ClariFact content script loaded');

// Analyze page content on load
window.addEventListener('load', analyzePageContent);

// Also analyze when page changes
document.addEventListener('DOMContentLoaded', analyzePageContent);

// Analyze page content for suspicious claims
function analyzePageContent() {
  // Get main text content
  const paragraphs = document.querySelectorAll('p, article, .content, .post, [role="article"]');
  const texts = Array.from(paragraphs)
    .map(p => p.textContent.trim())
    .filter(text => text.length > 50)
    .slice(0, 3); // Take first 3 paragraphs

  if (texts.length > 0) {
    analyzeTexts(texts);
  }

  // Check for suspicious links
  checkLinks();
}

// Analyze texts
async function analyzeTexts(texts) {
  for (const text of texts) {
    try {
      const response = await fetch(`${API_URL}/verify/text`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: text.substring(0, 500) })
      });

      if (response.ok) {
        const result = await response.json();
        if (result.verdict !== 'likely_reliable') {
          highlightSuspiciousContent(text, result);
        }
      }
    } catch (error) {
      console.log('Analysis error:', error);
    }
  }
}

// Highlight suspicious content
function highlightSuspiciousContent(text, result) {
  const color = result.verdict === 'likely_false' ? '#ef4444' : '#fbbf24';
  const notification = document.createElement('div');
  notification.className = 'clarifact-notification';
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    border-left: 4px solid ${color};
    border-radius: 4px;
    padding: 16px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10000;
    max-width: 300px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  `;

  const header = document.createElement('div');
  header.style.cssText = 'font-weight: 600; color: #1f2937; margin-bottom: 8px;';
  header.textContent = result.verdict === 'likely_false' ? 'Potentially False' : 'Suspicious Content';

  const score = document.createElement('div');
  score.style.cssText = 'font-size: 12px; color: #6b7280;';
  score.textContent = `Truth Score: ${result.truthScore}%`;

  notification.appendChild(header);
  notification.appendChild(score);

  document.body.appendChild(notification);

  // Auto-remove after 10 seconds
  setTimeout(() => {
    notification.remove();
  }, 10000);
}

// Check for suspicious links
async function checkLinks() {
  const links = document.querySelectorAll('a[href^="http"]');
  const suspiciousPatterns = ['bit.ly', 'tinyurl', 'short.url', 'redirect'];

  for (const link of links) {
    const url = link.href;
    if (suspiciousPatterns.some(pattern => url.includes(pattern))) {
      markSuspiciousLink(link);
    }
  }
}

// Mark suspicious links
function markSuspiciousLink(link) {
  link.style.textDecoration = 'underline wavy #fbbf24';
  link.title = 'This link appears suspicious - check before clicking';
  link.addEventListener('click', (e) => {
    if (!confirm('This link appears suspicious. Are you sure you want to open it?')) {
      e.preventDefault();
    }
  });
}

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'show-verification') {
    showVerificationOverlay(request.result);
  } else if (request.action === 'get-page-analysis') {
    // Return current page analysis
    sendResponse({ analysis: window.clarifactAnalysis || null });
  }
});

// Show verification overlay
function showVerificationOverlay(result) {
  const overlay = document.createElement('div');
  overlay.className = 'clarifact-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.5);
    z-index: 10001;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  const card = document.createElement('div');
  card.style.cssText = `
    background: white;
    border-radius: 8px;
    padding: 24px;
    max-width: 500px;
    max-height: 80vh;
    overflow-y: auto;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  `;

  const color = result.verdict === 'likely_false' ? '#ef4444' : result.verdict === 'suspicious' ? '#fbbf24' : '#4ade80';

  card.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
      <h2 style="margin: 0; font-size: 18px;">ClariFact Verification</h2>
      <button style="background: none; border: none; font-size: 24px; cursor: pointer; padding: 0;">×</button>
    </div>
    
    <div style="border-left: 4px solid ${color}; padding-left: 16px; margin-bottom: 20px;">
      <div style="font-size: 14px; color: #6b7280; margin-bottom: 4px;">Truth Score</div>
      <div style="font-size: 32px; font-weight: bold; color: ${color};">${result.truthScore}</div>
    </div>
    
    <div style="background: #f3f4f6; border-radius: 6px; padding: 12px; margin-bottom: 20px;">
      <div style="font-weight: 600; margin-bottom: 4px;">${
        result.verdict === 'likely_false' ? 'Likely False' : 
        result.verdict === 'suspicious' ? 'Suspicious' : 
        'Likely Reliable'
      }</div>
      <div style="font-size: 13px; color: #6b7280;">${result.analysis}</div>
    </div>
  `;

  const closeBtn = card.querySelector('button');
  closeBtn.addEventListener('click', () => {
    overlay.remove();
  });

  overlay.appendChild(card);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });

  document.body.appendChild(overlay);

  // Store analysis for popup
  window.clarifactAnalysis = result;
}
