// ── Phase 1: Affiliate search links only ─────────────────────

function generateAmazonSearchLink(medicineName) {
  const query = encodeURIComponent(medicineName);
  const tag = process.env.AMAZON_PARTNER_TAG;
  return `https://www.amazon.com/s?k=${query}&tag=${tag}`;
}

function generateLinksForMedicines(medicineNames) {
  return medicineNames.map((name) => ({
    name,
    searchUrl: generateAmazonSearchLink(name),
  }));
}

module.exports = { generateAmazonSearchLink, generateLinksForMedicines };