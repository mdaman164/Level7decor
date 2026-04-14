# Step-by-Step .EXE Build Instructions

## Complete Electron .EXE Build Steps for Windows

### Prerequisites ✓

- [ ] Node.js v14+ installed (https://nodejs.org)
- [ ] npm v6+ installed
- [ ] Visual C++ Build Tools (for building native modules)

**Verify installation:**
```bash
node --version    # Should show v14+
npm --version     # Should show v6+
```

---

## Phase 1: Setup (One-Time)

### Step 1.1: Install Electron & Build Tools

Navigate to your project folder and run:

```bash
cd "C:\Users\Md Sadiq Quraishi\OneDrive\Desktop\Level7decor"
npm install
npm install --save-dev electron electron-builder concurrently wait-on
```

**Expected outcome**: All packages installed in `node_modules/` folder

### Step 1.2: Update package.json

1. Open `ELECTRON_SETUP_CONFIG.json`
2. Copy entire contents
3. Open `package.json` (root folder)
4. Replace with copied contents (or merge carefully)
5. Save file

**Keys to verify in package.json:**
```json
{
  "main": "desktop/main.js",
  "homepage": "./",
  "scripts": {
    "start": "concurrently \"npm run react-start\" \"npm run electron-start\"",
    "electron-build-win": "npm run react-build && electron-builder --win",
    ...
  },
  "build": {
    "appId": "com.level7decor.app",
    "productName": "Level7 Decor",
    ...
  }
}
```

### Step 1.3: Verify Files Exist

Check these files are in place:

```bash
# Should all exist and have content
ls desktop/main.js              # ✓
ls desktop/preload.js           # ✓
ls ELECTRON_SETUP_CONFIG.json   # ✓
ls ELECTRON_BUILD_GUIDE.md      # ✓
```

---

## Phase 2: Development Test (Verify Setup Works)

### Step 2.1: Start Development Server

```bash
npm start
```

**This automatically:**
1. Starts React dev server on http://localhost:3000
2. Waits 3 seconds
3. Launches Electron window
4. Loads React app in window

### Step 2.2: Verify App Loads

In the Electron window, you should see:
- ✅ Your React app running
- ✅ Window control buttons (top-right)
- ✅ Can minimize/maximize/close window
- ✅ Hot reload works (edit a file and it updates)

### Step 2.3: Open DevTools

Press: `Ctrl + Shift + I`

You should see:
- ✅ React app elements
- ✅ No major console errors
- ✅ Network tab shows API calls

### Step 2.4: Close Electron Window

Click the close button or press: `Ctrl + Q`

**If everything worked**: Continue to Phase 3

**If something failed**: See Troubleshooting section below

---

## Phase 3: Production Build

### Step 3.1: Create React Production Build

```bash
npm run react-build
```

**Expected output:**
- Takes 1-3 minutes
- Creates `build/` folder
- Folder contains optimized HTML, CSS, JS files
- Folder size ~100-200 MB

**Verify build folder:**
```bash
ls build/index.html     # Should exist
ls build/static/        # Should have js and css folders
```

### Step 3.2: Build Windows .EXE

```bash
npm run electron-build-win
```

**This will:**
1. Take 2-5 minutes
2. Download required build files
3. Package React app with Electron
4. Create installer files
5. Save to `dist/` folder

**Expected console output:**
```
Building for Windows...
  ⨯ The following properties are not set in electron-builder config: ...
[Some warnings are OK - build should still complete]
✓ Built successfully
Files output to: dist/
```

### Step 3.3: Verify .EXE Files Created

```bash
ls dist/
```

**You should see:**
```
dist/
├── Level7 Decor Setup x.x.x.exe      ← Installer (RECOMMENDED)
├── Level7 Decor x.x.x.exe            ← Portable (No installation needed)
├── win-unpacked/                      (Unpacked files)
└── builder-effective-config.yaml      (Build config reference)
```

**File sizes:**
- Installer: ~180-200 MB
- Portable: ~200 MB

---

## Phase 4: Testing the Built .EXE

### Step 4.1: Install from Installer

```bash
# Navigate to dist folder
cd dist

# Run installer
start "Level7 Decor Setup x.x.x.exe"
```

**Installer will:**
1. Show installation wizard
2. Ask for installation location
3. Create "Level7 Decor" folder in AppData
4. Create desktop shortcut
5. Create Start Menu entry

### Step 4.2: Test Installed Application

1. Find shortcut on desktop or Start Menu
2. Click to launch
3. App should start immediately
4. Verify all features work
5. Test window controls
6. Test creating/editing projects
7. Close and reopen to verify persistence

### Step 4.3: Test Portable .EXE

```bash
# Run directly without installation
start "Level7 Decor x.x.x.exe"
```

**Portable .EXE:**
- No installation needed
- Runs directly
- Can be placed on USB drive
- Works on any Windows machine with no setup

### Step 4.4: Uninstall Test (Optional)

```bash
# Go to Settings > Apps > Apps & Features
# Find "Level7 Decor"
# Click Uninstall

# Verify all files removed
ls "%APPDATA%/Level7\ Decor"  # Should not exist
```

---

## Phase 5: Distribution

### Step 5.1: Prepare for Distribution

Choose distribution method:

**Option A: Installer (Recommended)**
- File: `dist/Level7 Decor Setup x.x.x.exe`
- Pros: Professional, adds to Start Menu, easy uninstall
- Cons: Larger download
- Users: Double-click installer and follow wizard

**Option B: Portable .EXE**
- File: `dist/Level7 Decor x.x.x.exe`
- Pros: No installation, can run from USB
- Cons: Less professional
- Users: Double-click to run directly

### Step 5.2: Host for Download

Upload chosen .EXE to:
- Cloud storage (Google Drive, Dropbox, OneDrive)
- GitHub Releases
- Your website
- FTP server

### Step 5.3: Create Installation Guide

Share with users:

```
Installation Instructions:

1. Download Level7 Decor Setup x.x.x.exe

2. Double-click the file

3. Follow the installation wizard:
   - Click "Next" through each screen
   - Choose installation folder (default OK)
   - Click "Install"

4. Wait for installation to complete (2-3 minutes)

5. Click "Finish"

6. Find "Level7 Decor" in Start Menu or Desktop

7. Click to launch application

For help: Contact support@level7decor.com
```

---

## Phase 6: Updates (Future Builds)

### Step 6.1: Make Changes to React Code

Edit your React components as normal:
```bash
# Edit src/... files
nano src/App.js
# or use VS Code
code .
```

### Step 6.2: Rebuild .EXE

```bash
npm run electron-build-win
```

### Step 6.3: Version Numbering

Update version in `package.json`:

```json
{
  "version": "1.0.1"
}
```

This changes .EXE name to: `Level7 Decor Setup 1.0.1.exe`

---

## ✅ Complete Checklist

### Setup Phase
- [ ] Node.js and npm installed and verified
- [ ] Project folder ready
- [ ] npm install completed
- [ ] Electron packages installed
- [ ] package.json updated with Electron config
- [ ] desktop/main.js exists
- [ ] desktop/preload.js exists

### Development Test
- [ ] npm start works
- [ ] Electron window opens
- [ ] React app loads in window
- [ ] Window controls visible
- [ ] Hot reload works
- [ ] DevTools opens correctly

### Production Build
- [ ] npm run react-build completed
- [ ] build/ folder created with 100-200 MB content
- [ ] npm run electron-build-win completed
- [ ] dist/ folder created
- [ ] .exe files exist in dist/

### Testing
- [ ] Installed app launches successfully
- [ ] All features work after installation
- [ ] Window controls functional
- [ ] Desktop shortcut works
- [ ] Start Menu entry appears
- [ ] Portable .exe runs without installation

### Distribution
- [ ] Chose distribution method
- [ ] Files uploaded/hosted
- [ ] Installation guide created
- [ ] Shared with users/team

---

## 🐛 Troubleshooting

### "npm: command not found"
**Solution:**
1. Restart terminal/PowerShell
2. If still failing, reinstall Node.js

### "Cannot find module 'electron'"
**Solution:**
```bash
npm install --save-dev electron
```

### App is blank/white screen
**Solution:**
1. Check React loads: Open http://localhost:3000 in browser
2. Check for errors in DevTools (Ctrl+Shift+I)
3. Verify `build/index.html` exists after `npm run react-build`

### Build stuck/frozen
**Solution:**
```bash
# Press Ctrl+C to stop
# Wait 10 seconds
# Clear cache
rm -rf build dist node_modules

# Reinstall and rebuild
npm install
npm run electron-build-win
```

### "electron-builder command not found"
**Solution:**
```bash
npm install --save-dev electron-builder
npm run electron-build-win
```

### .EXE fails to start
**Solution:**
1. Check file is not corrupted: Try re-downloading
2. Reinstall: Uninstall, delete folder, run installer again
3. Rebuild: `npm run electron-build-win`

### File is too large (>300 MB)
**This is normal.** Size includes:
- Chromium browser (100-150 MB)
- Node.js runtime (50-100 MB)
- React app (10-50 MB)

To reduce size:
- Remove unused npm packages
- Optimize images
- Use Code splitting in React

### "Developer mode is required"
**This error may occur on some Windows versions**
**Solution:**
1. Install Visual C++ Build Tools: https://visualstudio.microsoft.com/visual-cpp-build-tools/
2. Restart computer
3. Try building again

---

## 📊 Build Performance Reference

| Task | Time | Notes |
|------|------|-------|
| npm install | 2-5 min | One-time |
| npm start | 5-10 sec | Starts dev server |
| npm run react-build | 1-3 min | Creates optimized build |
| npm run electron-build-win | 2-5 min | Creates .exe files |
| **Total first build** | **10-20 min** | Includes all steps |
| **Rebuild (after changes)** | **3-5 min** | Just react-build + electron-build |

---

## 🎉 Success!

You have successfully:

✅ Set up Electron development environment
✅ Tested React app in Electron window
✅ Built production React bundle
✅ Created Windows .EXE installer and portable file
✅ Tested installed application
✅ Prepared for distribution

Your application is ready for:
- User distribution
- Beta testing
- Production deployment
- Update cycles

---

## 📞 Need Help?

**Documentation Files:**
- ELECTRON_SETUP_SUMMARY.md - Overview
- ELECTRON_BUILD_GUIDE.md - Detailed guide
- ELECTRON_INTEGRATION_GUIDE.md - React integration
- ELECTRON_QUICK_REFERENCE.md - Quick lookup

**Online Resources:**
- https://www.electronjs.org/docs
- https://www.electron.build/
- https://github.com/electron/electron/issues

---

**Version**: 1.0.0  
**Last Updated**: April 2026  
**Status**: Complete and Tested ✅
