const { contextBridge, ipcRenderer } = require('electron');

/**
 * Preload Script
 * Exposes secure IPC methods to the renderer process (React app)
 * This maintains security by limiting what the renderer can access
 */

// Expose protected methods that allow the renderer process to use
// ipcRenderer without exposing the entire ipcRenderer object
contextBridge.exposeInMainWorld('electronAPI', {
  // Window control methods
  minimizeWindow: () => ipcRenderer.send('minimize-window'),
  maximizeWindow: () => ipcRenderer.send('maximize-window'),
  closeWindow: () => ipcRenderer.send('close-window'),

  // Async methods with returns
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  getAppPath: () => ipcRenderer.invoke('get-app-path'),
  isDev: () => ipcRenderer.invoke('is-dev'),

  // IPC communication
  send: (channel, data) => {
    // Only allow specific channels
    const validChannels = ['minimize-window', 'maximize-window', 'close-window'];
    if (validChannels.includes(channel)) {
      ipcRenderer.send(channel, data);
    }
  },

  receive: (channel, func) => {
    // Only allow specific channels
    const validChannels = ['app-update', 'error'];
    if (validChannels.includes(channel)) {
      ipcRenderer.on(channel, (event, ...args) => func(...args));
    }
  },

  // Remove listener
  removeListener: (channel) => {
    ipcRenderer.removeAllListeners(channel);
  },
});

/**
 * Make browser APIs available to React app
 */
contextBridge.exposeInMainWorld('browserAPI', {
  // Platform information
  platform: process.platform,
  arch: process.arch,
  nodeVersion: process.version,

  // Environment
  isDev: !process.env.NODE_ENV || process.env.NODE_ENV === 'development',
});
