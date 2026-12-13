// Vercel function: GET /api/health tells the page whether AI stories are switched on.
const { key, model } = require("../lib/story");

module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ ai: Boolean(key()), model: model() });
};
