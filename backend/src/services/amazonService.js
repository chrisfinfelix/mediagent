const amazonPaapi = require("amazon-paapi");

// ── Amazon PA API config ─────────────────────────────────────
const commonParameters = {
  AccessKey: process.env.AMAZON_ACCESS_KEY,
  SecretKey: process.env.AMAZON_SECRET_KEY,
  PartnerTag: process.env.AMAZON_PARTNER_TAG,
  PartnerType: "Associates",
  Marketplace: "www.amazon.com",
};

// ── Search for a medicine on Amazon ─────────────────────────
async function searchMedicine(query) {
  try {
    const requestParameters = {
      Keywords: query,
      SearchIndex: "HealthPersonalCare",
      ItemCount: 4,
      Resources: [
        "Images.Primary.Medium",
        "ItemInfo.Title",
        "Offers.Listings.Price",
        "CustomerReviews.StarRating",
        "CustomerReviews.Count",
        "DetailPageURL",
      ],
    };

    const data = await amazonPaapi.SearchItems(
      commonParameters,
      requestParameters,
    );
    return formatProducts(data.SearchResult?.Items || []);
  } catch (error) {
    console.error("Amazon search error:", error.message);
    // Fallback: return an affiliate search link
    return { fallbackUrl: buildAffiliateLink(query) };
  }
}

// ── Build a pre-filled Amazon cart URL ───────────────────────
function buildCartUrl(items) {
  // items = [{ asin: "B001234", quantity: 1 }, ...]
  const base = "https://www.amazon.com/gp/aws/cart/add.html";
  const params = new URLSearchParams({
    AssociateTag: process.env.AMAZON_PARTNER_TAG,
  });

  items.forEach(({ asin, quantity }, i) => {
    params.append(`ASIN.${i + 1}`, asin);
    params.append(`Quantity.${i + 1}`, quantity || 1);
  });

  return `${base}?${params.toString()}`;
}

// ── Affiliate link fallback (no PA API needed) ───────────────
function buildAffiliateLink(query) {
  const encoded = encodeURIComponent(query);
  return `https://www.amazon.com/s?k=${encoded}&tag=${process.env.AMAZON_PARTNER_TAG}`;
}

// ── Format raw Amazon API response ──────────────────────────
function formatProducts(items) {
  return items.map((item) => ({
    asin: item.ASIN,
    title: item.ItemInfo?.Title?.DisplayValue,
    price: item.Offers?.Listings?.[0]?.Price?.DisplayAmount,
    image: item.Images?.Primary?.Medium?.URL,
    rating: item.CustomerReviews?.StarRating?.DisplayValue,
    reviewCount: item.CustomerReviews?.Count?.DisplayValue,
    url: item.DetailPageURL,
  }));
}

module.exports = { searchMedicine, buildCartUrl, buildAffiliateLink };
