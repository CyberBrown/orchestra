# Project: Orchestra - MCP Server Manager for Claude Code

## Overview
Build a web-based UI application called "Orchestra" that manages Claude Code MCP servers. 
It should provide a clean interface to view, enable/disable, and organize MCP servers 
without manually editing JSON configuration files.

## Core Functionality

### 1. Server Management
- Read MCP server configurations from Claude Code config files:
  - Global: `~/.claude.json` or `~/.claude/settings.json`
  - Project: `.claude/settings.json` (in project directory)
  - Team: `.mcp.json` (in project root)
- Display all configured MCP servers in a clean list/card view
- Show for each server:
  - Server name
  - Status (enabled/disabled)
  - Command and args
  - Scope (global/project/team)
  - Environment variables (if any)
- Toggle servers on/off (by commenting out or removing from JSON)
- Add new servers via a form interface
- Remove servers
- Edit server configurations

### 2. Profile System
- Create named profiles (e.g., "Web Dev", "Backend", "Data Analysis")
- Each profile stores a set of enabled servers
- Quick switch between profiles
- Save/load profiles

### 3. Config File Safety
- Validate JSON before writing
- Create backups before modifying configs
- Show diff preview before applying changes
- Error handling for malformed configs

## Technical Requirements

### Tech Stack Recommendation
Use a modern, simple stack that's easy to iterate on:
- **Frontend**: React with Vite (fast, modern, great DX)
- **Styling**: Tailwind CSS (rapid UI development)
- **Backend**: Electron or Tauri (for file system access)
  - Start with Electron for speed (more docs/examples)
  - Can migrate to Tauri later for smaller binary
- **State Management**: React Context or Zustand (keep it simple)
- **UI Components**: shadcn/ui (beautiful, accessible, customizable)

Alternative for maximum simplicity:
- Pure HTML/CSS/JS with Electron
- Or Tauri + vanilla JS if you want smaller binary

### File Structure
orchestra/
├── src/
│   ├── main/              # Electron main process
│   │   ├── index.js       # Main entry point
│   │   ├── config.js      # Config file reading/writing
│   │   └── ipc.js         # IPC handlers
│   ├── renderer/          # Frontend
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── ServerList.jsx
│   │   │   ├── ServerCard.jsx
│   │   │   ├── ProfileSelector.jsx
│   │   │   └── AddServerModal.jsx
│   │   └── utils/
│   │       └── config-parser.js
│   └── preload.js         # Electron preload script
├── package.json
└── README.md

## UI Design Guidelines
- Clean, minimal interface (developers hate bloat)
- Dark mode by default (light mode optional)
- Use a color scheme that evokes orchestral themes (deep blues, purples, golds)
- Smooth animations for toggle switches
- Clear visual feedback for all actions
- Responsive layout

## Key Features for MVP (v1)
1. ✅ Display all configured MCP servers
2. ✅ Enable/disable servers with toggle switches
3. ✅ Add new servers via form
4. ✅ Remove servers
5. ✅ Basic profiles (create, switch, delete)
6. ✅ Config backup before changes
7. ✅ JSON validation

## Nice-to-Have (v2)
- Import/export configurations
- Search/filter servers
- Server templates from awesome-mcp-servers list
- Performance monitoring (which servers are slow)
- Auto-detect project type and suggest servers
- Team config sync
- Server health check/testing

## Installation & Distribution
- Package as native app for macOS, Windows, Linux
- Provide installation instructions for:
  - Direct download (DMG, EXE, AppImage)
  - Homebrew (macOS)
  - npm global install (optional)

## Development Steps
1. Set up basic Electron + React + Vite project
2. Implement config file reading (start with ~/.claude.json)
3. Build server list UI component
4. Implement enable/disable functionality
5. Add server creation form
6. Implement profile system
7. Add config backup/validation
8. Polish UI and add animations
9. Test on different OSes
10. Write documentation

## Important Notes
- The config files are JSON, specifically in the format:
```json
{
  "mcpServers": {
    "server-name": {
      "command": "npx",
      "args": ["-y", "package-name"],
      "env": {
        "API_KEY": "value"
      }
    }
  }
}

To "disable" a server, we either remove it from the JSON or comment it out
(though JSON doesn't support comments, so removal is safer)
Always validate JSON before writing to prevent breaking Claude Code
Create timestamped backups before any modifications

Success Criteria

User can view all MCP servers in a clean UI
User can toggle servers on/off without editing JSON
User can create and switch between profiles
All changes are safely written to config files
No broken JSON files (validation + backups)
Fast, responsive UI

Getting Started

Initialize the project with your chosen stack
Set up basic Electron window
Implement config file reading from ~/.claude.json
Build the server list view
Get toggle functionality working end-to-end
Iterate from there

Focus on getting the core enable/disable functionality working first.
Everything else can be added incrementally.
