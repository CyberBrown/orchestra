import ServerCard from './ServerCard'

function ServerList({ servers, loading, error, onToggle, onRemove, onEdit, onRefresh }) {
  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-orchestra-gold border-t-transparent"></div>
        <p className="text-gray-400 mt-4">Loading servers...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6 text-center">
        <p className="text-red-300 font-semibold mb-2">Error loading servers</p>
        <p className="text-red-200 text-sm mb-4">{error}</p>
        <button
          onClick={onRefresh}
          className="px-4 py-2 bg-red-500/20 text-red-300 rounded hover:bg-red-500/30 transition-colors"
        >
          Try Again
        </button>
      </div>
    )
  }

  if (!servers || servers.length === 0) {
    return (
      <div className="bg-orchestra-blue border border-orchestra-purple rounded-lg p-12 text-center">
        <div className="text-6xl mb-4">🎵</div>
        <h3 className="text-xl font-semibold text-orchestra-light-gold mb-2">
          No MCP Servers Found
        </h3>
        <p className="text-gray-400 mb-6">
          No MCP servers are configured yet. Add your first server to get started!
        </p>
        <div className="text-sm text-gray-500 space-y-1">
          <p>Looking for config files in:</p>
          <p className="font-mono">~/.claude.json</p>
          <p className="font-mono">~/.claude/settings.json</p>
          <p className="font-mono">.claude/settings.json</p>
          <p className="font-mono">.mcp.json</p>
        </div>
      </div>
    )
  }

  // Group servers by scope
  const serversByScope = servers.reduce((acc, server) => {
    if (!acc[server.scope]) {
      acc[server.scope] = []
    }
    acc[server.scope].push(server)
    return acc
  }, {})

  const scopeOrder = ['project', 'team', 'global']

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-orchestra-light-gold">
          MCP Servers ({servers.length})
        </h2>
        <button
          onClick={onRefresh}
          className="px-4 py-2 bg-orchestra-purple text-white rounded hover:bg-opacity-80 transition-colors flex items-center gap-2"
        >
          <span>↻</span> Refresh
        </button>
      </div>

      {scopeOrder.map((scope) => {
        const scopeServers = serversByScope[scope]
        if (!scopeServers || scopeServers.length === 0) return null

        return (
          <div key={scope}>
            <h3 className="text-lg font-semibold text-gray-300 mb-3 capitalize">
              {scope} Servers ({scopeServers.length})
            </h3>
            <div className="space-y-3">
              {scopeServers.map((server) => (
                <ServerCard
                  key={`${server.scope}-${server.name}`}
                  server={server}
                  onToggle={onToggle}
                  onRemove={onRemove}
                  onEdit={onEdit}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ServerList
