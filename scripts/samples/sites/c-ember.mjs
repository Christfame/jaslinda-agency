import { doc, fonts, svg, plate, GRAIN } from "../kit.mjs";

const table = (w, h, plates, wood = "#3a2a20") => svg(w, h, `
<defs><pattern id="wd${w}" width="${w}" height="60" patternUnits="userSpaceOnUse"><rect width="${w}" height="60" fill="${wood}"/><path d="M0 30 C ${w / 4} 22 ${w / 2} 38 ${w} 28" stroke="#000" stroke-opacity=".18" stroke-width="2" fill="none"/><path d="M0 52 C ${w / 3} 46 ${w / 2} 60 ${w} 50" stroke="#fff" stroke-opacity=".04" stroke-width="3" fill="none"/></pattern></defs>
<rect width="${w}" height="${h}" fill="url(#wd${w})"/>${plates}`);

const hero = table(1600, 900, [
  plate({ cx: 1090, cy: 430, r: 250, food: ["#b9442e", "#e39a3b", "#7a9a4a", "#f1e3c8"], seed: 4 }),
  plate({ cx: 1500, cy: 300, r: 130, base: "#2b2522", food: ["#d4a373", "#6b8f4e", "#f4efe6"], seed: 9 }),
  plate({ cx: 1420, cy: 760, r: 130, food: ["#8c2f39", "#e9c46a", "#6b8f4e"], seed: 12 }),
  `<g opacity=".9"><rect x="760" y="120" width="12" height="260" rx="6" fill="#c9b9a1" transform="rotate(-18 766 250)"/><rect x="790" y="120" width="12" height="260" rx="6" fill="#c9b9a1" transform="rotate(-18 796 250)"/></g>`,
  `<circle cx="800" cy="760" r="60" fill="#f4efe6" opacity=".12"/><circle cx="800" cy="760" r="44" fill="#6e1d27" opacity=".9"/>`,
].join(""));

const dish = (seed, food, base) => table(500, 380, plate({ cx: 250, cy: 190, r: 140, food, base, seed }), "#2f231c");
const css = `
body{background:#15110e;color:#efe5d4;font-family:"DM Sans"}
.serif{font-family:"Cormorant Garamond"}
nav{position:absolute;inset:0 0 auto;z-index:4;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:30px 56px;font-size:14px;letter-spacing:.16em;text-transform:uppercase}
nav .l{display:flex;gap:34px}nav .r{display:flex;gap:34px;justify-content:end;align-items:center}
.logo{font-family:"Cormorant Garamond";font-size:34px;letter-spacing:.04em;text-transform:none;font-weight:600}
.logo em{color:#e07a3f;font-style:italic}
.btn{border:1px solid #e07a3f;color:#efe5d4;padding:14px 26px;border-radius:999px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;display:inline-block}
.btn.f{background:#e07a3f;color:#15110e;font-weight:700}
.hero{position:relative;height:900px;overflow:hidden}.hero .art{position:absolute;inset:0}
.hero .shade{position:absolute;inset:0;background:linear-gradient(90deg,#15110e 0%,rgba(21,17,14,.85) 35%,rgba(21,17,14,0) 70%)}
.hero .copy{position:absolute;left:56px;bottom:120px;max-width:700px}
.kick{font-size:13px;letter-spacing:.3em;text-transform:uppercase;color:#e07a3f}
h1{font-family:"Cormorant Garamond";font-weight:500;font-size:130px;line-height:.86;margin:22px 0 28px;letter-spacing:-.02em}
h1 i{color:#e07a3f}
.lede{font-size:18px;line-height:1.7;color:#c7b9a3;max-width:470px}
.row{display:flex;gap:14px;margin-top:34px}
.grain{position:absolute;inset:0;background:${GRAIN};opacity:.3;mix-blend-mode:overlay}
section{padding:120px 56px}
h2{font-family:"Cormorant Garamond";font-weight:500;font-size:84px;line-height:.95;letter-spacing:-.01em}
.intro{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:end}
.intro p{font-size:20px;line-height:1.75;color:#c7b9a3}
.dishes{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:70px}
.dish .img{border-radius:6px;overflow:hidden;height:380px}
.dish h3{font-family:"Cormorant Garamond";font-size:34px;font-weight:500;margin-top:20px}.dish p{color:#a99a85;margin-top:4px}
.menu{background:#efe5d4;color:#1d1713}
.menu .grid{display:grid;grid-template-columns:1fr 1fr;gap:20px 90px;margin-top:60px}
.mh{font-size:13px;letter-spacing:.3em;text-transform:uppercase;color:#b4572a;margin:40px 0 6px;grid-column:span 2}
.item{display:flex;align-items:baseline;gap:12px;padding:16px 0;border-bottom:1px solid #d6c8b2}
.item b{font-family:"Cormorant Garamond";font-size:28px;font-weight:600}
.item span{flex:1;border-bottom:1px dotted #b9a98f;transform:translateY(-6px)}
.item em{font-style:normal;font-size:18px}
.item small{display:block;width:100%}
.desc{color:#6a5d4e;font-size:15px;margin-top:-8px;padding-bottom:6px}
.res{display:grid;grid-template-columns:1.1fr .9fr;gap:70px;align-items:center}
.form{background:#201a16;border:1px solid #3b3029;border-radius:10px;padding:40px;display:grid;gap:14px}
.f{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.in{border:1px solid #3b3029;border-radius:6px;padding:16px 18px}.in small{display:block;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#8c7d68;margin-bottom:6px}.in b{font-weight:500;font-size:17px}
.slots{display:flex;gap:10px;flex-wrap:wrap}.slots span{border:1px solid #3b3029;border-radius:999px;padding:10px 16px;font-size:14px}.slots .on{background:#e07a3f;color:#15110e;border-color:#e07a3f;font-weight:700}
.hours{display:grid;gap:10px;margin-top:30px;font-size:17px;color:#c7b9a3}.hours div{display:flex;justify-content:space-between;border-bottom:1px solid #2e2520;padding-bottom:10px;max-width:420px}
footer{padding:60px 56px;border-top:1px solid #2e2520;display:flex;justify-content:space-between;color:#8c7d68;font-size:14px}
@media(max-width:700px){nav{grid-template-columns:auto auto;padding:20px}nav .l,nav .r a:not(.btn){display:none}nav .logo{grid-column:1;text-align:left}
.hero{height:760px}.hero .shade{background:linear-gradient(0deg,#15110e 30%,rgba(21,17,14,.3))}.hero .copy{left:20px;right:20px;bottom:50px}h1{font-size:76px}
section{padding:70px 20px}h2{font-size:54px}.intro,.dishes,.menu .grid,.res,.f{grid-template-columns:1fr}.mh{grid-column:auto}footer{flex-direction:column;gap:10px;padding:40px 20px}}
`;
const item = (n, p, d) => `<div><div class="item"><b>${n}</b><span></span><em>${p}</em></div><div class="desc">${d}</div></div>`;
const html = doc({
  title: "Ember & Oak", head: fonts("cormorant-garamond", "dm-sans"), css, body: `
<nav><div class="l"><a>Menu</a><a>Wine</a><a>Private dining</a></div><div class="logo">Ember <em>&amp;</em> Oak</div><div class="r"><a>Gift cards</a><a class="btn f">Reserve</a></div></nav>
<header class="hero"><div class="art">${hero}</div><div class="shade"></div><div class="grain"></div><div class="copy"><div class="kick">Wood-fired kitchen · Open Wed – Sun</div><h1>Cooked over <i>fire.</i> Shared at the table.</h1>
<p class="lede">Seasonal plates from a live-fire hearth, natural wines and a dining room built for long evenings.</p><div class="row"><a class="btn f">Book a table</a><a class="btn">View the menu</a></div></div></header>
<section><div class="intro"><h2>A menu that changes with the season.</h2><p>We cook with what local growers bring to the back door each week — charred, smoked and slow-roasted over oak embers. The menu is short, and that's the point.</p></div>
<div class="dishes"><div class="dish"><div class="img">${dish(4, ["#b9442e", "#e39a3b", "#7a9a4a"])}</div><h3>Ember-roast carrots</h3><p>Whipped feta, dukkah, honey</p></div>
<div class="dish"><div class="img">${dish(9, ["#d4a373", "#6b8f4e", "#f4efe6"], "#2b2522")}</div><h3>Hearth flatbread</h3><p>Wild garlic, smoked butter</p></div>
<div class="dish"><div class="img">${dish(15, ["#8c2f39", "#e9c46a", "#6b8f4e"])}</div><h3>Oak-fired lamb</h3><p>Salsa verde, charred greens</p></div></div></section>
<section class="menu"><h2>Tonight's menu</h2><div class="grid">
<div class="mh">Small plates</div>${item("Hearth flatbread", "9", "Wild garlic, smoked butter, sea salt")}${item("Charred leeks", "11", "Romesco, toasted hazelnut")}${item("Smoked mackerel", "13", "Pickled cucumber, horseradish cream")}${item("Ember-roast carrots", "12", "Whipped feta, dukkah, honey")}
<div class="mh">From the fire</div>${item("Oak-fired lamb", "28", "Salsa verde, charred greens")}${item("Whole roast bream", "26", "Fennel, lemon, brown butter")}${item("Hispi cabbage", "19", "Miso butter, crispy shallots")}${item("Dry-aged sirloin", "34", "Beef-fat potatoes, peppercorn")}
<div class="mh">To finish</div>${item("Burnt honey tart", "9", "Crème fraîche")}${item("Smoked chocolate pot", "9", "Sea salt, olive oil")}</div>
<p style="margin-top:40px;color:#6a5d4e;font-size:14px">Sample menu for a fictional restaurant. Prices are illustrative.</p></section>
<section><div class="res"><div><div class="kick">Reservations</div><h2 style="margin-top:20px">Join us for dinner.</h2><div class="hours"><div><span>Wednesday – Thursday</span><span>17:30 – 22:00</span></div><div><span>Friday – Saturday</span><span>17:00 – 23:00</span></div><div><span>Sunday lunch</span><span>12:00 – 16:00</span></div></div></div>
<div class="form"><div class="f"><div class="in"><small>Date</small><b>Friday 18 Oct</b></div><div class="in"><small>Guests</small><b>4 people</b></div></div><small style="letter-spacing:.2em;text-transform:uppercase;color:#8c7d68;font-size:11px">Available times</small>
<div class="slots"><span>18:00</span><span>18:30</span><span class="on">19:15</span><span>19:45</span><span>21:00</span></div><a class="btn f" style="text-align:center;margin-top:10px">Confirm reservation</a></div></div></section>
<footer><span class="logo" style="font-size:24px;color:#efe5d4">Ember <em>&amp;</em> Oak</span><span>A fictional restaurant — website design sample</span><span>Instagram · Newsletter · Careers</span></footer>`,
});
export default [{ id: "ember-oak", html }];
