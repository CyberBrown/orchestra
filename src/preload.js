const { contextBridge, ipcRenderer } = require('electron')

console.log('Preload script loaded!')

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Config file operations
  readAllConfigs: () => ipcRenderer.invoke('config:read-all'),
  readConfig: (filePath) => ipcRenderer.invoke('config:read', filePath),
  writeConfig: (filePath, config) => ipcRenderer.invoke('config:write', filePath, config),
  addServer: (filePath, serverName, serverConfig) =>
    ipcRenderer.invoke('config:add-server', filePath, serverName, serverConfig),
  removeServer: (filePath, serverName) =>
    ipcRenderer.invoke('config:remove-server', filePath, serverName),
  updateServer: (filePath, serverName, serverConfig) =>
    ipcRenderer.invoke('config:update-server', filePath, serverName, serverConfig),
  createBackup: (filePath) => ipcRenderer.invoke('config:create-backup', filePath),
  getConfigPaths: () => ipcRenderer.invoke('config:get-paths'),

  // System info
  platform: process.platform,

  // Version info
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron,
  },
})
