// Renders the concept websites to JPGs: full page (1440 wide), desktop hero and mobile.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { ROOT } from "./kit.mjs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const OUT = process.env.OUT || "/home/user/jaslinda-agency/public/samples/sites";
const only = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.join(ROOT, "tmp"), { recursive: true });

const files = fs.readdirSync(path.join(ROOT, "sites")).filter((f) => f.endsWith(".mjs"));
const b = await chromium.launch();
for (const f of files) {
  const mod = await import(path.join(ROOT, "sites", f));
  for (const site of mod.default) {
    if (only.length && !only.includes(site.id)) continue;
    const file = path.join(ROOT, "tmp", site.id + ".html");
    fs.writeFileSync(file, site.html);
    for (const [vw, vh, dsf, suffix] of [[1440, 900, 1, "desktop"], [390, 664, 3, "mobile"]]) {
      const pg = await b.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: dsf });
      await pg.goto("file://" + file, { waitUntil: "load" });
      await pg.evaluate(() => document.fonts.ready);
      await pg.waitForTimeout(300);
      await pg.screenshot({ path: `${OUT}/${site.id}-${suffix}.jpg`, type: "jpeg", quality: 84 });
      if (suffix === "desktop") await pg.screenshot({ path: `${OUT}/${site.id}-full.jpg`, type: "jpeg", quality: 80, fullPage: true });
      await pg.close();
    }
    console.log("rendered", site.id);
  }
}
await b.close();
