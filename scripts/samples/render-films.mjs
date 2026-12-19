// Renders time-driven HTML animations to MP4: each page exposes seek(t); every frame is
// screenshotted and piped to ffmpeg. Also writes a poster JPG.
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { ROOT } from "./kit.mjs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const OUT = process.env.OUT || "/home/user/jaslinda-agency/public/samples/films";
const FPS = Number(process.env.FPS || 30);
const only = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.join(ROOT, "tmp"), { recursive: true });

const { FILMS } = await import(path.join(ROOT, process.env.FILMS_MODULE || "films.mjs"));
const b = await chromium.launch();
for (const f of FILMS) {
  if (only.length && !only.includes(f.id)) continue;
  const file = path.join(ROOT, "tmp", "film-" + f.id + ".html");
  fs.writeFileSync(file, f.html);
  const pg = await b.newPage({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: 1 });
  await pg.goto("file://" + file); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(200);
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "slow", "-crf", String(f.crf || 24), "-movflags", "+faststart", "-an", `${OUT}/${f.id}.mp4`], { stdio: ["pipe", "inherit", "inherit"] });
  const n = Math.round(f.dur * FPS);
  for (let i = 0; i < n; i++) {
    await pg.evaluate((t) => window.seek(t), i / FPS);
    const buf = await pg.screenshot({ type: "jpeg", quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  }
  ff.stdin.end(); await new Promise((r) => ff.on("close", r));
  await pg.evaluate((t) => window.seek(t), f.poster ?? f.dur * 0.4);
  await pg.screenshot({ path: `${OUT}/${f.id}.jpg`, type: "jpeg", quality: 82 });
  await pg.close();
  console.log("film", f.id, n, "frames");
}
await b.close();
