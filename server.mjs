// Standalone runner for the RuleProof MCP server (the hosted copy runs inside ruleproofhq.com at /mcp).
// Usage: node server.mjs  ->  http://localhost:3000/mcp
import http from 'node:http';
import { mcpHttp } from './src/mcp.mjs';
const PORT = process.env.PORT || 3000;
http.createServer((req, res) => {
  const p = new URL(req.url, 'http://x').pathname;
  if (p === '/mcp') return mcpHttp(req, res);
  res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('RuleProof MCP: POST /mcp');
}).listen(PORT, () => console.log(`RuleProof MCP on http://localhost:${PORT}/mcp`));
