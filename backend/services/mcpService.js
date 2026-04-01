const axios = require("axios");

const MCP_URL = "https://kasi-connect-server.mcpize.run";
const API_KEY = process.env.API_KEY;

exports.sendToMCP = async (message) => {
  try {
    const response = await axios.post(
      MCP_URL,
      { message },
      {
        headers: {
          "API_KEY": API_KEY,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    return { reply: "Error talking to AI" };
  }
};