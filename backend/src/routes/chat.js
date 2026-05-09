const express = require("express");
const {
  getMedicalResponse,
  streamMedicalResponse,
} = require("../services/claudeService");

const router = express.Router();

// ── POST /api/chat — single response ─────────────────────────
router.post("/", async (req, res) => {
  const { message, sessionHistory } = req.body;

  if (!message) {
    return res.status(400).json({ error: "message is required" });
  }

  try {
    const result = await getMedicalResponse(message, sessionHistory || []);
    res.json({ success: true, data: result });
  } catch (error) {
    console.error("Chat error:", error.message);
    res.status(500).json({ error: "Failed to get medical response" });
  }
});

// ── GET /api/chat/stream — streaming response ─────────────────
router.get("/stream", async (req, res) => {
  const { message } = req.query;

  if (!message) {
    return res.status(400).json({ error: "message query param is required" });
  }

  try {
    await streamMedicalResponse(message, res);
  } catch (error) {
    console.error("Stream error:", error.message);
    res.status(500).json({ error: "Stream failed" });
  }
});

module.exports = router;
