import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3001/api",
});

// ── Send a symptom message to the AI agent ───────────────────
export async function chat(message, sessionHistory = []) {
  const { data } = await api.post("/chat", { message, sessionHistory });
  return data.data;
}

// ── Fetch full medicine details (FDA + Amazon) ────────────────
export async function getMedicineDetails(name) {
  const { data } = await api.get(`/medicines/${encodeURIComponent(name)}`);
  return data.data;
}

// ── Build a pre-filled Amazon cart URL ───────────────────────
export async function createCart(items) {
  const { data } = await api.post("/cart/create", { items });
  return data;
}

// ── Get a quick Amazon affiliate search link ──────────────────
export async function getAffiliateLink(query) {
  const { data } = await api.get("/cart/link", { params: { q: query } });
  return data.url;
}

export default api;
