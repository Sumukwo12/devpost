// ClariFact Options Page Script

const DEFAULT_SETTINGS = {
  enableNotifications: true,
  autoCheckPages: true,
  highlightLinks: false,
  enableCache: true,
  apiUrl: '',
  apiTimeout: '30',
  notifyFalse: true,
  notifySuspicious: true,
  notificationSound: false,
  notificationDuration: '10',
  analytics: true,
  clearCacheOnExit: false,
};

// Load settings on page load
document.addEventListener('DOMContentLoaded', loadSettings);

// Save button
document.querySelector('.btn-save').addEventListener('click', saveSettings);

// Reset button
document.querySelector('.btn-reset').addEventListener('click', resetSettings);

// Export button
document.querySelector('.btn-export').addEventListener('click', exportData);

/**
 * Load settings from Chrome storage
 */
function loadSettings() {
  chrome.storage.sync.get(DEFAULT_SETTINGS, (settings) => {
    document.getElementById('enable-notifications').checked = settings.enableNotifications;
    document.getElementById('auto-check-pages').checked = settings.autoCheckPages;
    document.getElementById('highlight-links').checked = settings.highlightLinks;
    document.getElementById('enable-cache').checked = settings.enableCache;
    document.getElementById('api-url').value = settings.apiUrl;
    document.getElementById('api-timeout').value = settings.apiTimeout;
    document.getElementById('notify-false').checked = settings.notifyFalse;
    document.getElementById('notify-suspicious').checked = settings.notifySuspicious;
    document.getElementById('notification-sound').checked = settings.notificationSound;
    document.getElementById('notification-duration').value = settings.notificationDuration;
    document.getElementById('analytics').checked = settings.analytics;
    document.getElementById('clear-cache-on-exit').checked = settings.clearCacheOnExit;
  });
}

/**
 * Save settings to Chrome storage
 */
function saveSettings() {
  const settings = {
    enableNotifications: document.getElementById('enable-notifications').checked,
    autoCheckPages: document.getElementById('auto-check-pages').checked,
    highlightLinks: document.getElementById('highlight-links').checked,
    enableCache: document.getElementById('enable-cache').checked,
    apiUrl: document.getElementById('api-url').value,
    apiTimeout: document.getElementById('api-timeout').value,
    notifyFalse: document.getElementById('notify-false').checked,
    notifySuspicious: document.getElementById('notify-suspicious').checked,
    notificationSound: document.getElementById('notification-sound').checked,
    notificationDuration: document.getElementById('notification-duration').value,
    analytics: document.getElementById('analytics').checked,
    clearCacheOnExit: document.getElementById('clear-cache-on-exit').checked,
  };

  // Validate numeric fields
  if (isNaN(settings.apiTimeout) || settings.apiTimeout < 5) {
    showStatus('Invalid timeout value. Must be at least 5 seconds.', 'error');
    return;
  }

  if (isNaN(settings.notificationDuration) || settings.notificationDuration < 1) {
    showStatus('Invalid notification duration. Must be at least 1 second.', 'error');
    return;
  }

  chrome.storage.sync.set(settings, () => {
    showStatus('Settings saved successfully!', 'success');
    
    // Notify background script of settings change
    chrome.runtime.sendMessage({
      action: 'settings-updated',
      settings
    });
  });
}

/**
 * Reset settings to defaults
 */
function resetSettings() {
  if (confirm('Are you sure you want to reset all settings to defaults?')) {
    chrome.storage.sync.set(DEFAULT_SETTINGS, () => {
      loadSettings();
      showStatus('Settings reset to defaults', 'success');
    });
  }
}

/**
 * Export settings and cache data
 */
function exportData() {
  chrome.storage.sync.get(null, (syncData) => {
    chrome.storage.local.get(null, (localData) => {
      const exportData = {
        timestamp: new Date().toISOString(),
        version: '1.0.0',
        settings: syncData,
        cache: localData,
      };

      // Convert to JSON string
      const jsonString = JSON.stringify(exportData, null, 2);

      // Create blob and download
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `clarifact-export-${Date.now()}.json`;
      link.click();

      showStatus('Data exported successfully!', 'success');
      URL.revokeObjectURL(url);
    });
  });
}

/**
 * Show status message
 */
function showStatus(message, type) {
  const statusEl = document.getElementById('status-message');
  statusEl.textContent = message;
  statusEl.className = `status-message status-${type}`;

  // Auto-hide success messages
  if (type === 'success') {
    setTimeout(() => {
      statusEl.className = 'status-message';
    }, 3000);
  }
}

/**
 * Initialize settings on first install
 */
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === chrome.runtime.OnInstalledReason.INSTALL) {
    chrome.storage.sync.set(DEFAULT_SETTINGS);
  }
});
