import fs from 'fs/promises'
import path from 'path'
import os from 'os'

/**
 * Get all possible config file paths in order of precedence
 * @returns {Array<{path: string, scope: string}>}
 */
export function getConfigPaths() {
  const homeDir = os.homedir()
  const cwd = process.cwd()

  return [
    // Project-level configs (highest precedence)
    { path: path.join(cwd, '.claude', 'settings.json'), scope: 'project' },
    { path: path.join(cwd, '.mcp.json'), scope: 'team' },

    // Global configs (lower precedence)
    { path: path.join(homeDir, '.claude', 'settings.json'), scope: 'global' },
    { path: path.join(homeDir, '.claude.json'), scope: 'global' },
  ]
}

/**
 * Read and parse a single config file
 * @param {string} filePath
 * @returns {Promise<Object|null>}
 */
async function readConfigFile(filePath) {
  try {
    const content = await fs.readFile(filePath, 'utf-8')
    return JSON.parse(content)
  } catch (error) {
    if (error.code === 'ENOENT') {
      return null // File doesn't exist
    }
    throw error // Re-throw other errors (like JSON parse errors)
  }
}

/**
 * Read all MCP server configurations from all config files
 * @returns {Promise<Array<{name: string, config: Object, scope: string, filePath: string}>>}
 */
export async function readAllConfigs() {
  const configPaths = getConfigPaths()
  const servers = []
  const seenServers = new Set() // Track server names to avoid duplicates

  for (const { path: filePath, scope } of configPaths) {
    const config = await readConfigFile(filePath)

    if (config && config.mcpServers) {
      for (const [serverName, serverConfig] of Object.entries(config.mcpServers)) {
        // Skip if we've already seen this server (higher precedence config wins)
        if (seenServers.has(serverName)) {
          continue
        }

        seenServers.add(serverName)
        servers.push({
          name: serverName,
          config: serverConfig,
          scope,
          filePath,
          enabled: true, // All servers in config are considered enabled
        })
      }
    }
  }

  return servers
}

/**
 * Read a specific config file
 * @param {string} filePath
 * @returns {Promise<Object|null>}
 */
export async function readConfig(filePath) {
  return readConfigFile(filePath)
}

/**
 * Write config to a file (with validation)
 * @param {string} filePath
 * @param {Object} config
 */
export async function writeConfig(filePath, config) {
  // Validate JSON structure
  if (!config || typeof config !== 'object') {
    throw new Error('Invalid config: must be an object')
  }

  // Ensure parent directory exists
  const dir = path.dirname(filePath)
  await fs.mkdir(dir, { recursive: true })

  // Write with pretty formatting
  const content = JSON.stringify(config, null, 2)
  await fs.writeFile(filePath, content, 'utf-8')
}

/**
 * Create a backup of a config file
 * @param {string} filePath
 * @returns {Promise<string>} Path to the backup file
 */
export async function createBackup(filePath) {
  try {
    const content = await fs.readFile(filePath, 'utf-8')
    const timestamp = new Date().toISOString().replace(/:/g, '-').replace(/\..+/, '')
    const backupPath = `${filePath}.backup.${timestamp}`
    await fs.writeFile(backupPath, content, 'utf-8')
    return backupPath
  } catch (error) {
    if (error.code === 'ENOENT') {
      return null // No file to backup
    }
    throw error
  }
}

/**
 * Add a server to a config file
 * @param {string} filePath
 * @param {string} serverName
 * @param {Object} serverConfig
 */
export async function addServer(filePath, serverName, serverConfig) {
  // Create backup first
  await createBackup(filePath)

  // Read existing config or create new one
  let config = await readConfigFile(filePath)
  if (!config) {
    config = { mcpServers: {} }
  }
  if (!config.mcpServers) {
    config.mcpServers = {}
  }

  // Add the server
  config.mcpServers[serverName] = serverConfig

  // Write back
  await writeConfig(filePath, config)
}

/**
 * Remove a server from a config file
 * @param {string} filePath
 * @param {string} serverName
 */
export async function removeServer(filePath, serverName) {
  // Create backup first
  await createBackup(filePath)

  // Read existing config
  const config = await readConfigFile(filePath)
  if (!config || !config.mcpServers) {
    throw new Error('Config file does not exist or has no servers')
  }

  // Remove the server
  delete config.mcpServers[serverName]

  // Write back
  await writeConfig(filePath, config)
}

/**
 * Update a server in a config file
 * @param {string} filePath
 * @param {string} serverName
 * @param {Object} serverConfig
 */
export async function updateServer(filePath, serverName, serverConfig) {
  // Create backup first
  await createBackup(filePath)

  // Read existing config
  const config = await readConfigFile(filePath)
  if (!config || !config.mcpServers || !config.mcpServers[serverName]) {
    throw new Error('Server does not exist in config')
  }

  // Update the server
  config.mcpServers[serverName] = serverConfig

  // Write back
  await writeConfig(filePath, config)
}
