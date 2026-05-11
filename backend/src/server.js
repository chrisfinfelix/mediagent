require("dotenv").config();
const express = require("express");
const cors = require("cors");

const chatRoutes = require("./routes/chat");
const medicineRoutes = require("./routes/medicines");
const cartRoutes = require("./routes/cart");
const { safetyFilter } = require("./middleware/safetyFilter");
const { rateLimiter } = require("./middleware/rateLimiter");

const app = express();

// ── Middleware ──────────────────────────────────────────────
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:3000",
    "https://mediagent-one.vercel.app"
  ]
}));
app.use(express.json());
app.use(rateLimiter);
app.use(safetyFilter);

// ── Routes ──────────────────────────────────────────────────
app.use("/api/chat", chatRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/cart", cartRoutes);

// ── Health check ────────────────────────────────────────────
app.get("/health", (req, res) => res.json({ status: "ok" }));

// ── Start ───────────────────────────────────────────────────
const PORT = process.env.PORT || 3001;
app.listen(PORT, () =>
  console.log(`MediAgent backend running on port ${PORT}`),
);
