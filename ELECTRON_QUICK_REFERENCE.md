# Electron .EXE Build Quick Reference

## Quick Build Steps (Windows)

### 1. One-Command Build
```bash
npm run electron-build-win
```

### 2. What This Does Automatically
- ✅ Builds React app (`npm run react-build`)
- ✅ Creates production bundle
- ✅ Packages with Electron
- ✅ Creates Windows installer (.exe)
- ✅ Creates portable .exe
- ✅ Saves to `dist/` folder

### 3. Find Your .EXE
```
dist/
├── Level7 Decor Setup x.x.x.exe    (← Installer version)
└── Level7 Decor x.x.x.exe           (← Portable version)
```

---

## Full Development Cycle

```bash
# 1. Install dependencies (ONE TIME)
npm install
npm install --save-dev electron electron-builder concurrently wait-on

# 2. Develop & test
npm start                    # Opens dev window with hot reload

# 3. Build production .exe
npm run electron-build-win   # Creates dist/Level7\ Decor\ Setup\ x.x.x.exe
```

---

## Advanced Build Commands

| Command | Purpose | Output |
|---------|---------|--------|
| `npm run electron-build-win` | Windows installer + portable | .exe files in dist/ |
| `npm run electron-build-mac` | macOS .dmg (requires macOS) | .dmg file |
| `npm run electron-build-linux` | Linux AppImage | .AppImage file |
| `npm run electron-build-all` | All platforms | .exe, .dmg, .AppImage |
| `npm run react-build` | React build only | build/ folder |
| `npm start` | Dev mode | Electron window |

---

## Prerequisites

```bash
# Check versions
node --version           # Should be v14+
npm --version           # Should be v6+

# Install if needed
# Windows: https://nodejs.org
# macOS: brew install node
# Linux: sudo apt install nodejs npm
```

---

## Troubleshooting

### Build fails with "not found" error
```bash
# Clear cache and reinstall
rm -rf node_modules dist build
npm install
npm run electron-build-win
```

### .exe is too large (200+MB)
✅ Normal! Includes Chromium, Node.js, and React app

### App won't start after build
```bash
# Ensure React build exists
npm run react-build

# Verify build folder
ls build/index.html

# Rebuild
npm run electron-build-win
```

### Port 3000 already in use
```bash
# Kill process on port 3000
# Windows: netstat -ano | findstr :3000
#         taskkill /PID <PID> /F

# macOS/Linux: lsof -i :3000
#              kill -9 <PID>
```

---

## Installation Configuration

To customize the Windows installer, edit `package.json` → `build.nsis`:

```json
"nsis": {
  "oneClick": false,                      // Let users choose install directory
  "allowToChangeInstallationDirectory": true,
  "createDesktopShortcut": true,          // Add desktop icon
  "createStartMenuShortcut": true,        // Add start menu entry
  "shortcutName": "Level7 Decor"
}
```

---

## Distribution

### For End Users

1. **Installer Method** (Recommended)
   - Send: `Level7 Decor Setup x.x.x.exe`
   - Users: Double-click to install
   - Creates `C:\Users\{User}\AppData\Local\Level7 Decor\`

2. **Portable Method**
   - Send: `Level7 Decor x.x.x.exe`
   - Users: Run directly (no installation)
   - Works from USB/network drive

---

## File Structure

```
Level7decor/
├── desktop/
│   ├── main.js         ← Electron main process
│   └── preload.js      ← IPC security bridge
├── src/                ← React components
├── public/             ← Static files (including favicon.ico)
├── build/              ← React production build (auto-created)
├── dist/               ← Final .exe output ✓
├── package.json        ← Configuration (Electron settings)
├── ELECTRON_SETUP_CONFIG.json  ← Reference config
├── ELECTRON_BUILD_GUIDE.md     ← Full documentation
└── .env.electron       ← Environment variables
```

---

## Environment Variables

Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:3000
REACT_APP_ENV=production
```

---

## IDE Integration

### VS Code
1. Open project in VS Code
2. Terminal → New Terminal
3. Run: `npm start` (development)
4. Run: `npm run electron-build-win` (production)

### Command Line
```bash
# Navigate to project
cd /path/to/Level7decor

# Development
npm start

# Production build
npm run electron-build-win
```

---

## Quick Checklist

- [ ] Node.js v14+ installed
- [ ] Dependencies installed: `npm install`
- [ ] Electron deps: `npm install --save-dev electron electron-builder`
- [ ] package.json updated with Electron config
- [ ] `desktop/main.js` exists
- [ ] `desktop/preload.js` exists
- [ ] React app works: `npm start`
- [ ] Build test: `npm run electron-build-win`
- [ ] .exe created in `dist/` folder

---

## Support URLs

- [Electron Docs](https://www.electronjs.org/docs)
- [Electron Builder](https://www.electron.build/)
- [Node.js](https://nodejs.org/)

---

**Version**: 1.0.0  
**Last Updated**: April 2026
