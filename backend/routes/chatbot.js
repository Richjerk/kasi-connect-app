const express = require("express");
const router = express.Router();
const { callTool } = require("../services/mcpClient");

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await callTool("echo", { text: message });

    res.json({ reply: response.result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "MCP error" });
  }
});

module.exports = router;