const fetch = require("node-fetch");

// MCP Config
const endpoint = "https://kasi-connect-server.mcpize.run";
const apiKey = process.env.MCP_API_KEY;

// Headers
const headers = {
  "Content-Type": "application/json",
  "Accept": "application/json, text/event-stream",
  "Authorization": `Bearer ${apiKey}`,
  "MCP-Protocol-Version": "2025-06-18"
};

// Initialize MCP
async function initializeMCP() {
  const res = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2025-06-18",
        capabilities: {},
        clientInfo: { name: "kasi-connect-app", version: "1.0.0" }
      }
    })
  });

  return res.json();
}

// List tools
async function listTools() {
  const res = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 2,
      method: "tools/list",
      params: {}
    })
  });

  return res.json();
}

// Call tool
async function callTool(name, args) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: {
        name,
        arguments: args
      }
    })
  });

  return res.json();
}

module.exports = {
  initializeMCP,
  listTools,
  callTool
};