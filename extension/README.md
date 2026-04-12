# ClariFact Browser Extension

Real-time detection of misinformation and suspicious content as you browse the web.

## Features

- **Real-time Page Analysis**: Automatically analyze web pages for misinformation
- **Context Menu Integration**: Right-click to verify selected text or links
- **Suspicious Link Detection**: Visual indicators for potentially dangerous URLs
- **Verification Overlay**: View detailed analysis without leaving the page
- **Local Caching**: Store recent verifications for instant repeat lookups
- **Customizable Alerts**: Control notification types and frequency
- **Privacy-First**: All data stored locally, encrypted communication

## Installation

### From Chrome Web Store
1. Visit [Chrome Web Store](https://chrome.google.com/webstore)
2. Search for "ClariFact"
3. Click "Add to Chrome"
4. Confirm permissions

### Manual Installation (Development)
1. Clone repository
2. Open Chrome and navigate to `chrome://extensions`
3. Enable "Developer mode" (top-right toggle)
4. Click "Load unpacked"
5. Select the `extension` folder
6. Extension is now installed!

## Usage

### Verify Text
1. Select any text on a webpage
2. Right-click and choose "Verify with ClariFact"
3. View verification results in popup or overlay

### Check Links
1. Right-click on any link
2. Choose "Check this link"
3. Receive analysis in seconds

### Page Analysis
- Extension automatically analyzes pages on load (if enabled in settings)
- Suspicious content triggers notifications
- View "ClariFact" popup for detailed analysis

### Settings
- Click extension icon → Options
- Customize notifications, caching, API endpoints
- Export/import settings and data

## Permissions

The extension requires these permissions:

- **activeTab**: To analyze current page content
- **scripting**: To inject verification logic
- **storage**: To cache results and save settings
- **contextMenus**: To add right-click options
- **webRequest**: To analyze network requests

**Your Privacy**: ClariFact respects your privacy. No personal data is collected without your consent.

## Configuration

### API Endpoint
Default: Backend running on `localhost:8000`

To use production API:
1. Open Settings (Options)
2. Enter API URL: `https://api.clarifact.ai`
3. Save

### Caching
- Results cached for 24 hours
- Clear cache in Settings
- Auto-clear on browser exit (optional)

### Notifications
- Control alert types
- Set display duration
- Optional sound alerts

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Ctrl+Shift+C | Open ClariFact popup |
| Alt+C | Toggle extension on/off |

## Troubleshooting

### Extension not working?

**Check 1: Permissions**
- Open Settings → Privacy → Site settings → Chrome extensions
- Ensure ClariFact has access to the site

**Check 2: Backend Connection**
- Verify backend is running (`http://localhost:8000`)
- Check Settings → API Configuration
- Test with `/health` endpoint

**Check 3: Console Errors**
- Right-click → Inspect
- Click "Extensions" panel
- Check for error messages

**Check 4: Clear Cache**
- Settings → Export Data
- Settings → Reset to Defaults
- Reload extension

### "Connection refused" error?

Backend is not running. Start it with:
```bash
cd backend
python -m uvicorn main:app --reload
```

### Notifications not showing?

1. Check Settings → Enable notifications
2. Verify browser notification permissions
3. Ensure content script is injected (Check panel)

## Features

### Claim Detection
Automatically extracts and analyzes individual claims in text:
- Highlights suspicious passages
- Links to sources
- Shows confidence scores

### Link Analysis
Advanced URL verification:
- Domain reputation checking
- Phishing detection
- SSL certificate validation
- Content analysis

### Context Integration
Seamless browser integration:
- Context menu items
- Keyboard shortcuts
- Popup notifications
- Full-page overlays

### Caching System
Smart result caching:
- 24-hour cache duration
- Faster repeat lookups
- Local storage only
- Manual cache control

## Performance

- Lightweight: ~2.5MB extension size
- Minimal memory usage (~30MB)
- Background processing
- Non-blocking analysis
- Instant results (cached)

## Privacy & Security

- ✓ No user tracking
- ✓ No data collection
- ✓ Encrypted communication (HTTPS)
- ✓ Local storage only
- ✓ Open source code
- ✓ Optional analytics only
- ✓ Works offline (cached results)

## Updates

Extension automatically checks for updates. To manually update:
1. Open `chrome://extensions`
2. Click "Update" next to ClariFact
3. Or enable auto-update

## Support

Having issues? Get help:

- **Documentation**: https://docs.clarifact.ai
- **Issues**: https://github.com/clarifact/extension/issues
- **Email**: support@clarifact.ai
- **Chat**: Available in Settings → Help

## Development

### Build from Source

```bash
cd extension

# Create production build
npm run build

# Package for upload
npm run package

# Run dev server (with hot reload)
npm run dev
```

### Project Structure

```
extension/
├── manifest.json         # Extension configuration
├── popup.html           # Popup UI
├── popup.js             # Popup logic
├── background.js        # Service worker (background logic)
├── content.js           # Content script (page injection)
├── options.html         # Settings page
├── options.js           # Settings logic
├── styles.css           # Shared styles
└── images/              # Icons and images
```

### Key Files

- **manifest.json**: Extension metadata and permissions
- **background.js**: Service worker handling API calls
- **content.js**: Script injected into pages
- **popup.js**: Popup interface logic

### Testing

```bash
# Load extension in Chrome developer mode
# See: chrome://extensions

# Test in console (DevTools):
chrome.runtime.sendMessage({
  action: 'verify-content',
  type: 'text',
  content: 'Sample text to verify'
});
```

## Contributing

Want to improve ClariFact? We'd love your help!

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Chrome Extensions API documentation
- Community feedback and testing
- Fact-checking partners and sources

---

**Made with ❤️ for a better informed web**
