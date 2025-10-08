import { app, BrowserWindow, ipcMain } from 'electron'
import path from 'path'
import { fileURLToPath } from 'url'
import * as config from './config.js'
import fs from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

let mainWindow

function createWindow() {
  const preloadPath = path.join(__dirname, 'preload.cjs')
  console.log('Preload path:', preloadPath)
  console.log('Preload exists:', fs.existsSync(preloadPath))

  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    backgroundColor: '#1a1f3a',
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
    },
    titleBarStyle: 'default',
    show: false,
  })

  // Show window when ready to avoid visual flash
  mainWindow.once('ready-to-show', () => {
    mainWindow.show()
  })

  // Load the app
  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL)
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, '../index.html'))
  }

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

// IPC Handlers
function setupIpcHandlers() {
  // Read all configs
  ipcMain.handle('config:read-all', async () => {
    try {
      return await config.readAllConfigs()
    } catch (error) {
      console.error('Error reading configs:', error)
      throw error
    }
  })

  // Read specific config file
  ipcMain.handle('config:read', async (event, filePath) => {
    try {
      return await config.readConfig(filePath)
    } catch (error) {
      console.error('Error reading config:', error)
      throw error
    }
  })

  // Write config
  ipcMain.handle('config:write', async (event, filePath, configData) => {
    try {
      await config.writeConfig(filePath, configData)
      return { success: true }
    } catch (error) {
      console.error('Error writing config:', error)
      throw error
    }
  })

  // Add server
  ipcMain.handle('config:add-server', async (event, filePath, serverName, serverConfig) => {
    try {
      await config.addServer(filePath, serverName, serverConfig)
      return { success: true }
    } catch (error) {
      console.error('Error adding server:', error)
      throw error
    }
  })

  // Remove server
  ipcMain.handle('config:remove-server', async (event, filePath, serverName) => {
    try {
      await config.removeServer(filePath, serverName)
      return { success: true }
    } catch (error) {
      console.error('Error removing server:', error)
      throw error
    }
  })

  // Update server
  ipcMain.handle('config:update-server', async (event, filePath, serverName, serverConfig) => {
    try {
      await config.updateServer(filePath, serverName, serverConfig)
      return { success: true }
    } catch (error) {
      console.error('Error updating server:', error)
      throw error
    }
  })

  // Create backup
  ipcMain.handle('config:create-backup', async (event, filePath) => {
    try {
      const backupPath = await config.createBackup(filePath)
      return { success: true, backupPath }
    } catch (error) {
      console.error('Error creating backup:', error)
      throw error
    }
  })

  // Get config paths
  ipcMain.handle('config:get-paths', async () => {
    try {
      return config.getConfigPaths()
    } catch (error) {
      console.error('Error getting config paths:', error)
      throw error
    }
  })
}

// App lifecycle
app.whenReady().then(() => {
  setupIpcHandlers()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
