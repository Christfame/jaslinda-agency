import fs from "node:fs"; import path from "node:path";
import { ROOT } from "../kit.mjs"; import { portSite } from "../livekit.mjs";
const want = ["north-studio", "brightpath-academy", "greenroots", "meridian-freight", "trailhead", "elena-marsh", "ledgerly"];
for (const f of fs.readdirSync(path.join(ROOT, "sites")).filter((x) => x.endsWith(".mjs"))) {
  for (const s of (await import(path.join(ROOT, "sites", f))).default) if (want.includes(s.id)) { portSite(s.id, s.html); console.log("ported", s.id); }
}
