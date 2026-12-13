// Vercel function: POST /api/story makes up the next scene through OpenRouter.
// The key comes from the OPENROUTER_API_KEY environment variable set in Vercel.
const { story, key, errorMessage, allow } = require("../lib/story");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  if (!key()) return res.status(503).json({ error: "AI stories aren't switched on yet." });

  const visitor = String(req.headers["x-forwarded-for"] || req.headers["x-real-ip"] || "unknown").split(",")[0].trim();
  if (!allow(visitor)) return res.status(429).json({ error: "That's a lot of stories! Take a break and try again later." });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
  if (!body || typeof body !== "object" || JSON.stringify(body).length > 40000) return res.status(400).json({ error: "Bad request." });

  try {
    const host = req.headers["x-forwarded-host"] || req.headers.host || "vercel.app";
    res.status(200).json(await story(body, { referer: `https://${host}` }));
  } catch (e) {
    console.error("[story]", e.message);
    res.status(e.status || 500).json({ error: errorMessage(e) });
  }
};
