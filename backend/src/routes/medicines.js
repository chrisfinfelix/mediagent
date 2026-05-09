const express = require("express");
const {
  getMedicineLabel,
  checkInteractions,
} = require("../services/fdaService");
const { searchMedicine } = require("../services/amazonService");

const router = express.Router();

// ── GET /api/medicines/:name — full medicine details ─────────
router.get("/:name", async (req, res) => {
  const { name } = req.params;
  try {
    const [fdaDetails, amazonProducts] = await Promise.all([
      getMedicineLabel(name),
      searchMedicine(name),
    ]);

    res.json({ success: true, data: { fdaDetails, amazonProducts } });
  } catch (error) {
    console.error("Medicine lookup error:", error.message);
    res.status(500).json({ error: "Failed to fetch medicine details" });
  }
});

// ── POST /api/medicines/interactions — drug interaction check ─
router.post("/interactions", async (req, res) => {
  const { medicines } = req.body;
  if (!medicines || !Array.isArray(medicines)) {
    return res.status(400).json({ error: "medicines array is required" });
  }

  try {
    const results = await checkInteractions(medicines);
    res.json({ success: true, data: results });
  } catch (error) {
    console.error("Interaction check error:", error.message);
    res.status(500).json({ error: "Failed to check interactions" });
  }
});

module.exports = router;
