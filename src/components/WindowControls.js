import React, { useState, useEffect } from 'react';
import './WindowControls.css';

/**
 * Window Controls Component
 * Displays minimize, maximize, close buttons for Electron window
 * Only visible when running in Electron desktop app
 */
function WindowControls() {
  const [isElectron, setIsElectron] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    // Check if running in Electron
    if (window.electronAPI !== undefined) {
      setIsElectron(true);
    }
  }, []);

  const handleMinimize = () => {
    if (window.electronAPI) {
      window.electronAPI.minimizeWindow();
    }
  };

  const handleMaximize = () => {
    if (window.electronAPI) {
      window.electronAPI.maximizeWindow();
      setIsMaximized(!isMaximized);
    }
  };

  const handleClose = () => {
    if (window.electronAPI) {
      window.electronAPI.closeWindow();
    }
  };

  // Don't render if not in Electron
  if (!isElectron) {
    return null;
  }

  return (
    <div className="window-controls">
      <button
        className="control-btn minimize-btn"
        onClick={handleMinimize}
        title="Minimize"
      >
        −
      </button>
      <button
        className="control-btn maximize-btn"
        onClick={handleMaximize}
        title={isMaximized ? 'Restore' : 'Maximize'}
      >
        {isMaximized ? '❐' : '□'}
      </button>
      <button
        className="control-btn close-btn"
        onClick={handleClose}
        title="Close"
      >
        ×
      </button>
    </div>
  );
}

export default WindowControls;
