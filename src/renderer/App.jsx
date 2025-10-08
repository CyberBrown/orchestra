import { useState, useEffect } from 'react'
import ServerList from './components/ServerList'

function App() {
  const [servers, setServers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadServers = async () => {
    setLoading(true)
    setError(null)
    try {
      if (!window.electronAPI) {
        throw new Error('Electron API not available. Please restart the application.')
      }
      const serverList = await window.electronAPI.readAllConfigs()
      setServers(serverList)
    } catch (err) {
      console.error('Error loading servers:', err)
      setError(err.message || 'Failed to load MCP servers')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    console.log('App mounted')
    console.log('window.electronAPI:', window.electronAPI)
    loadServers()
  }, [])

  const handleToggle = async (server) => {
    // TODO: Implement toggle functionality
    console.log('Toggle server:', server.name)
    // For now, just show that it's not implemented
    alert('Toggle functionality coming soon!')
  }

  const handleRemove = async (server) => {
    if (!confirm(`Are you sure you want to remove "${server.name}"?`)) {
      return
    }

    try {
      await window.electronAPI.removeServer(server.filePath, server.name)
      // Reload servers after removal
      await loadServers()
    } catch (err) {
      console.error('Error removing server:', err)
      alert(`Failed to remove server: ${err.message}`)
    }
  }

  const handleEdit = (server) => {
    // TODO: Implement edit functionality
    console.log('Edit server:', server.name)
    alert('Edit functionality coming soon!')
  }

  return (
    <div className="min-h-screen bg-orchestra-navy text-white">
      <div className="container mx-auto px-6 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-orchestra-gold to-orchestra-light-gold bg-clip-text text-transparent">
            Orchestra
          </h1>
          <p className="text-xl text-gray-300">
            MCP Server Manager for Claude Code
          </p>
        </header>

        <main className="max-w-6xl mx-auto">
          <ServerList
            servers={servers}
            loading={loading}
            error={error}
            onToggle={handleToggle}
            onRemove={handleRemove}
            onEdit={handleEdit}
            onRefresh={loadServers}
          />
        </main>
      </div>
    </div>
  )
}

export default App
