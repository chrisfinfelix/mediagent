const express = require("express");
const {
  buildCartUrl,
  buildAffiliateLink,
} = require("../services/amazonService");

const router = express.Router();

// ── POST /api/cart/create — build a pre-filled cart URL ──────
router.post("/create", (req, res) => {
  const { items } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "items array is required" });
  }

  try {
    const cartUrl = buildCartUrl(items);
    res.json({ success: true, cartUrl, itemCount: items.length });
  } catch (error) {
    console.error("Cart creation error:", error.message);
    res.status(500).json({ error: "Failed to build cart URL" });
  }
});

// ── GET /api/cart/link?q=Ibuprofen — quick affiliate link ─────
router.get("/link", (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: "q query param is required" });

  const url = buildAffiliateLink(q);
  res.json({ success: true, url });
});

module.exports = router;
