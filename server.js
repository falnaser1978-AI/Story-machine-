// Story Machine local server.
// Serves public/index.html and turns story requests into OpenRouter calls,
// so the API key stays on this computer and never reaches the browser.
// Run: npm start   (needs Node 20.12+; reads OPENROUTER_API_KEY from .env)
// On Vercel the same story logic runs as the functions in api/ instead.

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

try { process.loadEnvFile(path.join(__dirname, ".env")); } catch { /* no .env yet */ }

const { story, key, model, errorMessage } = require("./lib/story");

const PORT = Number(process.env.PORT) || 8787;
const HOST = "127.0.0.1"; // only this computer can reach it
const page = path.join(__dirname, "public", "index.html");

function send(res, code, obj) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(obj));
}

function readBody(req, limit = 40000) {
  return new Promise((ok, fail) => {
    let s = "";
    req.on("data", (c) => { s += c; if (s.length > limit) { fail(new Error("too big")); req.destroy(); } });
    req.on("end", () => ok(s));
    req.on("error", fail);
  });
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
      return fs.createReadStream(page).pipe(res);
    }
    if (req.method === "GET" && url.pathname === "/api/health") {
      return send(res, 200, { ai: Boolean(key()), model: model() });
    }
    if (req.method === "POST" && url.pathname === "/api/story") {
      if (!key()) return send(res, 503, { error: "No OpenRouter key yet. Add OPENROUTER_API_KEY to .env and restart." });
      let body;
      try { body = JSON.parse(await readBody(req)); } catch { return send(res, 400, { error: "Bad request." }); }
      return send(res, 200, await story(body || {}, { referer: `http://localhost:${PORT}` }));
    }
    send(res, 404, { error: "Not found" });
  } catch (e) {
    console.error("[story]", e.message);
    send(res, e.status || 500, { error: errorMessage(e) });
  }
}).listen(PORT, HOST, () => {
  console.log(`Story Machine: http://localhost:${PORT}`);
  console.log(key() ? `AI stories on (model ${model()})` : "No OPENROUTER_API_KEY in .env: built-in story only");
});
