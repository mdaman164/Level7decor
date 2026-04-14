const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');
const isWindows = process.platform === 'win32';

// Keep a global reference of the window object
let mainWindow;

/**
 * Create the browser window
 */
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 600,
    icon: path.join(__dirname, '../public/favicon.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  // Load the app
  const startUrl = isDev
    ? 'http://localhost:3000' // React dev server
    : `file://${path.join(__dirname, '../build/index.html')}`; // Production build

  mainWindow.loadURL(startUrl);

  // Open DevTools in development
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  // Handle window closed
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

/**
 * Create application menu
 */
function createMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'Exit',
          accelerator: 'CmdOrCtrl+Q',
          click: () => {
            app.quit();
          },
        },
      ],
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
      ],
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
      ],
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About',
          click: () => {
            // You can create an about window or dialog here
          },
        },
      ],
    },
  ];

  // Remove View menu in production
  if (!isDev) {
    template.splice(2, 1); // Remove View menu
  }

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

/**
 * IPC Handlers - Handle communication from renderer process
 */

// Get app version
ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

// Get app path
ipcMain.handle('get-app-path', () => {
  return app.getAppPath();
});

// Minimize window
ipcMain.on('minimize-window', () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
});

// Maximize window
ipcMain.on('maximize-window', () => {
  if (mainWindow) {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  }
});

// Close window
ipcMain.on('close-window', () => {
  if (mainWindow) {
    mainWindow.close();
  }
});

// Check if running in dev mode
ipcMain.handle('is-dev', () => {
  return isDev;
});

/**
 * Application Event Handlers
 */

// When electron has finished initialization
app.on('ready', () => {
  createWindow();
  createMenu();
});

// Quit when all windows are closed
app.on('window-all-closed', () => {
  // On macOS, apps typically stay until user quits explicitly
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Re-create window when app is activated (macOS)
app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// Handle any uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
});

/**
 * Handle window creation security
 */
app.on('web-contents-created', (event, contents) => {
  // Block navigation to URLs
  contents.on('will-navigate', (event, navigationUrl) => {
    const parsedUrl = new URL(navigationUrl);

    // Allow navigation within the app
    if (parsedUrl.origin !== 'http://localhost:3000' && 
        !navigationUrl.startsWith('file://')) {
      event.preventDefault();
    }
  });

  // Block opening new windows
  contents.setWindowOpenHandler(({ url }) => {
    // Allow file and http(s) URLs
    if (url.startsWith('file://') || url.startsWith('http://') || url.startsWith('https://')) {
      return { action: 'allow' };
    }

    return { action: 'deny' };
  });

  // Prevent webview creation
  contents.on('before-input-event', (event, input) => {
    // Block devtools shortcut in production
    if (!isDev && input.control && input.shift && input.key.toLowerCase() === 'i') {
      event.preventDefault();
    }
  });
});
