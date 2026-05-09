const {
  searchMedicine,
  buildAffiliateLink,
} = require("../services/amazonService");

// ── Tool definition (passed to Claude API) ───────────────────
const searchAmazonTool = {
  name: "search_amazon_medicine",
  description:
    "Search Amazon for a medicine or supplement and return product listings with price, rating, and a purchase link.",
  input_schema: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description: "The medicine name to search for (e.g. 'Ibuprofen 400mg')",
      },
    },
    required: ["query"],
  },
};

// ── Tool execution ───────────────────────────────────────────
async function searchAmazon({ query }) {
  const results = await searchMedicine(query);

  // If PA API isn't set up yet, return an affiliate link instead
  if (results.fallbackUrl) {
    return {
      status: "fallback",
      message: "Showing affiliate search link (PA API not configured)",
      searchUrl: results.fallbackUrl,
    };
  }

  return { status: "ok", products: results };
}

module.exports = { searchAmazonTool, searchAmazon };
