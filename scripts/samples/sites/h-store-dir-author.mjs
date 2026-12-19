import { doc, fonts, svg, bottle, jar, landscape, tree, GRAIN } from "../kit.mjs";
const COV = process.env.COVERS || "/home/user/jaslinda-agency/public/samples/covers";

/* ── Maré Skin: online store ─────────────────────────────── */
const prodArt = (bg, inner) => svg(600, 680, `<rect width="600" height="680" fill="${bg}"/><circle cx="300" cy="320" r="210" fill="#fff" opacity=".35"/>${inner}`);
const products = [
  ["Glow Serum", "Vitamin C + niacinamide · 30ml", "$38", prodArt("#f3d9c4", bottle({ x: 300, y: 330, s: 1, id: "p1" })), "Bestseller"],
  ["Barrier Cream", "Ceramides + squalane · 50ml", "$32", prodArt("#dfe6d6", jar({ x: 300, y: 380, s: 1.1, lid: "#7d9471" })), ""],
  ["Night Oil", "Bakuchiol + rosehip · 30ml", "$44", prodArt("#e6dcef", bottle({ x: 300, y: 330, s: 1, id: "p3", glass: "#8a6bb0", text: "NIGHT", sub: "OIL" })), "New"],
  ["Daily SPF 50", "Invisible mineral finish · 50ml", "$29", prodArt("#f7e7b9", bottle({ x: 300, y: 330, s: 1, id: "p4", glass: "#e8b84a", text: "SPF", sub: "50" })), ""],
];
const heroArt = svg(900, 760, `<rect width="900" height="760" fill="#e9c9b1"/><circle cx="560" cy="330" r="290" fill="#f3dccb"/><rect x="120" y="560" width="700" height="200" fill="#d9b49a"/><rect x="120" y="560" width="700" height="8" fill="#fff" opacity=".4"/>`
  + bottle({ x: 420, y: 330, s: 1.25, id: "hb" }) + jar({ x: 650, y: 470, s: .95, lid: "#7d9471" }) + bottle({ x: 250, y: 400, s: .75, id: "hb2", glass: "#8a6bb0", text: "NIGHT", sub: "OIL" }) + `<path d="M760 180 q 40 60 0 120 q -40 -60 0 -120z" fill="#7d9471"/><path d="M790 230 q 50 30 40 90 q -50 -30 -40 -90z" fill="#9db38f"/>`);
const scss = `
body{font-family:"DM Sans";background:#fbf6f1;color:#2a2522}
.ann{background:#2a2522;color:#f3e6da;text-align:center;font-size:13px;padding:10px;letter-spacing:.06em}
nav{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:22px 48px;border-bottom:1px solid #eee2d6}
.l{display:flex;gap:28px;font-size:15px}.r{display:flex;gap:22px;justify-content:end;font-size:15px}
.logo{font-family:Fraunces;font-size:32px;font-weight:600;letter-spacing:.02em}
.hero{display:grid;grid-template-columns:1fr 1fr;min-height:760px}.hero .t{padding:120px 70px;display:flex;flex-direction:column;justify-content:center}
.k{font-size:13px;letter-spacing:.22em;text-transform:uppercase;color:#b5643b}
h1{font-family:Fraunces;font-size:92px;line-height:.95;letter-spacing:-.03em;font-weight:500;margin:20px 0 22px}h1 i{font-weight:300}
.t p{font-size:19px;line-height:1.6;color:#6c5f57;max-width:460px}
.btn{display:inline-flex;align-items:center;gap:8px;background:#2a2522;color:#fff;border-radius:999px;padding:16px 28px;font-weight:600;font-size:15px}.btn.o{background:transparent;color:#2a2522;border:1.5px solid #2a2522}
.usp{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid #eee2d6}.usp div{padding:26px 48px;border-right:1px solid #eee2d6;font-size:15px;font-weight:500}
section{padding:100px 48px}
.hd{display:flex;justify-content:space-between;align-items:end;margin-bottom:40px}h2{font-family:Fraunces;font-size:58px;letter-spacing:-.03em;font-weight:500;line-height:1}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
.p .im{height:400px;border-radius:14px;overflow:hidden;position:relative}.p .tg{position:absolute;left:12px;top:12px;background:#fff;border-radius:999px;padding:5px 12px;font-size:12px;font-weight:600}.p .add{position:absolute;left:12px;right:12px;bottom:12px;background:#2a2522;color:#fff;text-align:center;padding:13px;border-radius:999px;font-size:14px;font-weight:600}
.p .row{display:flex;justify-content:space-between;margin-top:16px}.p h3{font-family:Fraunces;font-size:22px;font-weight:500}.p small{color:#8b7d73;font-size:14px}.p b{font-size:18px}
.quiz{margin:0 48px;background:#2a2522;color:#f3e6da;border-radius:24px;padding:70px;display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}.quiz h2{color:#fff}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}.opts span{border:1px solid #4a403a;border-radius:14px;padding:22px;font-size:17px}.opts .on{background:#f3e6da;color:#2a2522}
.ing{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:40px}.ig{border-top:1px solid #d9c9bb;padding-top:20px}.ig h4{font-family:Fraunces;font-size:26px;font-weight:500}.ig p{color:#6c5f57;line-height:1.6;margin-top:8px}
footer{padding:50px 48px;border-top:1px solid #eee2d6;display:flex;justify-content:space-between;color:#8b7d73;font-size:14px}
@media(max-width:700px){nav{grid-template-columns:auto 1fr;padding:16px 20px}.l{display:none}.r{gap:14px}.r span:not(.cart){display:none}.hero{grid-template-columns:1fr}.hero .t{padding:40px 20px;order:2}.hero .art{height:420px}h1{font-size:52px}
.usp{grid-template-columns:1fr 1fr}.usp div{padding:16px 20px}section{padding:60px 20px}h2{font-size:38px}.hd{flex-direction:column;align-items:start;gap:12px}.grid{grid-template-columns:1fr 1fr}.p .im{height:240px}.quiz{margin:0 12px;padding:30px;grid-template-columns:1fr}.ing{grid-template-columns:1fr}footer{flex-direction:column;gap:8px;padding:30px 20px}}
`;
const mare = doc({
  title: "Maré Skin", head: fonts("fraunces", "dm-sans"), css: scss, body: `
<div class="ann">Free shipping over $50 · 30-day returns</div>
<nav><div class="l"><a>Shop all</a><a>Serums</a><a>Moisturisers</a><a>Sets</a><a>Journal</a></div><div class="logo">Maré</div><div class="r"><span>Search</span><span>Account</span><span class="cart">Bag (2)</span></div></nav>
<header class="hero"><div class="t"><div class="k">New · The Glow Edit</div><h1>Skin care, <i>simplified.</i></h1><p>Four hard-working essentials with clinically studied ingredients and nothing you don't need.</p><div style="display:flex;gap:12px;margin-top:32px"><a class="btn">Shop the edit →</a><a class="btn o">Take the skin quiz</a></div></div><div class="art">${heroArt}</div></header>
<div class="usp"><div>✦ Fragrance-free</div><div>✦ Dermatologist tested</div><div>✦ Recyclable glass</div><div>✦ Refills available</div></div>
<section><div class="hd"><h2>The essentials</h2><a class="btn o">Shop all →</a></div><div class="grid">
${products.map(([n, d, p, a, t]) => `<div class="p"><div class="im">${a}${t ? `<span class="tg">${t}</span>` : ""}<span class="add">Add to bag</span></div><div class="row"><div><h3>${n}</h3><small>${d}</small></div><b>${p}</b></div></div>`).join("")}</div></section>
<div class="quiz"><div><div class="k" style="color:#e0a07a">Skin quiz · Step 1 of 4</div><h2 style="margin-top:16px">Find your routine in 60 seconds.</h2><p style="color:#c9bcb1;font-size:18px;margin-top:16px;line-height:1.6">Answer four quick questions and we'll suggest a simple routine for your skin.</p></div>
<div><div style="font-size:20px;margin-bottom:16px">How does your skin feel by midday?</div><div class="opts"><span>Tight or flaky</span><span class="on">Shiny in places</span><span>Oily all over</span><span>Comfortable</span></div></div></div>
<section><h2>What's inside</h2><div class="ing"><div class="ig"><h4>Vitamin C</h4><p>A stable form that brightens and evens tone without stinging.</p></div><div class="ig"><h4>Ceramides</h4><p>Help restore the skin barrier and lock in moisture.</p></div><div class="ig"><h4>Bakuchiol</h4><p>A gentle plant-based alternative to retinol for overnight renewal.</p></div></div></section>
<footer><span class="logo" style="font-size:22px">Maré</span><span>A fictional skincare brand — online store design sample. Prices are illustrative.</span></footer>`,
});

/* ── Trailhead: directory ───────────────────────────────── */
const mapA = svg(700, 900, `<rect width="700" height="900" fill="#e8efe3"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${-50 + i * 30} 900 C ${100 + i * 40} ${600 - i * 20} ${300 + i * 20} ${500 + i * 10} ${750} ${200 + i * 40}" stroke="#c9d8c0" stroke-width="2" fill="none"/>`).join("")}
<path d="M0 300 C 200 280 260 420 420 400 S 640 320 700 340" stroke="#9cc3d6" stroke-width="18" fill="none"/><path d="M60 900 L 200 600 L 380 520 L 520 260 L 640 0" stroke="#fff" stroke-width="10" fill="none"/>
${[[180, 620, 1], [360, 520, 2], [510, 300, 3], [260, 760, 4], [560, 640, 5], [120, 420, 6]].map(([x, y, n]) => `<g transform="translate(${x} ${y})"><path d="M0 0 C -22 -22 -22 -50 0 -50 C 22 -50 22 -22 0 0Z" fill="${n === 2 ? "#e4572e" : "#2f5d50"}"/><circle cy="-32" r="8" fill="#fff"/></g>`).join("")}
<g transform="translate(360 520)"><rect x="20" y="-110" width="230" height="78" rx="12" fill="#fff"/><text x="36" y="-80" font-family="Manrope" font-size="16" font-weight="800" fill="#1d2b24">Ridge Loop Trail</text><text x="36" y="-56" font-family="Manrope" font-size="13" fill="#5f6f66">8.4 km · Moderate · Dogs OK</text></g>`);
const trailImg = (seed, sky) => landscape({ w: 500, h: 300, id: "t" + seed, sky, layers: [{ y: 150, amp: 50, c: "#8ea6a0", seed }, { y: 200, amp: 40, c: "#5d7d6c", seed: seed + 3 }, { y: 250, amp: 20, c: "#3f5d4c", seed: seed + 6 }], extra: tree(120, 290, .7, "#2f4a3b") + tree(400, 300, .9, "#2f4a3b") });
const dcss = `
body{font-family:Manrope;background:#fff;color:#1d2b24}
nav{display:flex;justify-content:space-between;align-items:center;padding:18px 32px;border-bottom:1px solid #e7ece8}
.logo{font-weight:800;font-size:22px;letter-spacing:-.02em}.logo i{font-style:normal;color:#e4572e}
.sr{display:flex;border:1px solid #d7dfd9;border-radius:999px;overflow:hidden;width:560px}.sr span{padding:12px 20px;font-size:14px;color:#5f6f66;border-right:1px solid #e7ece8;flex:1}.sr b{background:#e4572e;color:#fff;padding:12px 22px;font-size:14px}
.btn{display:inline-flex;background:#1d2b24;color:#fff;border-radius:999px;padding:12px 20px;font-weight:700;font-size:14px}
.fl{display:flex;gap:10px;padding:16px 32px;border-bottom:1px solid #e7ece8}.fl span{border:1px solid #d7dfd9;border-radius:999px;padding:8px 14px;font-size:13px;font-weight:600}.fl .on{background:#1d2b24;color:#fff;border-color:#1d2b24}
.main{display:grid;grid-template-columns:1fr 520px}
.list{padding:26px 32px}.list h1{font-size:30px;letter-spacing:-.03em}.list .c{color:#5f6f66;font-size:14px;margin:4px 0 20px}
.g{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.it .im{height:200px;border-radius:14px;overflow:hidden;position:relative}.it .sv{position:absolute;right:10px;top:10px;width:34px;height:34px;border-radius:50%;background:#fff;display:grid;place-items:center}
.it h3{font-size:17px;margin-top:12px}.it p{font-size:13px;color:#5f6f66;margin-top:2px}.tags{display:flex;gap:6px;margin-top:8px}.tags span{background:#eef3ef;border-radius:6px;padding:3px 8px;font-size:12px;font-weight:600}.tags .m{background:#fff1ea;color:#b8431f}
.map{position:sticky;top:0;height:1180px}
.cta{margin:30px 32px;background:#1d2b24;color:#fff;border-radius:20px;padding:40px;display:flex;justify-content:space-between;align-items:center}.cta h2{font-size:30px;letter-spacing:-.03em}
footer{padding:30px 32px;color:#5f6f66;font-size:13px;border-top:1px solid #e7ece8}
@media(max-width:700px){nav{padding:14px 16px}.sr{display:none}.fl{overflow:hidden;padding:12px 16px}.main{grid-template-columns:1fr}.map{display:none}.list{padding:20px 16px}.g{grid-template-columns:1fr}.cta{margin:16px;flex-direction:column;align-items:start;gap:14px}}
`;
const trails = [["Ridge Loop Trail", "8.4 km · 3 hrs", ["Moderate", "Dogs OK", "Views"], 3, ["#cfe0e6", "#f2efe6"]], ["Fern Gully Walk", "3.2 km · 1 hr", ["Easy", "Family", "Shade"], 9, ["#dde6d0", "#f5f1e6"]], ["Summit Path", "12 km · 5 hrs", ["Hard", "Views"], 14, ["#f2d4b0", "#f6ece0"]], ["Lakeshore Circuit", "6 km · 2 hrs", ["Easy", "Accessible", "Lake"], 20, ["#c9dcea", "#eef2f2"]], ["Old Quarry Track", "5.5 km · 2 hrs", ["Moderate", "History"], 26, ["#e3dccf", "#f4f1ea"]], ["Pine Ridge Trail", "9 km · 3.5 hrs", ["Moderate", "Dogs OK"], 31, ["#d4e2d6", "#f2f3ec"]]];
const trail = doc({
  title: "Trailhead", head: fonts("manrope"), css: dcss, body: `
<nav><div class="logo">trail<i>head</i></div><div class="sr"><span>📍 Near Pine Valley</span><span>Any difficulty</span><b>Search</b></div><div style="display:flex;gap:10px;align-items:center;font-size:14px;font-weight:600"><span>List a trail</span><a class="btn">Sign in</a></div></nav>
<div class="fl"><span class="on">All trails</span><span>Easy</span><span>Moderate</span><span>Hard</span><span>Dog friendly</span><span>Family</span><span>Accessible</span><span>Waterfalls</span><span>Under 5 km</span></div>
<div class="main"><div class="list"><h1>Trails near Pine Valley</h1><div class="c">Showing 6 of 48 trails · Sorted by distance</div><div class="g">
${trails.map(([n, d, t, s, sky]) => `<div class="it"><div class="im">${trailImg(s, sky)}<span class="sv">♡</span></div><h3>${n}</h3><p>${d}</p><div class="tags">${t.map((x, i) => `<span${i === 0 ? ' class="m"' : ""}>${x}</span>`).join("")}</div></div>`).join("")}</div></div><div class="map">${mapA}</div></div>
<div class="cta"><div><h2>Know a great trail?</h2><p style="color:#bccbc2;margin-top:6px">Add it to the directory — free for local guides and parks.</p></div><a class="btn" style="background:#e4572e">Submit a listing →</a></div>
<footer>Trailhead — a fictional directory website, design sample. Listings are illustrative.</footer>`,
});

/* ── Elena Marsh: author website ─────────────────────────── */
const acss = `
body{font-family:"Libre Baskerville";background:#f4ece0;color:#3b2a20}
nav{display:flex;justify-content:space-between;align-items:center;padding:30px 60px;font-family:"DM Sans";font-size:14px;letter-spacing:.12em;text-transform:uppercase}
.logo{font-family:"Cormorant Garamond";font-size:30px;letter-spacing:.06em;text-transform:none}
.links{display:flex;gap:30px}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;padding:60px 60px 110px}
.k{font-family:"DM Sans";font-size:13px;letter-spacing:.25em;text-transform:uppercase;color:#b5643b}
h1{font-family:"Cormorant Garamond";font-weight:500;font-size:110px;line-height:.9;margin:20px 0}
.hero p{font-size:19px;line-height:1.8;color:#5c4637;max-width:500px}
.btn{display:inline-block;background:#3b2a20;color:#f4ece0;padding:16px 28px;font-family:"DM Sans";font-size:13px;letter-spacing:.16em;text-transform:uppercase;margin-right:10px}.btn.o{background:transparent;color:#3b2a20;border:1px solid #3b2a20}
.bk{display:flex;justify-content:center;perspective:1600px}.bk img{width:400px;box-shadow:30px 40px 60px -20px rgba(59,42,32,.55);transform:rotateY(-14deg);border-radius:2px 6px 6px 2px}
.praise{background:#3b2a20;color:#f4ece0;padding:90px 60px;text-align:center}.praise q{font-family:"Cormorant Garamond";font-size:46px;font-style:italic;line-height:1.25;display:block;max-width:980px;margin:0 auto}.praise small{display:block;margin-top:24px;font-family:"DM Sans";letter-spacing:.2em;font-size:12px;color:#c9b29d}
section{padding:110px 60px}
h2{font-family:"Cormorant Garamond";font-weight:500;font-size:64px;line-height:1}
.books{display:grid;grid-template-columns:repeat(3,1fr);gap:50px;margin-top:50px}.books img{width:100%;box-shadow:0 30px 40px -24px rgba(59,42,32,.6)}.books h3{font-family:"Cormorant Garamond";font-size:30px;font-weight:500;margin-top:20px}.books p{font-family:"DM Sans";font-size:14px;color:#7a6252;margin-top:4px}
.about{display:grid;grid-template-columns:420px 1fr;gap:70px;align-items:center}.ph{height:500px;background:#d9c3a5;position:relative;overflow:hidden}
.about p{font-size:18px;line-height:1.9;color:#5c4637;margin-top:20px}
.news{background:#e8dccb;text-align:center}.nf{display:flex;justify-content:center;margin-top:30px}.nf span{background:#fff;padding:18px 24px;width:380px;text-align:left;font-family:"DM Sans";color:#9a8270}.nf b{background:#b5643b;color:#fff;padding:18px 26px;font-family:"DM Sans";font-size:13px;letter-spacing:.16em}
footer{padding:40px 60px;font-family:"DM Sans";font-size:13px;color:#7a6252;display:flex;justify-content:space-between}
@media(max-width:700px){nav{padding:20px}.links{display:none}.hero{grid-template-columns:1fr;padding:20px 20px 60px}h1{font-size:60px}.bk img{width:240px}.praise{padding:60px 20px}.praise q{font-size:30px}section{padding:60px 20px}h2{font-size:44px}.books,.about{grid-template-columns:1fr}.ph{height:320px}.nf{flex-direction:column;align-items:center}.nf span{width:100%}footer{flex-direction:column;gap:8px;padding:30px 20px}}
`;
const portrait = svg(420, 500, `<rect width="420" height="500" fill="#d9c3a5"/><circle cx="210" cy="200" r="78" fill="#e2b48f"/><path d="M128 210 q -10 -120 82 -120 q 92 0 82 120 q 10 80 -10 150 l -40 -60 q 30 -40 20 -100 q -52 30 -104 0 q -10 60 20 100 l -40 60 q -20 -70 -10 -150z" fill="#5a3826"/><path d="M80 500 q 0 -150 130 -150 q 130 0 130 150z" fill="#b5643b"/>`);
const author = doc({
  title: "Elena Marsh", head: fonts("cormorant-garamond", "libre-baskerville", "dm-sans"), css: acss, body: `
<nav><div class="logo">Elena Marsh</div><div class="links"><a>Books</a><a>About</a><a>Events</a><a>Newsletter</a><a>Contact</a></div></nav>
<header class="hero"><div><div class="k">The new novel</div><h1>The Salt Road</h1><p>Two sisters, one ferry crossing and a letter that was never meant to be found. A story about the roads that lead us home.</p><div style="margin-top:34px"><a class="btn">Buy the book</a><a class="btn o">Read an extract</a></div></div><div class="bk"><img src="file://${COV}/the-salt-road.jpg"></div></header>
<div class="praise"><q>The ferry left at dawn, and for the first time in eleven years, Nell was not on it.</q><small>FROM THE OPENING CHAPTER</small></div>
<section><h2>Books</h2><div class="books"><div><img src="file://${COV}/the-salt-road.jpg"><h3>The Salt Road</h3><p>Novel · Hardback, e-book, audio</p></div><div><img src="file://${COV}/wildflower-summer.jpg"><h3>Wildflower Summer</h3><p>Novel · Paperback, e-book</p></div><div><img src="file://${COV}/the-starkeepers-daughter.jpg"><h3>The Starkeeper's Daughter</h3><p>Novella · E-book</p></div></div></section>
<section class="about" style="padding-top:0"><div class="ph">${portrait}</div><div><div class="k">About</div><h2>Hello, I'm Elena.</h2><p>I write stories about family, distance and the places that shape us. When I'm not writing, I'm walking the coast path with a notebook and a flask of tea.</p><a class="btn o" style="margin-top:26px">Read more</a></div></section>
<section class="news"><h2>Letters from the coast</h2><p style="font-size:18px;color:#5c4637;margin-top:14px">A monthly note with new chapters, events and what I'm reading.</p><div class="nf"><span>Your email address</span><b>SUBSCRIBE</b></div></section>
<footer><span>Elena Marsh is a fictional author — website design sample.</span><span>Instagram · Goodreads</span></footer>`,
});

export default [{ id: "mare-skin", html: mare }, { id: "trailhead", html: trail }, { id: "elena-marsh", html: author }];
