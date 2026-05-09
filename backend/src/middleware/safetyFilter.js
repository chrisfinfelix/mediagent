// ─────────────────────────────────────────────────────────────
// Safety Filter — blocks requests for dangerous drug content
// ─────────────────────────────────────────────────────────────

const BLOCKED_TERMS = [
  "opioid",
  "fentanyl",
  "oxycodone",
  "morphine",
  "heroin",
  "methamphetamine",
  "cocaine",
  "ketamine",
  "rohypnol",
  "prescription only",
  "buy without prescription",
];

function safetyFilter(req, res, next) {
  const body = JSON.stringify(req.body || {}).toLowerCase();
  const query = JSON.stringify(req.query || {}).toLowerCase();
  const input = body + query;

  const blocked = BLOCKED_TERMS.find((term) => input.includes(term));

  if (blocked) {
    return res.status(403).json({
      error: "This request contains content that MediAgent cannot assist with.",
      message:
        "Please consult a licensed healthcare professional for prescription drug queries.",
    });
  }

  next();
}

module.exports = { safetyFilter };
