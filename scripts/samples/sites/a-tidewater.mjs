import { doc, fonts, coast, landscape, kayak, GRAIN } from "../kit.mjs";

const css = `
body{font-family:"DM Sans";color:#12303b;background:#f7f2e9}
.serif{font-family:Fraunces;font-optical-sizing:auto}
.wrap{max-width:1240px;margin:0 auto;padding:0 40px}
nav{position:absolute;inset:0 0 auto;z-index:5;display:flex;align-items:center;justify-content:space-between;padding:26px 48px;color:#0f2c36}
.logo{font-family:Fraunces;font-weight:700;font-size:26px;letter-spacing:-.02em;display:flex;gap:10px;align-items:center}
.logo i{width:30px;height:30px;border-radius:50%;background:#e8612c;display:inline-block;position:relative;overflow:hidden}
.logo i:after{content:"";position:absolute;left:-4px;right:-4px;bottom:6px;height:6px;background:#f7f2e9;border-radius:6px}
.links{display:flex;gap:34px;font-size:15px;font-weight:500}
.btn{display:inline-flex;align-items:center;gap:10px;background:#e8612c;color:#fff;border-radius:999px;padding:14px 24px;font-weight:600;font-size:15px}
.btn.ghost{background:transparent;color:#12303b;border:1.5px solid #12303b}
.hero{position:relative;height:880px;overflow:hidden}
.hero .art{position:absolute;inset:0}
.hero .copy{position:absolute;left:48px;top:170px;max-width:640px}
.eyebrow{font-size:13px;letter-spacing:.18em;text-transform:uppercase;font-weight:600;color:#e8612c}
h1{font-family:Fraunces;font-weight:600;font-size:92px;line-height:.95;letter-spacing:-.03em;margin:18px 0 22px}
h1 em{font-style:italic;font-weight:400}
.lede{font-size:19px;line-height:1.55;max-width:480px;color:#21434f}
.book{position:absolute;left:48px;right:48px;bottom:40px;background:#fffdf8;border-radius:22px;padding:20px;display:grid;grid-template-columns:1.2fr 1fr 1fr .8fr auto;gap:12px;box-shadow:0 30px 60px -20px rgba(8,40,52,.45)}
.field{border:1px solid #e4dccd;border-radius:14px;padding:12px 16px}
.field small{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#7b8b90;margin-bottom:4px}
.field b{font-size:16px;font-weight:600}
.book .btn{height:100%;justify-content:center;padding:0 34px;border-radius:14px}
section{padding:110px 0}
h2{font-family:Fraunces;font-weight:600;font-size:58px;letter-spacing:-.025em;line-height:1}
.head{display:flex;justify-content:space-between;align-items:end;margin-bottom:48px;gap:40px}
.head p{max-width:380px;color:#4b6670;line-height:1.6}
.tours{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.tour{background:#fffdf8;border-radius:24px;overflow:hidden;border:1px solid #ece3d3}
.tour .img{height:260px;position:relative}
.tag{position:absolute;left:16px;top:16px;background:#fffdf8;border-radius:999px;padding:6px 12px;font-size:12px;font-weight:600}
.tour .body{padding:24px}
.tour h3{font-family:Fraunces;font-size:28px;font-weight:600;letter-spacing:-.02em}
.meta{display:flex;gap:16px;margin:10px 0 18px;color:#5d7680;font-size:14px}
.tour .row{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #ece3d3;padding-top:16px}
.price{font-size:15px}.price b{font-family:Fraunces;font-size:26px}
.steps{background:#12303b;color:#f7f2e9}
.steps .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:30px;margin-top:50px}
.step{border-top:1px solid rgba(247,242,233,.25);padding-top:26px}
.step .n{font-family:Fraunces;font-size:64px;color:#e8612c;line-height:1}
.step h4{font-size:22px;margin:14px 0 8px}.step p{color:#b8c9cd;line-height:1.6}
.split{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
.inc{list-style:none;margin-top:30px;display:grid;gap:14px}
.inc li{display:flex;gap:14px;align-items:center;font-size:17px;padding-bottom:14px;border-bottom:1px solid #e4dccd}
.inc li:before{content:"";width:22px;height:22px;border-radius:50%;background:#e8612c url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 22 22'><path d='M6 11l3.5 3.5L16 8' stroke='white' stroke-width='2.4' fill='none'/></svg>");flex:none}
.pic{border-radius:28px;overflow:hidden;height:520px}
.faq{display:grid;gap:12px;margin-top:40px}
.q{background:#fffdf8;border:1px solid #ece3d3;border-radius:18px;padding:22px 26px;display:flex;justify-content:space-between;font-size:18px;font-weight:500}
.q span{color:#e8612c;font-size:24px;line-height:1}
.cta{margin:0 40px;border-radius:36px;overflow:hidden;position:relative;height:420px;color:#fff}
.cta .in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:linear-gradient(0deg,rgba(10,40,52,.6),rgba(10,40,52,.15))}
.cta h2{font-size:72px;margin-bottom:24px}
footer{padding:70px 48px 40px;display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:30px;font-size:15px;color:#4b6670}
footer h5{font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#12303b;margin-bottom:14px}
footer p{line-height:1.9}
.grain{position:absolute;inset:0;background:${GRAIN};opacity:.35;mix-blend-mode:multiply;pointer-events:none}
@media(max-width:700px){nav{padding:18px 20px}.links,nav .btn{display:none}.hero{height:780px}.hero .copy{left:20px;right:20px;top:110px}h1{font-size:50px}.lede{font-size:16px}
.book{left:16px;right:16px;bottom:16px;grid-template-columns:1fr 1fr;padding:14px}.book .field:first-child{grid-column:span 2}.book .btn{grid-column:span 2;padding:16px}
.wrap{padding:0 20px}section{padding:70px 0}h2{font-size:40px}.head{flex-direction:column;align-items:start}.tours,.steps .grid,.split{grid-template-columns:1fr}.cta{margin:0 16px}.cta h2{font-size:44px}footer{grid-template-columns:1fr 1fr;padding:50px 20px}}
`;

const hero = coast({ w: 1600, h: 900, id: "h", left: false });
const sunset = landscape({ w: 800, h: 520, id: "s1", sky: ["#f0a36b", "#f6d9b8"], sun: { x: 520, y: 250, r: 60, c: "#fff1d6" }, layers: [{ y: 300, amp: 30, c: "#8a5d58", seed: 9, o: .6 }], water: { y: 320, c: ["#c97b5d", "#5c3d4a"] }, extra: kayak(300, 400, 1, "#1d2b33") });
const caves = landscape({ w: 800, h: 520, id: "s2", sky: ["#1f4f5e", "#2b6a77"], layers: [], water: { y: 330, c: ["#2aa3a8", "#0f4b5a"] }, extra: `<path d="M0 0 H800 V330 H640 C 620 160 520 110 420 110 C 300 110 200 170 170 330 H0Z" fill="#5a4636"/><path d="M0 0 H800 V60 C 600 40 400 90 300 60 C 200 30 100 70 0 50Z" fill="#3e2f25"/>` + kayak(420, 380, 1, "#e8612c") });
const priv = coast({ w: 800, h: 520, id: "s3", sky: ["#cfe7d9", "#f7efe1"], sea: ["#4aa39a", "#1f5f63"], kayaks: false }).replace("</svg>", kayak(400, 400, 1.1, "#f2c94c") + "</svg>");
const pic = landscape({ w: 700, h: 600, id: "p", sky: ["#bfe0ec", "#eef4ef"], sun: { x: 520, y: 120, r: 46, c: "#fff6dc" }, layers: [{ y: 300, amp: 50, c: "#7da48b", seed: 21 }, { y: 360, amp: 30, c: "#557f68", seed: 5 }], water: { y: 380, c: ["#3a9ab0", "#145a70"] }, extra: kayak(250, 470, 1.4) + kayak(470, 520, 1.1, "#f2c94c") });
const ctaArt = landscape({ w: 1600, h: 420, id: "ct", sky: ["#f4b27c", "#f8dcc0"], sun: { x: 1050, y: 230, r: 90, c: "#fff3dc" }, layers: [{ y: 250, amp: 40, c: "#9a6e63", seed: 12, o: .7 }], water: { y: 270, c: ["#d48a6a", "#4b3445"] }, extra: kayak(600, 340, 1.2, "#1d2b33") });

const tour = (art, tag, name, meta, price) => `<article class="tour"><div class="img">${art}<span class="tag">${tag}</span></div><div class="body"><h3>${name}</h3><div class="meta">${meta.map((m) => `<span>${m}</span>`).join("")}</div><div class="row"><span class="price">from <b>${price}</b> pp</span><a class="btn ghost">View dates →</a></div></div></article>`;

const html = doc({
  title: "Tidewater Kayak", head: fonts("fraunces", "dm-sans"), css,
  body: `
<nav><div class="logo"><i></i>Tidewater Kayak</div><div class="links"><a>Tours</a><a>Private trips</a><a>Lessons</a><a>About</a><a>FAQ</a></div><a class="btn">Book a tour</a></nav>
<header class="hero"><div class="art">${hero}</div><div class="grain"></div>
<div class="copy"><div class="eyebrow">Guided sea kayak tours</div><h1>Paddle the <em>hidden</em> coves.</h1><p class="lede">Small-group tours along sea caves, quiet beaches and sunset bays. No experience needed — we bring the boats, the kit and the local knowledge.</p></div>
<form class="book"><div class="field"><small>Tour</small><b>Sunset paddle · 2.5 hrs</b></div><div class="field"><small>Date</small><b>Sat 22 Aug</b></div><div class="field"><small>Time</small><b>18:00</b></div><div class="field"><small>Guests</small><b>2 adults</b></div><a class="btn">Check availability →</a></form></header>

<section><div class="wrap"><div class="head"><h2>Choose your tour</h2><p>Every tour includes a guide, a safety briefing and all equipment. Live availability — book in under a minute.</p></div>
<div class="tours">${tour(sunset, "Most popular", "Sunset Paddle", ["2.5 hours", "Ages 10+", "Beginner"], "$45")}${tour(caves, "Low tide only", "Sea Caves", ["3 hours", "Ages 14+", "Some experience"], "$65")}${tour(priv, "Up to 8 guests", "Private Trip", ["Flexible", "All ages", "Any level"], "$240")}</div></div></section>

<section class="steps"><div class="wrap"><h2>Booking is simple</h2><div class="grid">
<div class="step"><div class="n">01</div><h4>Pick a tour and date</h4><p>See real-time spaces for every departure. Tides and weather are built into the schedule.</p></div>
<div class="step"><div class="n">02</div><h4>Pay a small deposit</h4><p>Secure your place with a deposit; the balance is taken 48 hours before you paddle.</p></div>
<div class="step"><div class="n">03</div><h4>Get your confirmation</h4><p>Instant email with meeting point, what to bring and a reminder the day before.</p></div></div></div></section>

<section><div class="wrap split"><div class="pic">${pic}</div><div><div class="eyebrow">What's included</div><h2 style="margin-top:14px">Everything but the sunscreen.</h2>
<ul class="inc"><li>Stable sit-on-top kayaks & paddles</li><li>Buoyancy aids and splash jackets</li><li>A qualified local guide on every tour</li><li>Dry bags for phones and keys</li><li>Free rescheduling if the sea says no</li></ul></div></div></section>

<section style="padding-top:0"><div class="wrap"><div class="head"><h2>Before you book</h2><p>Questions we hear most. Anything else, message us — we reply within the hour during the season.</p></div>
<div class="faq"><div class="q">Do I need to be able to swim?<span>+</span></div><div class="q">What happens if the weather turns?<span>+</span></div><div class="q">Can children come along?<span>+</span></div><div class="q">Where do we meet?<span>+</span></div></div></div></section>

<div class="cta">${ctaArt}<div class="in"><h2 class="serif">See you on the water.</h2><a class="btn">Book a tour →</a></div></div>
<footer><div><div class="logo" style="color:#12303b"><i></i>Tidewater Kayak</div><p style="margin-top:14px;max-width:320px">Guided sea kayak tours. A fictional brand created as a design sample.</p></div>
<div><h5>Tours</h5><p>Sunset Paddle<br>Sea Caves<br>Private Trips<br>Lessons</p></div><div><h5>Info</h5><p>FAQ<br>Meeting point<br>Gift vouchers<br>Policies</p></div><div><h5>Contact</h5><p>hello@tidewater.example<br>Harbour Slipway<br>Open Apr – Oct</p></div></footer>`,
});

export default [{ id: "tidewater-kayak", html }];
