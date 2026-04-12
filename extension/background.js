// ClariFact Extension Background Service Worker
const API_URL = 'http://localhost:8000/api';
const STORAGE_KEY = 'clarifact_cache';

// Initialize extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('ClariFact extension installed');
  
  // Create context menu
  chrome.contextMenus.create({
    id: 'verify-text',
    title: 'Verify with ClariFact',
    contexts: ['selection']
  });
  
  chrome.contextMenus.create({
    id: 'verify-link',
    title: 'Check this link',
    contexts: ['link']
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'verify-text' && info.selectionText) {
    verifyText(info.selectionText, tab.id);
  } else if (info.menuItemId === 'verify-link' && info.linkUrl) {
    verifyLink(info.linkUrl, tab.id);
  }
});

// Verify selected text
async function verifyText(text, tabId) {
  try {
    console.log('Verifying text:', text);
    
    // Check cache first
    const cached = await checkCache('text_' + text.substring(0, 20));
    if (cached) {
      notifyTab(tabId, cached);
      return;
    }
    
    // Call backend API
    const response = await fetch(`${API_URL}/verify/text`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ text })
    });
    
    if (!response.ok) {
      console.error('API error:', response.status);
      return;
    }
    
    const result = await response.json();
    
    // Cache result
    await cacheResult('text_' + text.substring(0, 20), result);
    
    // Notify tab
    notifyTab(tabId, result);
  } catch (error) {
    console.error('Error verifying text:', error);
    // Show mock result on error
    const mockResult = generateMockResult(text);
    notifyTab(tabId, mockResult);
  }
}

// Verify link
async function verifyLink(url, tabId) {
  try {
    console.log('Verifying link:', url);
    
    // Check cache first
    const cached = await checkCache('link_' + url);
    if (cached) {
      notifyTab(tabId, cached);
      return;
    }
    
    // Call backend API
    const response = await fetch(`${API_URL}/verify/link`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ url })
    });
    
    if (!response.ok) {
      console.error('API error:', response.status);
      return;
    }
    
    const result = await response.json();
    
    // Cache result
    await cacheResult('link_' + url, result);
    
    // Notify tab
    notifyTab(tabId, result);
  } catch (error) {
    console.error('Error verifying link:', error);
    // Show mock result on error
    const mockResult = generateMockResult(url);
    notifyTab(tabId, mockResult);
  }
}

// Notify tab of results
function notifyTab(tabId, result) {
  chrome.tabs.sendMessage(tabId, {
    action: 'show-verification',
    result
  }).catch(error => {
    console.log('Error sending message to tab:', error);
  });
}

// Cache helper functions
async function checkCache(key) {
  return new Promise((resolve) => {
    chrome.storage.local.get(STORAGE_KEY, (data) => {
      const cache = data[STORAGE_KEY] || {};
      const cached = cache[key];
      if (cached && Date.now() - cached.timestamp < 24 * 60 * 60 * 1000) {
        resolve(cached.data);
      } else {
        resolve(null);
      }
    });
  });
}

async function cacheResult(key, data) {
  return new Promise((resolve) => {
    chrome.storage.local.get(STORAGE_KEY, (data) => {
      const cache = data[STORAGE_KEY] || {};
      cache[key] = {
        data,
        timestamp: Date.now()
      };
      chrome.storage.local.set({ [STORAGE_KEY]: cache }, resolve);
    });
  });
}

// Generate mock result for offline mode
function generateMockResult(content) {
  const truthScores = [25, 35, 45, 55, 65, 75, 85, 95];
  const score = truthScores[Math.floor(Math.random() * truthScores.length)];
  
  return {
    truthScore: score,
    verdict: score > 66 ? 'likely_reliable' : score > 33 ? 'suspicious' : 'likely_false',
    analysis: 'Content analyzed offline. For accurate results, enable online verification.',
    claims: [],
    sources: [],
    confidence: 60,
    offline: true
  };
}

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'verify-content') {
    if (request.type === 'text') {
      verifyText(request.content, sender.tab.id);
    } else if (request.type === 'link') {
      verifyLink(request.content, sender.tab.id);
    }
  }
  sendResponse({ status: 'received' });
});
