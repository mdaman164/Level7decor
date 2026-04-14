# Electron Desktop Application Setup

This guide covers converting the Level7 Decor React app into a desktop application using Electron.

## Prerequisites

- Node.js (v14+)
- npm or yarn
- Existing React app

## Installation & Setup

### 1. Install Electron Dependencies

```bash
npm install --save-dev electron electron-builder electron-is-dev concurrently wait-on
npm install axios
```

### 2. Update Root package.json

Replace the contents of your root `package.json` with the configuration from `ELECTRON_SETUP_CONFIG.json`.

Key additions:
- `"main": "desktop/main.js"` - Entry point for Electron
- Electron-specific scripts (electron-start, electron-build)
- electron-builder configuration under `"build"` section

### 3. Files Already Created

- **desktop/main.js** - Electron main process
- **desktop/preload.js** - Secure IPC communication bridge

### 4. Update React App (Optional)

Add window control buttons to your app header:

```javascript
// In your React component (e.g., Navbar.js)
import React from 'react';

function WindowControls() {
  const isElectron = window.electronAPI !== undefined;

  if (!isElectron) return null; // Not running in Electron

  return (
    <div style={{ position: 'absolute', right: 10, top: 10, display: 'flex', gap: '8px' }}>
      <button onClick={() => window.electronAPI.minimizeWindow()}>_</button>
      <button onClick={() => window.electronAPI.maximizeWindow()}>□</button>
      <button onClick={() => window.electronAPI.closeWindow()}>✕</button>
    </div>
  );
}

export default WindowControls;
```

## Running in Development

```bash
npm start
```

This opens two processes:
1. React dev server on http://localhost:3000
2. Electron window that loads the React app

Press Ctrl+Q to exit the app.

## Building the .exe (Windows)

### Step 1: Create React Production Build

```bash
npm run react-build
```

This creates an optimized build in the `build/` folder.

### Step 2: Build Electron Installer

```bash
npm run electron-build-win
```

Or for just the portable .exe:

```bash
npx electron-builder --win --publish=never
```

### Step 3: Locate the Installer

After build completes, find the files in `dist/`:
- `Level7 Decor Setup x.x.x.exe` - NSIS installer
- `Level7 Decor x.x.x.exe` - Portable executable

## Build Output Structure

```
dist/
├── Level7 Decor Setup x.x.x.exe    (NSIS installer)
├── Level7 Decor x.x.x.exe           (Portable version)
├── win-unpacked/                    (Unpacked files)
├── builder-effective-config.yaml
└── ...
```

## Advanced Build Options

### Build for All Platforms

```bash
npm run electron-build-all
```

Builds for Windows, macOS, and Linux.

### Build for Specific Platform

```bash
# Windows only
npm run electron-build-win

# macOS only (requires macOS)
npm run electron-build-mac

# Linux only
npm run electron-build-linux
```

## Configuration

### App Icon

Place your icons in `public/`:
- `favicon.ico` - Windows icon (256x256)
- `favicon.icns` - macOS icon
- `favicon.png` - Linux icon

### Installer Settings

Edit the `"build"` section in `package.json`:

```json
"nsis": {
  "oneClick": false,                    // Allow custom install directory
  "allowToChangeInstallationDirectory": true,
  "createDesktopShortcut": true,        // Create desktop shortcut
  "createStartMenuShortcut": true,      // Create start menu entry
  "shortcutName": "Level7 Decor"
}
```

### Code Signing (Optional)

For signing the executable:

```json
"win": {
  "certificateFile": "path/to/certificate.pfx",
  "certificatePassword": "password",
  "sign": "./customSign.js"
}
```

## Troubleshooting

### App won't start

1. Check that React dev server is running on port 3000
2. Verify `desktop/main.js` path is correct
3. Check console for errors: `Ctrl+Shift+I` in Electron window

### Build fails

1. Clear build cache: `rm -rf build/ node_modules/`
2. Reinstall dependencies: `npm install`
3. Try building React first: `npm run react-build`

### Large file size

The built .exe is typically 150-200MB. This includes:
- Chromium browser engine
- Node.js runtime
- React app and all dependencies

### App doesn't load

1. Check if React build exists: `ls build/index.html`
2. Verify `homepage` in package.json is `"./"`
3. Check for CORS errors in console

## IPC Communication

The app uses Electron IPC (Inter-Process Communication) for window control:

```javascript
// Available methods in React
window.electronAPI.minimizeWindow()
window.electronAPI.maximizeWindow()
window.electronAPI.closeWindow()
window.electronAPI.getAppVersion()
window.electronAPI.isDev()
```

## Security Features

- Context isolation enabled
- Node integration disabled
- Preload script validates all IPC messages
- Navigation restricted to app domain

## Environment Variables

Create `.env` file to customize:

```env
REACT_APP_API_URL=http://localhost:3000
REACT_APP_ENV=development
```

## Production Deployment

### Create Auto-Update Setup (Optional)

```bash
npm install electron-updater
```

Then use in main.js:

```javascript
const { autoUpdater } = require('electron-updater');
autoUpdater.checkForUpdatesAndNotify();
```

### Distribute .exe

1. The built `.exe` installer is portable and can be distributed
2. Users can install without admin rights (depending on NSIS config)
3. App installs to `%APPDATA%/Level7 Decor`

## Useful Commands

```bash
# Start development
npm start

# Build production
npm run build

# Build without publishing
npm run electron-build

# Test production build
npm run react-build
electron ./desktop/main.js

# Clear all build files
npm run clean
```

## Package Structure

```
Level7decor/
├── public/                 # Static assets
├── src/                    # React source code
├── build/                  # React production build (created after npm run build)
├── desktop/
│   ├── main.js             # Electron main process
│   └── preload.js          # IPC preload script
├── dist/                   # Electron build output (.exe, etc.)
├── node_modules/
├── package.json            # Root configuration
└── ELECTRON_SETUP_CONFIG.json  # Reference config
```

## Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [Electron Builder](https://www.electron.build/)
- [IPC Communication](https://www.electronjs.org/docs/tutorial/ipc)
- [API Reference](https://www.electronjs.org/docs/api)

## Common Issues & Solutions

### Issue: "Cannot find module 'electron-preload'"
**Solution**: This package is optional. Remove from devDependencies if not needed.

### Issue: App crashes on startup
**Solution**: 
1. Delete `~/.config/Level7\ Decor` (Linux/macOS) or `%APPDATA%/Level7 Decor` (Windows)
2. Rebuild and try again

### Issue: Window doesn't respond
**Solution**: 
1. Check if React dev server is running
2. Look for errors in DevTools (Ctrl+Shift+I)

### Issue: Can't create .exe on macOS
**Solution**: Use `npm run electron-build-mac` for macOS or use Windows/Linux machine for .exe

## Next Steps

1. ✅ Install dependencies: `npm install --save-dev electron electron-builder`
2. ✅ Update package.json with Electron config
3. ✅ Verify main.js and preload.js are in `desktop/` folder
4. ✅ Test in development: `npm start`
5. ✅ Build production: `npm run electron-build-win`
6. ✅ Find .exe in `dist/` folder
7. ✅ Distribute to users

---

**Version**: 1.0.0  
**Last Updated**: April 2026
