const axios = require("axios");

const FDA_BASE = process.env.FDA_API_BASE || "https://api.fda.gov";

// ── Fetch medicine label info from OpenFDA ───────────────────
async function getMedicineLabel(medicineName) {
  try {
    const url = `${FDA_BASE}/drug/label.json`;
    const res = await axios.get(url, {
      params: {
        search: `openfda.brand_name:"${medicineName}"`,
        limit: 1,
      },
    });

    const label = res.data?.results?.[0];
    if (!label) return null;

    return {
      name: medicineName,
      purpose: label.purpose?.[0] || null,
      dosage: label.dosage_and_administration?.[0] || null,
      warnings: label.warnings?.[0] || null,
      interactions: label.drug_interactions?.[0] || null,
      contraindications: label.contraindications?.[0] || null,
      activeIngredient: label.active_ingredient?.[0] || null,
      sideEffects: label.adverse_reactions?.[0] || null,
    };
  } catch (error) {
    console.error("FDA API error:", error.message);
    return null;
  }
}

// ── Check drug interactions between multiple medicines ───────
async function checkInteractions(medicineNames) {
  // OpenFDA doesn't have a dedicated interaction endpoint.
  // Pull individual labels and extract interaction text.
  const results = await Promise.all(medicineNames.map(getMedicineLabel));
  return results
    .filter(Boolean)
    .map((m) => ({ name: m.name, interactions: m.interactions }));
}

module.exports = { getMedicineLabel, checkInteractions };
