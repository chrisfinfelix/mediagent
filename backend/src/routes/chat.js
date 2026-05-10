const express = require("express");
const { getMedicalResponse } = require("../services/claudeService");
const { generateLinksForMedicines } = require("../services/amazonService");

const router = express.Router();

router.post("/", async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "message is required" });
  }

  try {
    const result = await getMedicalResponse(message);

    if (result.medicines && result.medicines.length > 0) {
      const medicineNames = result.medicines.map((m) => m.name);
      const amazonLinks = generateLinksForMedicines(medicineNames);

      result.medicines = result.medicines.map((med, i) => ({
        ...med,
        amazonSearchUrl: amazonLinks[i]?.searchUrl || null,
      }));
    }

    res.json({ success: true, data: result });
  } catch (error) {
    console.error("Chat error:", error.message);
    res.status(500).json({ error: "Failed to get medical response" });
  }
});

module.exports = router;