import { doc, fonts, svg, landscape, villa, cypress, palm, bottle, jar, GRAIN } from "../kit.mjs";

/* ── Casa Lumen: boutique hotel / villa ─────────────────────── */
const med = (id, o = {}) => landscape({ w: 1600, h: 900, id, sky: o.sky || ["#f2c7a0", "#f7e7d3"], sun: { x: o.sx ?? 1240, y: o.sy ?? 250, r: 90, c: "#fff1d8" },
  layers: [{ y: 470, amp: 40, c: "#d9b294", seed: 2, o: .8 }], water: { y: 520, c: o.sea || ["#4d8fa3", "#2a5e72"] },
  extra: `<path d="M0 560 C 300 520 600 600 900 640 L 1600 700 L1600 900 L0 900Z" fill="${o.land || "#c9a27a"}"/><path d="M0 640 C 400 610 800 700 1600 760 L1600 900 L0 900Z" fill="#8f9a62"/>` + villa({ x: o.vx ?? 520, y: o.vy ?? 430, s: o.vs ?? 1.1 }) + cypress(440, 720, 1.6) + cypress(480, 730, 1.3) + cypress(1240, 760, 1.7) + palm(1360, 790, 1.2) });
const room = (id, sky, wall, bed) => svg(600, 420, `<rect width="600" height="420" fill="${wall}"/><rect x="330" y="60" width="200" height="220" rx="100" fill="${sky}"/><rect x="330" y="170" width="200" height="110" fill="#4d8fa3"/><rect x="420" y="60" width="6" height="220" fill="${wall}"/>
<rect x="40" y="250" width="320" height="90" rx="10" fill="${bed}"/><rect x="40" y="220" width="320" height="50" rx="10" fill="#fff"/><rect x="60" y="200" width="90" height="40" rx="12" fill="#f4ead9"/><rect x="170" y="200" width="90" height="40" rx="12" fill="#f4ead9"/><rect x="0" y="340" width="600" height="80" fill="#b98b62"/>
<path d="M500 340 q 10 -80 40 -100 q -5 60 -20 100z" fill="#6b8f4e"/><rect x="505" y="320" width="30" height="24" fill="#c0623d"/>`);
const ccss = `
body{font-family:"EB Garamond";background:#f7efe4;color:#3b2a20}
.wrap{max-width:1260px;margin:0 auto;padding:0 40px}
nav{position:absolute;inset:0 0 auto;z-index:4;color:#fff}nav .wrap{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:100px}
.l,.r{display:flex;gap:30px;font-family:"DM Sans";font-size:13px;letter-spacing:.18em;text-transform:uppercase}.r{justify-content:end;align-items:center}
.logo{font-family:Cinzel;font-size:28px;letter-spacing:.24em;text-align:center}.logo small{display:block;font-family:"DM Sans";font-size:10px;letter-spacing:.5em;margin-top:2px}
.btn{display:inline-block;background:#c0623d;color:#fff;padding:15px 28px;font-family:"DM Sans";font-size:13px;letter-spacing:.16em;text-transform:uppercase}.btn.o{background:transparent;border:1px solid currentColor}
.hero{position:relative;height:900px;overflow:hidden}.hero .art{position:absolute;inset:0}.hero .sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(40,25,18,.5),rgba(40,25,18,0) 35%,rgba(40,25,18,.15) 50%,rgba(40,25,18,.75))}
.hero .c{position:absolute;left:0;right:0;top:250px;text-align:center;color:#fff}
h1{font-family:"Cormorant Garamond";font-weight:400;font-size:120px;line-height:.9;font-style:italic}
.hero p{font-family:"DM Sans";font-size:14px;letter-spacing:.3em;text-transform:uppercase;margin-top:20px}
.bk{position:absolute;left:50%;bottom:40px;transform:translateX(-50%);display:grid;grid-template-columns:repeat(3,200px) auto;background:#f7efe4;color:#3b2a20}
.bk div{padding:18px 24px;border-right:1px solid #e2d3bf;font-size:20px}.bk small{display:block;font-family:"DM Sans";font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#9a8270}
.bk .btn{display:grid;place-items:center;padding:0 34px}
section{padding:120px 0}
.intro{text-align:center;max-width:820px;margin:0 auto}.k{font-family:"DM Sans";font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:#c0623d}
h2{font-family:"Cormorant Garamond";font-weight:400;font-size:70px;line-height:1;margin:18px 0 26px}
.intro p{font-size:23px;line-height:1.6;color:#5c4637}
.rooms{display:grid;grid-template-columns:repeat(3,1fr);gap:30px;margin-top:70px}.rm .im{height:330px;overflow:hidden}.rm h3{font-family:"Cormorant Garamond";font-size:34px;font-weight:500;margin-top:20px}.rm p{color:#7a6252;font-size:18px}.rm .pr{font-family:"DM Sans";font-size:13px;letter-spacing:.12em;text-transform:uppercase;margin-top:12px;color:#c0623d}
.exp{background:#3b2a20;color:#f7efe4}.exp .wrap{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center}.exp .im{height:560px}
.exp ul{list-style:none;margin-top:30px}.exp li{display:flex;justify-content:space-between;border-top:1px solid #5c4637;padding:18px 0;font-size:24px}.exp li span{font-family:"DM Sans";font-size:13px;color:#c9b29d;letter-spacing:.12em;text-transform:uppercase}
.loc{text-align:center}.map{height:380px;margin-top:50px;background:#efe2cf;position:relative;overflow:hidden}
footer{padding:60px 0;text-align:center;font-family:"DM Sans";font-size:13px;letter-spacing:.1em;color:#7a6252}
@media(max-width:700px){.wrap{padding:0 20px}nav .wrap{grid-template-columns:1fr auto}.l,.r a:not(.btn){display:none}.logo{text-align:left;font-size:20px}.hero{height:760px}.hero .c{top:140px;padding:0 20px}h1{font-size:64px}
.bk{grid-template-columns:1fr 1fr;left:16px;right:16px;transform:none}.bk .btn{grid-column:span 2;padding:16px}h2{font-size:46px}.rooms,.exp .wrap{grid-template-columns:1fr}.exp .im{height:320px}section{padding:70px 0}}
`;
const mapArt = svg(1600, 380, `<rect width="1600" height="380" fill="#9cc3cc"/><path d="M0 120 C 300 90 520 200 760 160 S 1200 60 1600 140 L1600 380 L0 380Z" fill="#efe2cf"/><path d="M200 380 C 260 300 380 280 520 300 S 800 380 900 380Z" fill="#e2cfb4"/>
<path d="M300 300 C 500 240 700 260 820 200 S 1100 170 1300 220" stroke="#c0623d" stroke-width="3" stroke-dasharray="10 10" fill="none"/><circle cx="820" cy="200" r="16" fill="#c0623d"/><circle cx="820" cy="200" r="34" fill="#c0623d" opacity=".2"/><text x="850" y="196" font-family="Cormorant Garamond" font-size="30" fill="#3b2a20">Casa Lumen</text><text x="300" y="330" font-family="DM Sans" font-size="16" fill="#7a6252" letter-spacing="3">AIRPORT · 40 MIN</text><text x="1130" y="260" font-family="DM Sans" font-size="16" fill="#7a6252" letter-spacing="3">OLD TOWN · 10 MIN</text>`);
const casa = doc({
  title: "Casa Lumen", head: fonts("cormorant-garamond", "eb-garamond", "cinzel", "dm-sans"), css: ccss, body: `
<nav><div class="wrap"><div class="l"><a>Rooms</a><a>Dining</a><a>Experiences</a></div><div class="logo">CASA LUMEN<small>COASTAL RETREAT</small></div><div class="r"><a>Offers</a><a class="btn">Book a stay</a></div></div></nav>
<header class="hero"><div class="art">${med("cl", { vx: 860, vy: 440, vs: .95, sx: 1420, sy: 180 })}</div><div class="sh"></div><div class="c"><h1>Slow days by the sea.</h1><p>Twelve rooms · A garden pool · Long lunches</p></div>
<div class="bk"><div><small>Check in</small>Fri 12 Sep</div><div><small>Check out</small>Mon 15 Sep</div><div><small>Guests</small>2 adults</div><a class="btn">Check rates</a></div></header>
<section><div class="wrap"><div class="intro"><div class="k">Welcome</div><h2>A small hotel in an old family villa.</h2><p>Whitewashed walls, terracotta floors and shutters that open onto the sea. Breakfast is served under the fig tree; dinner whenever you're ready.</p></div>
<div class="rooms"><div class="rm"><div class="im">${room("r1", "#f2c7a0", "#f1e4d2", "#d9b294")}</div><h3>Garden Room</h3><p>Ground floor, private terrace</p><div class="pr">From $180 / night</div></div>
<div class="rm"><div class="im">${room("r2", "#bcd8e4", "#efe7dc", "#c0623d")}</div><h3>Sea View Suite</h3><p>Balcony, deep bathtub</p><div class="pr">From $260 / night</div></div>
<div class="rm"><div class="im">${room("r3", "#f5d9a6", "#ead9c3", "#8f9a62")}</div><h3>Tower Room</h3><p>Top floor, 360° views</p><div class="pr">From $320 / night</div></div></div></div></section>
<section class="exp"><div class="wrap"><div class="im">${med("cl2", { sky: ["#3c3550", "#c98a6a"], sx: 300, sy: 330, sea: ["#5c6d86", "#2a3346"], land: "#8b6c55", vx: 900, vy: 460, vs: .9 })}</div><div><div class="k">Experiences</div><h2>Stay a little longer.</h2><ul><li>Boat trip to the caves<span>Half day</span></li><li>Market & cooking class<span>Saturday</span></li><li>Sunset wine tasting<span>Nightly</span></li><li>Coastal walk & picnic<span>On request</span></li></ul></div></div></section>
<section class="loc"><div class="wrap"><div class="k">Getting here</div><h2>Between the old town and the sea.</h2><div class="map">${mapArt}</div></div></section>
<footer>CASA LUMEN · A FICTIONAL HOTEL — WEBSITE DESIGN SAMPLE · RATES ARE ILLUSTRATIVE</footer>`,
});

/* ── Meridian: corporate / logistics ───────────────────────── */
const globe = svg(800, 800, `<defs><radialGradient id="gl" cx=".35" cy=".35"><stop offset="0" stop-color="#1f5c74"/><stop offset="1" stop-color="#071a2a"/></radialGradient></defs>
<circle cx="400" cy="400" r="320" fill="url(#gl)"/>${Array.from({ length: 9 }, (_, i) => `<ellipse cx="400" cy="400" rx="${320 * Math.abs(Math.cos(i * Math.PI / 9))}" ry="320" fill="none" stroke="#3ad6c4" stroke-opacity=".18"/>`).join("")}
${Array.from({ length: 7 }, (_, i) => { const y = 400 + (i - 3) * 90; const r = Math.sqrt(Math.max(0, 320 ** 2 - (y - 400) ** 2)); return `<ellipse cx="400" cy="${y}" rx="${r}" ry="${r * 0.14}" fill="none" stroke="#3ad6c4" stroke-opacity=".18"/>`; }).join("")}
${[[230, 300, 560, 250], [260, 460, 600, 420], [330, 560, 520, 330], [480, 200, 610, 520]].map(([a, b, c, d]) => `<path d="M${a} ${b} Q ${(a + c) / 2} ${Math.min(b, d) - 140} ${c} ${d}" stroke="#3ad6c4" stroke-width="2.5" fill="none"/><circle cx="${a}" cy="${b}" r="7" fill="#3ad6c4"/><circle cx="${c}" cy="${d}" r="7" fill="#fff"/>`).join("")}`);
const mcss = `
body{font-family:Sora;background:#06141f;color:#e7f1f3}
.wrap{max-width:1260px;margin:0 auto;padding:0 40px}
nav .wrap{display:flex;justify-content:space-between;align-items:center;height:90px}.logo{font-weight:700;font-size:22px;letter-spacing:.08em}.logo i{color:#3ad6c4;font-style:normal}
.links{display:flex;gap:32px;font-size:14px;color:#a7bdc4}
.btn{display:inline-flex;gap:8px;align-items:center;background:#3ad6c4;color:#06141f;border-radius:6px;padding:15px 24px;font-weight:600;font-size:15px}.btn.o{background:transparent;color:#e7f1f3;border:1px solid #2a4452}
.hero .wrap{display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:30px;padding-top:30px;padding-bottom:80px}
.k{font-size:13px;letter-spacing:.22em;text-transform:uppercase;color:#3ad6c4}
h1{font-size:76px;line-height:1.02;letter-spacing:-.04em;font-weight:600;margin:22px 0}
.hero p{font-size:19px;color:#a7bdc4;line-height:1.6;max-width:540px}
.row{display:flex;gap:12px;margin-top:34px}
.bar{border-top:1px solid #16303e;border-bottom:1px solid #16303e}.bar .wrap{display:grid;grid-template-columns:repeat(4,1fr)}.bar div{padding:34px 0;border-right:1px solid #16303e;padding-left:28px}.bar div:first-child{padding-left:0}.bar b{font-size:22px;display:block}.bar small{color:#7f98a1}
section{padding:110px 0}
h2{font-size:54px;letter-spacing:-.04em;line-height:1.05;font-weight:600;max-width:760px;margin-top:14px}
.svc{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#16303e;margin-top:56px;border:1px solid #16303e}.s{background:#06141f;padding:36px}.s i{font-style:normal;color:#3ad6c4;font-size:14px}.s h3{font-size:24px;margin:50px 0 10px;letter-spacing:-.02em}.s p{color:#90a8b0;line-height:1.6}
.ind{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:50px}.in{border:1px solid #16303e;border-radius:12px;padding:26px;height:200px;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(160deg,#0b2130,#06141f)}.in b{font-size:20px}.in span{color:#3ad6c4}
.track{background:#0b2130;border-radius:20px;padding:50px;display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center}
.tr{background:#06141f;border:1px solid #16303e;border-radius:14px;padding:24px}.tr input{all:unset}.tf{border:1px solid #2a4452;border-radius:8px;padding:14px;color:#7f98a1;margin-bottom:16px}
.tl{display:grid;gap:14px}.tl div{display:grid;grid-template-columns:16px 1fr auto;gap:14px;align-items:center;font-size:15px}.tl i{width:12px;height:12px;border-radius:50%;background:#3ad6c4}.tl .p i{background:#2a4452}.tl span{color:#7f98a1;font-size:13px}
footer{padding:50px 0;border-top:1px solid #16303e;color:#7f98a1;font-size:14px}footer .wrap{display:flex;justify-content:space-between}
@media(max-width:700px){.wrap{padding:0 20px}.links,nav .btn{display:none}.hero .wrap{grid-template-columns:1fr}h1{font-size:44px}.bar .wrap,.svc,.ind,.track{grid-template-columns:1fr 1fr}.svc,.track{grid-template-columns:1fr}h2{font-size:36px}.track{padding:24px}section{padding:70px 0}footer .wrap{flex-direction:column;gap:8px}}
`;
const meridian = doc({
  title: "Meridian Freight", head: fonts("sora"), css: mcss, body: `
<nav><div class="wrap"><div class="logo">MERIDIAN<i>/</i>FREIGHT</div><div class="links"><a>Services</a><a>Industries</a><a>Network</a><a>Insights</a><a>Careers</a></div><div style="display:flex;gap:10px"><a class="btn o">Track shipment</a><a class="btn">Get a quote</a></div></div></nav>
<header class="hero"><div class="wrap"><div><div class="k">Global logistics</div><h1>Freight that moves at the speed of your business.</h1><p>Ocean, air and road freight with one team, one platform and full visibility from factory floor to final mile.</p><div class="row"><a class="btn">Request a quote →</a><a class="btn o">Explore services</a></div></div><div>${globe}</div></div></header>
<div class="bar"><div class="wrap"><div><b>Ocean</b><small>FCL & LCL</small></div><div><b>Air</b><small>Express & charter</small></div><div><b>Road</b><small>FTL & LTL</small></div><div><b>Warehousing</b><small>Pick, pack, store</small></div></div></div>
<section><div class="wrap"><div class="k">Services</div><h2>End-to-end supply chain, managed for you.</h2><div class="svc">
<div class="s"><i>01</i><h3>Freight forwarding</h3><p>Door-to-door shipping across sea, air and land with a single point of contact.</p></div><div class="s"><i>02</i><h3>Customs brokerage</h3><p>Documentation and clearance handled before your goods arrive.</p></div><div class="s"><i>03</i><h3>Contract logistics</h3><p>Warehousing and fulfilment that scales with your peaks.</p></div></div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="k">Industries</div><h2>Specialists in the goods that matter.</h2><div class="ind"><div class="in"><span>→</span><b>Retail & e-commerce</b></div><div class="in"><span>→</span><b>Automotive</b></div><div class="in"><span>→</span><b>Healthcare</b></div><div class="in"><span>→</span><b>Food & beverage</b></div></div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="track"><div><div class="k">Visibility</div><h2>Know where every shipment is.</h2><p style="color:#a7bdc4;font-size:18px;line-height:1.6;margin-top:16px">Live milestones, documents and alerts in one customer portal.</p></div>
<div class="tr"><div class="tf">Tracking number: MRD-000000</div><div class="tl"><div><i></i>Picked up · Origin warehouse<span>Done</span></div><div><i></i>Departed port<span>Done</span></div><div><i></i>In transit · At sea<span>Now</span></div><div class="p"><i></i>Customs clearance<span>Next</span></div><div class="p"><i></i>Delivered<span>—</span></div></div></div></div></div></section>
<footer><div class="wrap"><span class="logo" style="font-size:16px">MERIDIAN<i>/</i>FREIGHT</span><span>A fictional company — corporate website design sample.</span></div></footer>`,
});

export default [{ id: "casa-lumen", html: casa }, { id: "meridian-freight", html: meridian }];
