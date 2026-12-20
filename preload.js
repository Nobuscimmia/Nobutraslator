const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('electronAPI', {
  extractText: (opts) => ipcRenderer.invoke('extract-text', opts),
  openFile: (opts) => ipcRenderer.invoke('open-file', opts),
  saveFile: (opts) => ipcRenderer.invoke('save-file', opts),
  showFile: (fp) => ipcRenderer.invoke('show-file', fp)
});
