import fs from "node:fs"; import { createRequire } from "node:module";
const require = createRequire(import.meta.url); const { chromium } = require("playwright");
const { FILMS } = await import("./intro.mjs"); const which = process.argv[2] || "welcome"; const times = process.argv.slice(3).map(Number);
const f = FILMS.find((x) => x.id === which); fs.writeFileSync("tmp/prev.html", f.html);
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: f.w, height: f.h } });
pg.on("pageerror", (e) => console.log("ERR", e.message)); pg.on("console", (m) => m.type() === "error" && console.log("console", m.text()));
await pg.goto("file://" + process.cwd() + "/tmp/prev.html"); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(500);
for (const t of times) { await pg.evaluate((t) => window.seek(t), t); await pg.screenshot({ path: `tmp/shots/f-${which}-${t}.jpg`, quality: 70, type: "jpeg" }); }
await b.close(); console.log("dur", f.dur);
