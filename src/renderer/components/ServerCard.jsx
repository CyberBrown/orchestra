import { useState } from 'react'

function ServerCard({ server, onToggle, onRemove, onEdit }) {
  const [isExpanded, setIsExpanded] = useState(false)

  const getScopeColor = (scope) => {
    switch (scope) {
      case 'global':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30'
      case 'project':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30'
      case 'team':
        return 'bg-green-500/20 text-green-300 border-green-500/30'
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30'
    }
  }

  return (
    <div className="bg-orchestra-blue rounded-lg p-4 border border-orchestra-purple hover:border-orchestra-gold transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-white">{server.name}</h3>
            <span
              className={`px-2 py-1 rounded text-xs font-medium border ${getScopeColor(
                server.scope
              )}`}
            >
              {server.scope}
            </span>
            <span
              className={`px-2 py-1 rounded text-xs font-medium ${
                server.enabled
                  ? 'bg-green-500/20 text-green-300'
                  : 'bg-gray-500/20 text-gray-400'
              }`}
            >
              {server.enabled ? 'Enabled' : 'Disabled'}
            </span>
          </div>

          <div className="text-sm text-gray-400 mb-2">
            <code className="bg-orchestra-navy px-2 py-1 rounded">
              {server.config.command}{' '}
              {server.config.args ? server.config.args.join(' ') : ''}
            </code>
          </div>

          {isExpanded && (
            <div className="mt-3 space-y-2 text-sm">
              <div>
                <span className="text-gray-500">Config file:</span>
                <div className="text-gray-400 font-mono text-xs mt-1 break-all">
                  {server.filePath}
                </div>
              </div>

              {server.config.env && Object.keys(server.config.env).length > 0 && (
                <div>
                  <span className="text-gray-500">Environment variables:</span>
                  <div className="bg-orchestra-navy rounded p-2 mt-1 font-mono text-xs">
                    {Object.entries(server.config.env).map(([key, value]) => (
                      <div key={key} className="text-gray-400">
                        {key}: {value.length > 50 ? value.substring(0, 50) + '...' : value}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {server.config.args && server.config.args.length > 0 && (
                <div>
                  <span className="text-gray-500">Arguments:</span>
                  <div className="bg-orchestra-navy rounded p-2 mt-1 font-mono text-xs">
                    {server.config.args.map((arg, idx) => (
                      <div key={idx} className="text-gray-400">
                        {idx + 1}. {arg}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 ml-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-3 py-1 text-sm rounded bg-orchestra-navy text-orchestra-light-gold hover:bg-orchestra-purple transition-colors"
            title={isExpanded ? 'Show less' : 'Show more'}
          >
            {isExpanded ? '▲' : '▼'}
          </button>

          {/* Toggle switch - for now just shows state, will implement later */}
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={server.enabled}
              onChange={() => onToggle && onToggle(server)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-orchestra-gold rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orchestra-gold"></div>
          </label>

          <button
            onClick={() => onRemove && onRemove(server)}
            className="px-3 py-1 text-sm rounded bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-colors"
            title="Remove server"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}

export default ServerCard
