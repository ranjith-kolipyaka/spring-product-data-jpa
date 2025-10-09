const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

// Basic health endpoint
app.get('/.mcp/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), host: os.hostname() });
});

// Metadata endpoint typically required by MCP clients
app.get('/.mcp/metadata', (req, res) => {
  res.json({
    name: 'github-mcp-server',
    version: '0.1.0',
    description: 'A minimal MCP server scaffold for VS Code integration',
    methods: ['completion', 'chat', 'metadata']
  });
});

// Example POST endpoint for model requests (placeholder)
app.post('/.mcp/request', (req, res) => {
  const { prompt } = req.body || {};
  // Placeholder response — replace with real model invocation
  res.json({
    id: Date.now(),
    input: prompt || null,
    output: `Echo: ${prompt || ''}`
  });
});

app.listen(PORT, () => {
  console.log(`MCP server listening on http://localhost:${PORT}`);
});
