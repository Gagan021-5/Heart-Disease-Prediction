import axios from "axios";

// Vite exposes env vars via import.meta.env (use VITE_ prefix). Fallback to localhost.
const DEFAULT_BASE = (typeof import.meta !== "undefined" && import.meta.env && (import.meta.env.VITE_API_URL || import.meta.env.REACT_APP_API_URL)) || "http://localhost:5000/api";

const client = axios.create({
  baseURL: DEFAULT_BASE,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

export async function predict(payload) {
  const resp = await client.post("/predict", payload);
  return resp.data;
}

export default { predict };
