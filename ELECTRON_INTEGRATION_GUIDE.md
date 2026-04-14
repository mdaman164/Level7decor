# Electron Integration Guide

## Overview

This guide shows how to integrate all Electron components with your existing React app.

## Files Created

```
Level7decor/
├── desktop/
│   ├── main.js                    ✓ Electron main process
│   └── preload.js                 ✓ IPC security bridge
├── src/components/
│   ├── WindowControls.js          ✓ Window control buttons
│   └── WindowControls.css         ✓ Button styling
├── ELECTRON_SETUP_CONFIG.json     ✓ Reference package.json
├── ELECTRON_BUILD_GUIDE.md        ✓ Full documentation
├── ELECTRON_QUICK_REFERENCE.md    ✓ Build quick reference
├── ELECTRON_INTEGRATION_GUIDE.md  ← You are here
└── .env.electron                  ✓ Environment example
```

## Step 1: Install Electron Dependencies

```bash
npm install --save-dev electron electron-builder concurrently wait-on
npm install axios
```

## Step 2: Update package.json

Copy the Electron configuration from `ELECTRON_SETUP_CONFIG.json` and paste it into your root `package.json`.

Key sections to update:
- `"main": "desktop/main.js"`
- `"build"` object (electron-builder config)
- All npm scripts

**Quick Update:**
```bash
# Backup current package.json
cp package.json package.json.backup

# Copy Electron config (use ELECTRON_SETUP_CONFIG.json as reference)
# Manually update your package.json or use the template
```

## Step 3: Verify File Locations

```bash
# These should exist now:
ls desktop/main.js              # ✓ Electron main process
ls desktop/preload.js           # ✓ IPC preload script
ls src/components/WindowControls.js   # ✓ React component
ls src/components/WindowControls.css  # ✓ Styling
```

## Step 4: Integrate Window Controls in React

### Option A: Add to Navbar Component

```javascript
// src/components/Navbar.js

import WindowControls from './WindowControls';

function Navbar({ currentPage, onPageChange }) {
  return (
    <nav className="navbar">
      <WindowControls />  {/* Add this */}
      {/* ...rest of navbar */}
    </nav>
  );
}
```

### Option B: Add to App.js

```javascript
// src/App.js

import WindowControls from './components/WindowControls';

function App() {
  return (
    <div className="app">
      <WindowControls />  {/* Add this */}
      {/* ...rest of app */}
    </div>
  );
}
```

### Option C: Custom Header

```javascript
// src/components/Header.js

import WindowControls from './WindowControls';
import './Header.css';

function Header() {
  return (
    <header className="app-header">
      <h1>Level7 Decor</h1>
      <WindowControls />
    </header>
  );
}

export default Header;
```

## Step 5: Test in Development

```bash
# Terminal 1: Start React dev server
npm start

# This command does both:
# 1. Starts React on http://localhost:3000
# 2. Launches Electron window after 3 seconds
```

Expected behavior:
- Electron window opens
- React app loads in the window
- Window control buttons appear (top-right)
- Hot reload works (edit React files and see changes)
- DevTools available (Ctrl+Shift+I)

## Step 6: Use IPC in Your Code

### Access App Info

```javascript
// In any React component
import { useEffect, useState } from 'react';

function AppInfo() {
  const [appVersion, setAppVersion] = useState('Loading...');

  useEffect(() => {
    // Check if running in Electron
    if (window.electronAPI) {
      window.electronAPI.getAppVersion().then(setAppVersion);
    }
  }, []);

  return <p>App Version: {appVersion}</p>;
}
```

### Build Production .EXE

```bash
# Build React production bundle
npm run react-build

# Create Windows .exe installer
npm run electron-build-win
```

Output:
```
dist/
├── Level7 Decor Setup x.x.x.exe    (Installer)
└── Level7 Decor x.x.x.exe           (Portable)
```

## Security Implementation

The setup includes security best practices:

✅ **Context Isolation**: Enabled
- Renderer process cannot access Node.js APIs directly
- Only whitelisted methods available via `window.electronAPI`

✅ **Preload Script**: Validates all IPC communication
- Only specific channels allowed
- All requests go through preload validation

✅ **Node Integration**: Disabled
- React app runs in isolated context
- Cannot require() native modules

✅ **Navigation Protection**: Restricted to app domain
- Can only load React app
- External links open in browser (if configured)

## Available Electron APIs

In your React code, use `window.electronAPI`:

```javascript
// Window control
window.electronAPI.minimizeWindow();
window.electronAPI.maximizeWindow();
window.electronAPI.closeWindow();

// App info
await window.electronAPI.getAppVersion();    // '1.0.0'
await window.electronAPI.getAppPath();       // '/path/to/app'
await window.electronAPI.isDev();            // true/false

// Platform info (always available)
window.browserAPI.platform;                  // 'win32', 'darwin', 'linux'
window.browserAPI.nodeVersion;               // 'v16.x.x'
```

## Adding Custom IPC Handlers

### 1. Add to desktop/main.js

```javascript
// Example: Custom greeting
ipcMain.handle('greet', (event, name) => {
  return `Hello, ${name}!`;
});
```

### 2. Update desktop/preload.js

```javascript
contextBridge.exposeInMainWorld('electronAPI', {
  // ...existing methods...
  
  // Add new method
  greet: (name) => ipcRenderer.invoke('greet', name),
});
```

### 3. Use in React

```javascript
const greeting = await window.electronAPI.greet('John');
console.log(greeting); // "Hello, John!"
```

## Debugging

### Development Mode

1. **Open DevTools**: Ctrl+Shift+I
2. **Console**: View logs and errors
3. **Network**: Monitor API calls (if needed)
4. **Application**: Check storage, cookies

### Check Main Process Logs

```bash
# Main process logs appear in terminal where you ran 'npm start'
# Look for errors starting with "Uncaught Exception" or "Error:"
```

### Common Issues

| Issue | Solution |
|-------|----------|
| App is blank | Check http://localhost:3000 loads in browser |
| Window controls don't appear | Verify WindowControls imported in correct component |
| IPC methods undefined | Check preload.js is loaded (see DevTools console) |
| Can't find port 3000 | Kill other process: `lsof -i :3000` then `kill -9 <PID>` |

## Production Build Checklist

- [ ] React app tested: `npm start` works
- [ ] No console errors in DevTools
- [ ] Window controls visible and clickable
- [ ] All components load correctly
- [ ] Backend API accessible
- [ ] Run `npm run electron-build-win`
- [ ] .exe created in `dist/` folder
- [ ] Test portable version: run dist/Level7\ Decor\ x.x.x.exe
- [ ] Test installer version: run dist/Level7\ Decor\ Setup\ x.x.x.exe

## Customization

### Change Window Size

Edit `desktop/main.js`:
```javascript
mainWindow = new BrowserWindow({
  width: 1400,      // Change to desired width
  height: 900,      // Change to desired height
  minWidth: 1024,   // Minimum size
  minHeight: 600,
  // ...
});
```

### Change App Icon

1. Create 256x256 PNG image
2. Convert to .ico using [icoconvert.com](https://icoconvert.com)
3. Save as `public/favicon.ico`
4. Rebuild: `npm run electron-build-win`

### Customize Menu

Edit `desktop/main.js` → `createMenu()` function:
```javascript
{
  label: 'Custom Menu',
  submenu: [
    {
      label: 'My Action',
      accelerator: 'Ctrl+M',
      click: () => { /* do something */ }
    }
  ]
}
```

### Add Tray Icon (System Tray)

```javascript
const { Tray } = require('electron');

function createTray() {
  const tray = new Tray('icon.png');
  tray.setToolTip('Level7 Decor');
  
  tray.on('click', () => {
    mainWindow.isVisible() ? mainWindow.hide() : mainWindow.show();
  });
}

// Call in 'ready' event
app.on('ready', () => {
  createWindow();
  createMenu();
  createTray();  // Add this
});
```

## Next Steps

1. ✅ Install dependencies
2. ✅ Update package.json
3. ✅ Verify files exist
4. ✅ Test: `npm start`
5. ✅ Add WindowControls to component
6. ✅ Build: `npm run electron-build-win`
7. ✅ Distribute .exe to users

## Getting Help

- **Electron Docs**: https://www.electronjs.org/docs
- **Electron Builder**: https://www.electron.build/
- **IPC Guide**: https://www.electronjs.org/docs/tutorial/ipc
- **Common Issues**: https://www.electronjs.org/docs/tutorial/common-issues

## Troubleshooting Reference

See **ELECTRON_QUICK_REFERENCE.md** for build troubleshooting.
See **ELECTRON_BUILD_GUIDE.md** for detailed documentation.

---

**Integration Complete!** 🎉

Your React app is now ready to run as a desktop application.

- Development: `npm start`
- Production: `npm run electron-build-win`

---

**Version**: 1.0.0  
**Last Updated**: April 2026
