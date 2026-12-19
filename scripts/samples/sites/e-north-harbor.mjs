import { doc, fonts, archForm, landscape, house, tree, cypress, svg, GRAIN } from "../kit.mjs";

/* ── North Studio: architecture portfolio ───────────────────── */
const proj = [
  ["Cliff House", "Residential · 2024", { seed: 3, sky: "#dfe3e6", base: "#cfc9bf" }],
  ["Atelier Nord", "Workspace · 2023", { seed: 8, sky: "#ece4d8", base: "#d6cdbf", light: "#f6f1e8" }],
  ["Linden Library", "Civic · 2022", { seed: 14, sky: "#d9dfd6", base: "#c8c3b8" }],
  ["Quarry Pavilion", "Cultural · 2021", { seed: 21, sky: "#e8e1dc", base: "#d2c5bb", dark: "#7c6f66" }],
];
const ncss = `
body{overflow-x:hidden;font-family:Syne;background:#f1eee8;color:#1b1a18}
.in{padding:0 56px}
nav{display:flex;justify-content:space-between;align-items:center;padding:30px 56px;font-size:15px;font-weight:500}
.logo{font-weight:800;font-size:20px;letter-spacing:.02em}
.links{display:flex;gap:40px}
.hero{padding:60px 56px 0}
h1{font-size:148px;font-weight:800;line-height:.82;letter-spacing:-.06em;text-transform:uppercase}
.hl{display:grid;grid-template-columns:1fr 360px;gap:40px;align-items:end;margin-top:30px}
.hl p{font-family:Manrope;font-size:18px;line-height:1.6;color:#4a4740}
.big{height:620px;margin:50px 56px 0;position:relative}.big .cap{position:absolute;left:24px;bottom:22px;background:#f1eee8;padding:10px 16px;font-size:14px}
.sec{padding:120px 56px}
.lbl{font-size:13px;letter-spacing:.2em;text-transform:uppercase;color:#7b776d}
h2{font-size:84px;font-weight:700;letter-spacing:-.05em;line-height:.9;margin-top:14px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:56px 34px;margin-top:70px}
.pj:nth-child(even){margin-top:120px}.pj .im{height:520px}.pj .row{display:flex;justify-content:space-between;margin-top:18px;font-size:20px;font-weight:600}.pj .row span{font-weight:400;color:#7b776d;font-family:Manrope;font-size:15px}
.about{background:#1b1a18;color:#f1eee8;display:grid;grid-template-columns:1fr 1fr;gap:80px}.about p{font-family:Manrope;font-size:20px;line-height:1.7;color:#c9c4b9}
.svc{display:grid;gap:0;margin-top:40px}.svc div{display:flex;justify-content:space-between;padding:24px 0;border-top:1px solid #3a3833;font-size:30px;font-weight:600}.svc span{font-size:15px;color:#8c877c;font-family:Manrope;font-weight:400}
.contact{text-align:center}.contact h2{font-size:150px}.contact a{display:inline-block;margin-top:30px;font-size:22px;border-bottom:2px solid #1b1a18;padding-bottom:4px}
footer{display:flex;justify-content:space-between;padding:30px 56px;border-top:1px solid #d8d3c9;font-family:Manrope;font-size:14px;color:#7b776d}
@media(max-width:700px){nav{padding:20px}.links{display:none}.hero{padding:30px 20px 0}h1{font-size:68px}.hl{grid-template-columns:1fr}.big{height:340px;margin:30px 20px 0}.sec{padding:70px 20px}h2{font-size:48px}.grid,.about{grid-template-columns:1fr}.pj:nth-child(even){margin-top:0}.pj .im{height:300px}.svc div{font-size:22px}.contact h2{font-size:60px}footer{flex-direction:column;gap:8px;padding:20px}}
`;
const north = doc({
  title: "North Studio", head: fonts("syne", "manrope"), css: ncss, body: `
<nav><div class="logo">NORTH STUDIO</div><div class="links"><a>Work</a><a>Studio</a><a>Process</a><a>Journal</a></div><a>Contact ↗</a></nav>
<header class="hero"><h1>Quiet<br>buildings.</h1><div class="hl"><div></div><p>An architecture and interiors practice designing calm homes, workplaces and public spaces shaped by light and material.</p></div></header>
<div class="big">${archForm({ w: 1400, h: 620, seed: 5, sky: "#d7dde0", base: "#cbc5bb" })}<span class="cap">Cliff House — Residential, 2024</span></div>
<section class="sec"><div class="lbl">Selected work</div><h2>Projects</h2><div class="grid">
${proj.map(([n, m, o]) => `<div class="pj"><div class="im">${archForm({ w: 700, h: 520, ...o })}</div><div class="row">${n}<span>${m}</span></div></div>`).join("")}</div></section>
<section class="sec about"><div><div class="lbl" style="color:#8c877c">The studio</div><h2>Material first. Light always.</h2></div><div><p>We start every project on site, studying how the sun moves across it. The result is architecture that feels inevitable — honest materials, generous daylight, nothing extra.</p>
<div class="svc"><div>Architecture<span>Concept to completion</span></div><div>Interiors<span>Furniture & finishes</span></div><div>Landscape<span>Gardens & courtyards</span></div></div></div></section>
<section class="sec contact"><div class="lbl">New project?</div><h2>Let's talk.</h2><a>studio@north.example</a></section>
<footer><span>North Studio — a fictional practice, website design sample</span><span>Instagram · LinkedIn</span></footer>`,
});

/* ── Harbor Estates: real estate ───────────────────────────── */
const scene = (o = {}) => landscape({ w: 1600, h: 900, id: o.id || "he", sky: o.sky || ["#f5c99a", "#fbe9d6"], sun: { x: o.sx ?? 1180, y: o.sy ?? 300, r: 80, c: "#fff3dc" },
  layers: [{ y: 560, amp: 50, c: o.h1 || "#d6b79b", seed: 6, o: .8 }, { y: 640, amp: 26, c: o.h2 || "#8ea27a", seed: 11 }],
  extra: house({ x: o.hx ?? 640, y: o.hy ?? 400, s: o.hs ?? 1.15, night: o.night, glass: "#ffd79a" }) + `<rect y="760" width="1600" height="140" fill="${o.g || "#6f8a5e"}"/>` + tree(560, 760, 1.6) + cypress(1500, 770, 1.4) + cypress(1540, 780, 1.1) + tree(260, 780, 1.2, "#5f7a4f") });
const listing = (o, price, title, place, specs) => `<article class="ls"><div class="im">${scene(o)}<span class="st">${o.tag || "For sale"}</span></div><div class="b"><div class="pr">${price}</div><h3>${title}</h3><p>${place}</p><div class="sp">${specs.map((s) => `<span>${s}</span>`).join("")}</div></div></article>`;
const hcss = `
body{font-family:Outfit;background:#f8f5ef;color:#132036}
.wrap{max-width:1280px;margin:0 auto;padding:0 40px}
nav{position:absolute;inset:0 0 auto;z-index:4}nav .wrap{display:flex;justify-content:space-between;align-items:center;height:96px;color:#fff}
.logo{font-family:"Cormorant Garamond";font-size:30px;font-weight:600;letter-spacing:.02em}.logo b{color:#d9b46a;font-weight:600}
.links{display:flex;gap:34px;font-size:15px}
.btn{display:inline-flex;gap:8px;align-items:center;background:#d9b46a;color:#132036;padding:15px 26px;border-radius:4px;font-weight:600;font-size:15px}.btn.o{background:transparent;border:1px solid currentColor}
.hero{height:860px;position:relative;overflow:hidden}.hero .art{position:absolute;inset:0}.hero .sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(19,32,54,.55),rgba(19,32,54,.05) 40%,rgba(19,32,54,.6))}
.hero .c{position:absolute;left:0;right:0;top:220px;text-align:center;color:#fff}
h1{font-family:"Cormorant Garamond";font-weight:500;font-size:104px;line-height:.95;letter-spacing:-.01em}
.hero p{font-size:19px;opacity:.9;margin-top:18px}
.search{position:absolute;left:50%;transform:translateX(-50%);bottom:60px;width:1000px;background:#fff;border-radius:8px;padding:10px;display:grid;grid-template-columns:auto 1.4fr 1fr 1fr auto;gap:0;box-shadow:0 30px 60px -25px rgba(0,0,0,.5)}
.tabs{display:flex;gap:4px;padding:4px}.tabs span{padding:14px 18px;border-radius:6px;font-weight:600;font-size:14px}.tabs .on{background:#132036;color:#fff}
.sf{padding:8px 20px;border-left:1px solid #ece6da}.sf small{display:block;color:#8892a3;font-size:12px}.sf b{font-weight:500;font-size:16px}
section{padding:110px 0}
.hd{display:flex;justify-content:space-between;align-items:end;margin-bottom:46px}
.lb{color:#b08a3e;font-size:13px;letter-spacing:.22em;text-transform:uppercase;font-weight:600}
h2{font-family:"Cormorant Garamond";font-weight:500;font-size:64px;line-height:1;margin-top:10px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}
.ls{background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 1px 0 #ece6da}.ls .im{height:250px;position:relative}.st{position:absolute;left:14px;top:14px;background:#132036;color:#fff;font-size:12px;padding:6px 10px;border-radius:4px;letter-spacing:.08em;text-transform:uppercase}
.ls .b{padding:22px}.pr{font-size:26px;font-weight:600}.ls h3{font-size:18px;font-weight:500;margin-top:6px}.ls p{color:#6c778a;font-size:14px;margin-top:2px}.sp{display:flex;gap:16px;border-top:1px solid #f0ebe1;margin-top:16px;padding-top:14px;font-size:14px;color:#3f4b5f}
.feature{background:#132036;color:#fff}.feature .wrap{display:grid;grid-template-columns:1.2fr 1fr;gap:70px;align-items:center}.feature .im{height:540px;border-radius:10px;overflow:hidden}
.feature p{color:#b8c1d0;font-size:18px;line-height:1.7;margin:22px 0 30px}
.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:34px}.facts div{border:1px solid #2b3a56;border-radius:8px;padding:18px}.facts b{font-size:28px;display:block;font-family:"Cormorant Garamond"}.facts small{color:#93a0b6}
.val .wrap{background:#efe6d3;border-radius:14px;padding:70px;display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
.vf{background:#fff;border-radius:10px;padding:26px;display:grid;gap:12px}.vf div{border:1px solid #ece6da;border-radius:6px;padding:14px 16px;color:#6c778a}
footer{padding:50px 0;color:#6c778a;font-size:14px}footer .wrap{display:flex;justify-content:space-between}
@media(max-width:700px){.wrap{padding:0 20px}.links,nav .btn{display:none}.hero{height:760px}.hero .c{top:150px;padding:0 20px}h1{font-size:56px}.search{width:auto;left:16px;right:16px;transform:none;grid-template-columns:1fr;bottom:24px}.sf{border-left:0;border-top:1px solid #ece6da}
.hd{flex-direction:column;align-items:start;gap:16px}h2{font-size:44px}.grid,.feature .wrap,.val .wrap,.facts{grid-template-columns:1fr}.feature .im{height:300px}.val .wrap{padding:30px}section{padding:70px 0}footer .wrap{flex-direction:column;gap:8px}}
`;
const harbor = doc({
  title: "Harbor Estates", head: fonts("cormorant-garamond", "outfit"), css: hcss, body: `
<nav><div class="wrap"><div class="logo">Harbor <b>Estates</b></div><div class="links"><a>Buy</a><a>Sell</a><a>Rent</a><a>New homes</a><a>About</a></div><a class="btn">Book a valuation</a></div></nav>
<header class="hero"><div class="art">${scene({ id: "h0", sx: 260, sy: 230, hx: 760, hy: 470, hs: 1 })}</div><div class="sh"></div><div class="c"><h1>Find the home<br>that fits your life.</h1><p>Coastal and countryside homes, with local agents who know every street.</p></div>
<div class="search"><div class="tabs"><span class="on">Buy</span><span>Rent</span></div><div class="sf"><small>Location</small><b>Harbourside, Old Town…</b></div><div class="sf"><small>Price</small><b>Up to $900k</b></div><div class="sf"><small>Bedrooms</small><b>3+</b></div><a class="btn" style="border-radius:6px">Search</a></div></header>
<section><div class="wrap"><div class="hd"><div><div class="lb">New this week</div><h2>Featured homes</h2></div><a class="btn o">View all listings →</a></div><div class="grid">
${listing({ id: "l1" }, "$845,000", "Modern 4-bed with pool", "Harbourside", ["4 bed", "3 bath", "2,480 sq ft"])}
${listing({ id: "l2", sky: ["#bcd6e6", "#eef3f2"], sx: 400, h1: "#a9bcc4", h2: "#7d9a72", tag: "New" }, "$620,000", "Light-filled family home", "Old Town", ["3 bed", "2 bath", "1,920 sq ft"])}
${listing({ id: "l3", sky: ["#2a3550", "#6a6286"], sx: 300, sy: 200, night: true, h1: "#3d4663", h2: "#2e3c45", g: "#26322f", tag: "Under offer" }, "$1,150,000", "Architect-designed retreat", "Cliff Road", ["5 bed", "4 bath", "3,200 sq ft"])}</div></div></section>
<section class="feature"><div class="wrap"><div class="im">${scene({ id: "f1", sky: ["#2a3550", "#a2738a"], sx: 360, sy: 260, night: true, h1: "#4a4a6a", h2: "#2e3c45", g: "#26322f" })}</div>
<div><div class="lb">Property of the month</div><h2>The Glasshouse, Cliff Road</h2><p>A single-storey home wrapped in glass, set into the hillside with uninterrupted sea views and a heated pool.</p>
<div class="facts"><div><b>5</b><small>Bedrooms</small></div><div><b>4</b><small>Bathrooms</small></div><div><b>0.6</b><small>Acres</small></div></div><a class="btn">Arrange a viewing →</a></div></div></section>
<section class="val"><div class="wrap"><div><div class="lb">Selling?</div><h2>What's your home worth?</h2><p style="color:#5b6475;font-size:18px;line-height:1.7;margin-top:18px">Get a free, no-obligation valuation from a local agent within 48 hours.</p></div>
<div class="vf"><div>Property address</div><div>Number of bedrooms</div><div>Your email</div><a class="btn" style="justify-content:center">Request valuation</a></div></div></section>
<footer><div class="wrap"><span class="logo" style="font-size:22px;color:#132036">Harbor <b>Estates</b></span><span>A fictional estate agency — website design sample. Listings and prices are illustrative.</span></div></footer>`,
});

export default [{ id: "north-studio", html: north }, { id: "harbor-estates", html: harbor }];
