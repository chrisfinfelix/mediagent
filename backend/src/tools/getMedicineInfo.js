const { getMedicineLabel } = require("../services/fdaService");

// ── Tool definition (passed to Claude API) ───────────────────
const getMedicineInfoTool = {
  name: "get_medicine_details",
  description:
    "Fetch detailed information about a medicine from the OpenFDA database: dosage, warnings, interactions, side effects.",
  input_schema: {
    type: "object",
    properties: {
      medicine_name: {
        type: "string",
        description: "Name of the medicine (e.g. 'Ibuprofen')",
      },
    },
    required: ["medicine_name"],
  },
};

// ── Tool execution ───────────────────────────────────────────
async function getMedicineDetails({ medicine_name }) {
  const details = await getMedicineLabel(medicine_name);
  if (!details) {
    return {
      status: "not_found",
      message: `No FDA data found for ${medicine_name}`,
    };
  }
  return { status: "ok", details };
}

module.exports = { getMedicineInfoTool, getMedicineDetails };
