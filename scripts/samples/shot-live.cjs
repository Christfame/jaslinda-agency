const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = require("path").join(__dirname, "../../public/samples/live");
const types = { ".html": "text/html", ".jpg": "image/jpeg", ".mp4": "video/mp4", ".woff2": "font/woff2", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png" };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }).listen(3401);
(async () => {
  const ids = process.argv.slice(2); const b = await chromium.launch(); const out = "tmp/shots";
  for (const id of ids) {
    for (const [name, vp] of [["d", { width: 1440, height: 900 }], ["m", { width: 390, height: 844 }]]) {
      const p = await b.newPage({ viewport: vp }); const errs = [];
      p.on("pageerror", (e) => errs.push(e.message)); p.on("response", (r) => r.status() >= 400 && errs.push(r.status() + " " + r.url()));
      await p.goto(`http://localhost:3401/${id}/`, { waitUntil: "networkidle" });
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); document.querySelectorAll(".rv").forEach((x) => x.classList.add("in")); });
      await p.waitForTimeout(900);
      const w = await p.evaluate(() => document.documentElement.scrollWidth);
      await p.screenshot({ path: `${out}/${id}-${name}.jpg`, fullPage: true, quality: 60 });
      console.log(id, name, "scrollWidth", w, errs.length ? errs : "ok");
      await p.close();
    }
  }
  await b.close(); srv.close();
})();
