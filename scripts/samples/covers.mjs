// Book cover designs (fictional titles and authors), rendered at 1000×1500.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { ROOT, doc, fonts, landscape, svg, rng, GRAIN, tree } from "./kit.mjs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const OUT = process.env.OUT || "/home/user/jaslinda-agency/public/samples/covers";

const W = 1000, H = 1500;
const base = `html,body{width:${W}px;height:${H}px;overflow:hidden}.c{position:relative;width:${W}px;height:${H}px;overflow:hidden}.abs{position:absolute;inset:0}.grain{position:absolute;inset:0;background:${GRAIN};opacity:.45;mix-blend-mode:overlay;pointer-events:none}`;
const stars = (n, seed, w = W, h = H, col = "#fff") => { const R = rng(seed); return Array.from({ length: n }, () => `<circle cx="${R() * w}" cy="${R() * h * .7}" r="${R() * 2.2 + .4}" fill="${col}" opacity="${R() * .8 + .2}"/>`).join(""); };

const covers = [
  { id: "the-salt-road", f: ["cormorant-garamond", "dm-sans"], body: `
<div class="abs">${landscape({ w: W, h: H, id: "sr", sky: ["#e9c9a6", "#f4e6d2"], sun: { x: 690, y: 520, r: 120, c: "#d0643f", o: .9 },
    layers: [{ y: 860, amp: 70, c: "#c7a483", seed: 3 }, { y: 960, amp: 50, c: "#9a7a5e", seed: 8 }, { y: 1080, amp: 30, c: "#5e4a3c", seed: 12 }],
    extra: `<path d="M500 1500 C 520 1300 470 1180 520 1060 C 545 1000 560 990 575 975" stroke="#f1dfc6" stroke-width="44" fill="none" stroke-linecap="round" opacity=".9"/><path d="M500 1500 C 520 1300 470 1180 520 1060 C 545 1000 560 990 575 975" stroke="#5e4a3c" stroke-width="3" stroke-dasharray="18 22" fill="none"/>` })}</div><div class="grain"></div>
<div class="abs" style="padding:110px 90px;text-align:center;color:#3b2a20"><div style="font-family:'DM Sans';letter-spacing:.5em;font-size:22px">A NOVEL</div><div style="font-family:'Cormorant Garamond';font-size:178px;line-height:.85;margin-top:40px;font-weight:500">The<br><i>Salt</i> Road</div></div>
<div class="abs" style="top:auto;bottom:90px;text-align:center;font-family:'DM Sans';letter-spacing:.42em;font-size:28px;color:#f4e6d2">ELENA MARSH</div>` },

  { id: "cold-harbour", f: ["anton", "dm-sans"], body: `
<div class="abs" style="background:#0c1116"></div><div class="abs">${svg(W, H, `<defs><radialGradient id="fg" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="#3a4a58" stop-opacity=".9"/><stop offset="1" stop-color="#0c1116" stop-opacity="0"/></radialGradient><linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e23b2e" stop-opacity=".7"/><stop offset="1" stop-color="#e23b2e" stop-opacity="0"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#fg)"/><rect y="980" width="${W}" height="520" fill="#091016"/>
<path d="M120 980 L 880 980 L 880 990 L120 990Z" fill="#1c2a35"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${140 + i * 90}" y="985" width="8" height="${120 + (i % 3) * 30}" fill="#14202a"/>`).join("")}
<rect x="610" y="690" width="10" height="290" fill="#1c2a35"/><circle cx="615" cy="690" r="16" fill="#ff6a4d"/><circle cx="615" cy="690" r="110" fill="#e23b2e" opacity=".18"/><rect x="560" y="990" width="110" height="480" fill="url(#rf)"/>
<path d="M330 980 l 0 -80 q 0 -22 18 -22 q 18 0 18 22 l 0 80 z M341 860 a 12 12 0 1 1 1 0z" fill="#05090c"/>`)}</div><div class="grain"></div>
<div class="abs" style="padding:100px 80px;color:#eef2f4"><div style="font-family:'DM Sans';font-size:24px;letter-spacing:.24em;color:#ff6a4d">SHE SAW THE LIGHT. NOW IT SEES HER.</div>
<div style="font-family:Anton;font-size:250px;line-height:.86;margin-top:50px;letter-spacing:.01em">COLD<br>HARBOUR</div></div>
<div class="abs" style="top:auto;bottom:90px;left:80px;font-family:Anton;font-size:70px;letter-spacing:.08em;color:#eef2f4">J. R. CALLOWAY</div>` },

  { id: "the-quiet-ledger", f: ["space-grotesk", "fraunces"], body: `
<div class="abs" style="background:#efe9df"></div><div class="abs">${svg(W, H, Array.from({ length: 10 }, (_, i) => `<rect x="90" y="${380 + i * 52}" width="${820 - (i * 37) % 300}" height="26" fill="${i === 7 ? "#2f6b4f" : "#1d1b18"}" opacity="${i === 7 ? 1 : .08 + (i % 4) * .03}"/>`).join("") + `<circle cx="${90 + 820 - (7 * 37) % 300}" cy="${380 + 7 * 52 + 13}" r="30" fill="#2f6b4f"/>`)}</div>
<div class="abs" style="padding:100px 90px;color:#1d1b18"><div style="font-family:'Space Grotesk';font-size:26px;letter-spacing:.12em;text-transform:uppercase">How small businesses<br>stay calm with money</div>
<div style="font-family:Fraunces;font-size:150px;line-height:.92;letter-spacing:-.04em;font-weight:600;position:absolute;left:90px;bottom:240px">The Quiet<br><i style="font-weight:400">Ledger</i></div>
<div style="position:absolute;left:90px;bottom:110px;font-family:'Space Grotesk';font-size:34px;font-weight:500">Daniel Okafor-Reyes</div></div>` },

  { id: "wildflower-summer", f: ["playfair-display", "caveat"], body: `
<div class="abs" style="background:linear-gradient(180deg,#ffd8cf,#fff2e2)"></div><div class="abs">${svg(W, H, (() => { const R = rng(7); let g = ""; for (let i = 0; i < 46; i++) { const x = R() * W, y = 1000 + R() * 520, s = 18 + R() * 30, c = ["#e86a7d", "#f4a259", "#8d6cc9", "#f7d046", "#ffffff"][i % 5]; g += `<path d="M${x} ${H} Q ${x + (R() - .5) * 60} ${y + 120} ${x} ${y}" stroke="#4f8a5b" stroke-width="5" fill="none"/>` + Array.from({ length: 6 }, (_, k) => `<ellipse cx="${x + Math.cos(k * 1.047) * s * .6}" cy="${y + Math.sin(k * 1.047) * s * .6}" rx="${s * .5}" ry="${s * .3}" transform="rotate(${k * 60} ${x + Math.cos(k * 1.047) * s * .6} ${y + Math.sin(k * 1.047) * s * .6})" fill="${c}"/>`).join("") + `<circle cx="${x}" cy="${y}" r="${s * .28}" fill="#f2b33d"/>`; } return `<circle cx="760" cy="420" r="150" fill="#ffb4a2" opacity=".7"/>` + g; })())}</div>
<div class="abs" style="text-align:center;padding-top:200px;color:#5a2a3a"><div style="font-family:Caveat;font-size:64px;color:#e86a7d">a love story</div><div style="font-family:'Playfair Display';font-style:italic;font-size:160px;line-height:.92;margin-top:10px">Wildflower<br>Summer</div>
<div style="font-family:'Playfair Display';letter-spacing:.3em;font-size:30px;margin-top:60px">ROSIE BELL</div></div>` },

  { id: "the-starkeepers-daughter", f: ["cinzel", "cormorant-garamond"], body: `
<div class="abs" style="background:radial-gradient(ellipse at 50% 30%,#2d3f7a,#0b1030 70%)"></div><div class="abs">${svg(W, H, stars(220, 4) + `<circle cx="500" cy="760" r="170" fill="#f3e7c4"/><circle cx="500" cy="760" r="250" fill="#f3e7c4" opacity=".08"/>
<path d="M0 1200 Q 250 1050 500 1120 T 1000 1080 L1000 1500 L0 1500Z" fill="#141c45"/><path d="M0 1320 Q 300 1220 600 1280 T 1000 1250 L1000 1500 L0 1500Z" fill="#0a0f2a"/>
<path d="M455 1150 L 470 760 L 530 760 L 545 1150Z" fill="#0a0f2a"/><path d="M445 770 L 500 660 L 555 770Z" fill="#0a0f2a"/><rect x="490" y="820" width="20" height="34" rx="10" fill="#f3c15a"/><circle cx="500" cy="720" r="6" fill="#f3c15a"/>
<path d="M500 660 L 500 600" stroke="#f3e7c4" stroke-width="2"/><g fill="#f3e7c4" opacity=".9">${[[300, 260], [700, 220], [820, 600], [180, 640]].map(([x, y]) => `<path d="M${x} ${y - 14} L ${x + 4} ${y - 4} L ${x + 14} ${y} L ${x + 4} ${y + 4} L ${x} ${y + 14} L ${x - 4} ${y + 4} L ${x - 14} ${y} L ${x - 4} ${y - 4}Z"/>`).join("")}</g>`)}</div><div class="grain"></div>
<div class="abs" style="text-align:center;padding-top:110px;color:#f3e7c4"><div style="font-family:Cinzel;font-size:30px;letter-spacing:.4em">THE</div><div style="font-family:Cinzel;font-size:118px;line-height:.95;font-weight:700;letter-spacing:.02em">STARKEEPER'S</div><div style="font-family:'Cormorant Garamond';font-style:italic;font-size:110px;line-height:1">Daughter</div></div>
<div class="abs" style="top:auto;bottom:90px;text-align:center;font-family:Cinzel;font-size:40px;letter-spacing:.3em;color:#f3e7c4">M. A. THORNE</div>` },

  { id: "pip-and-the-paper-boat", f: ["lexend", "caveat"], body: `
<div class="abs" style="background:#8fd3e8"></div><div class="abs">${svg(W, H, `<circle cx="820" cy="230" r="90" fill="#ffd84d"/>${[[150, 300], [560, 200], [380, 420]].map(([x, y]) => `<g fill="#fff"><ellipse cx="${x}" cy="${y}" rx="90" ry="40"/><ellipse cx="${x + 50}" cy="${y - 20}" rx="60" ry="40"/><ellipse cx="${x - 50}" cy="${y - 10}" rx="50" ry="30"/></g>`).join("")}
<path d="M0 980 Q 125 940 250 980 T 500 980 T 750 980 T 1000 980 L1000 1500 L0 1500Z" fill="#3c8fd6"/><path d="M0 1080 Q 125 1040 250 1080 T 500 1080 T 750 1080 T 1000 1080 L1000 1500 L0 1500Z" fill="#2e74c0"/>
<g transform="translate(500 960)"><path d="M-190 0 L 190 0 L 130 80 L -130 80Z" fill="#fff"/><path d="M-130 0 L 0 -170 L 130 0Z" fill="#f4f4f4"/><path d="M0 -170 L 0 0 L 130 0Z" fill="#e6e6e6"/><path d="M-190 0 L 190 0" stroke="#d8d8d8" stroke-width="4"/>
<circle cx="-20" cy="-40" r="34" fill="#f2b38a"/><path d="M-54 -50 q 34 -44 68 0z" fill="#ff6b4a"/><circle cx="-30" cy="-42" r="4" fill="#222"/><circle cx="-8" cy="-42" r="4" fill="#222"/><path d="M-28 -28 q 9 8 18 0" stroke="#222" stroke-width="3" fill="none"/></g>
<g fill="#ff6b4a"><path d="M150 1250 q 30 -40 60 0 q -30 40 -60 0z"/><path d="M210 1250 l 24 -18 v36z"/></g><g fill="#ffd84d"><path d="M760 1330 q 30 -40 60 0 q -30 40 -60 0z"/><path d="M820 1330 l 24 -18 v36z"/></g>`)}</div>
<div class="abs" style="text-align:center;padding-top:500px;color:#163a63"><div style="font-family:Lexend;font-weight:800;font-size:120px;line-height:.95;letter-spacing:-.03em">Pip and the<br>Paper Boat</div></div>
<div class="abs" style="top:auto;bottom:90px;text-align:center;font-family:Caveat;font-size:58px;color:#fff">written & illustrated by Sam Lowry</div>` },

  { id: "slow-kitchen", f: ["fraunces", "dm-sans"], body: `
<div class="abs" style="background:#e9dcc6"></div><div class="abs">${svg(W, H, (() => { const R = rng(11); let g = `<circle cx="500" cy="900" r="330" fill="#000" opacity=".12"/><circle cx="490" cy="880" r="330" fill="#f7f2e9"/><circle cx="490" cy="880" r="250" fill="#c9633a"/>`; for (let i = 0; i < 22; i++) { const a = R() * 6.28, d = R() * 200; g += `<ellipse cx="${490 + Math.cos(a) * d}" cy="${880 + Math.sin(a) * d}" rx="${20 + R() * 30}" ry="${12 + R() * 14}" transform="rotate(${R() * 180} ${490 + Math.cos(a) * d} ${880 + Math.sin(a) * d})" fill="${["#e9a23b", "#6b8f4e", "#f4efe6", "#8c2f39"][i % 4]}"/>`; } return g + `<rect x="840" y="560" width="22" height="560" rx="11" fill="#7a5a3c" transform="rotate(14 850 840)"/>`; })())}</div>
<div class="abs" style="padding:100px 90px;color:#2c2420"><div style="font-family:Fraunces;font-size:190px;line-height:.85;letter-spacing:-.04em;font-weight:700">Slow<br><i style="font-weight:300">Kitchen</i></div><div style="font-family:'DM Sans';font-size:30px;margin-top:24px">90 unhurried recipes for every season</div></div>
<div class="abs" style="top:auto;bottom:90px;left:90px;font-family:'DM Sans';font-weight:700;letter-spacing:.24em;font-size:30px;color:#2c2420">AMARA OSEI</div>` },

  { id: "small-steps-big-year", f: ["unbounded", "dm-sans"], body: `
<div class="abs" style="background:#ff5a36"></div><div class="abs">${svg(W, H, [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${90 + i * 140}" y="${1350 - (i + 1) * 120}" width="140" height="${(i + 1) * 120}" fill="${["#ffd23f", "#1b1b3a", "#f4f1ea", "#ffd23f", "#1b1b3a", "#f4f1ea"][i]}"/>`).join("") + `<circle cx="${90 + 5 * 140 + 70}" cy="560" r="40" fill="#1b1b3a"/>`)}</div>
<div class="abs" style="padding:100px 90px;color:#1b1b3a"><div style="font-family:Unbounded;font-weight:800;font-size:116px;line-height:.92;letter-spacing:-.04em">Small<br>steps,<br>big year.</div><div style="font-family:'DM Sans';font-size:32px;margin-top:30px;max-width:520px;color:#fff">A 52-week guide to habits that actually stick</div></div>
<div class="abs" style="top:auto;bottom:70px;left:90px;font-family:Unbounded;font-weight:600;font-size:34px;color:#fff">PRIYA NAIR</div>` },
];

export const COVERS = covers.map((c) => c.id);
if (process.argv[1] && process.argv[1].endsWith("covers.mjs")) {
  fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(path.join(ROOT, "tmp"), { recursive: true });
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: W, height: H } });
  for (const c of covers) {
    const file = path.join(ROOT, "tmp", "cover-" + c.id + ".html");
    fs.writeFileSync(file, doc({ head: fonts(...c.f), css: base, body: `<div class="c">${c.body}</div>` }));
    await pg.goto("file://" + file); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(200);
    await pg.screenshot({ path: `${OUT}/${c.id}.jpg`, type: "jpeg", quality: 86 }); console.log("cover", c.id);
  }
  await b.close();
}
