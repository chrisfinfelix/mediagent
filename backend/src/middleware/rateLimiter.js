const rateLimit = require("express-rate-limit");

// ── Limit each IP to 30 chat requests per 10 minutes ─────────
const rateLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 30,
  message: { error: "Too many requests. Please wait a moment and try again." },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = { rateLimiter };
