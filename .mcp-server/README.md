# GitHub MCP Server (scaffold)

This is a minimal Model Context Protocol (MCP) server scaffold intended for local development and hooking into VS Code's MCP/GitHub integration.

Quick start

1. cd .mcp-server
2. npm install
3. npm start

Endpoints

- GET /.mcp/health — health status
- GET /.mcp/metadata — server metadata
- POST /.mcp/request — placeholder request endpoint

Notes

- This is a scaffold. Replace the placeholder request handling with real model calls or proxies.
- For VS Code integration, point the MCP client to http://localhost:4000/.mcp
