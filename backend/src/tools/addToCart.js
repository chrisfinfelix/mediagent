const { buildCartUrl } = require("../services/amazonService");

// ── Tool definition (passed to Claude API) ───────────────────
const addToCartTool = {
  name: "add_to_cart",
  description:
    "Build an Amazon cart URL pre-filled with the recommended medicines. Returns a URL the user can open to complete their purchase.",
  input_schema: {
    type: "object",
    properties: {
      items: {
        type: "array",
        description: "List of medicines to add",
        items: {
          type: "object",
          properties: {
            asin: { type: "string", description: "Amazon product ASIN" },
            quantity: {
              type: "number",
              description: "Quantity to add (default 1)",
            },
          },
          required: ["asin"],
        },
      },
    },
    required: ["items"],
  },
};

// ── Tool execution ───────────────────────────────────────────
async function addToCart({ items }) {
  if (!items || items.length === 0) {
    return { status: "error", message: "No items provided" };
  }

  const cartUrl = buildCartUrl(items);
  return {
    status: "ok",
    cartUrl,
    itemCount: items.length,
    message:
      "Cart URL created. User can open this to complete their Amazon purchase.",
  };
}

module.exports = { addToCartTool, addToCart };
