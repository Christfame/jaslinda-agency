import { doc, fonts, svg, GRAIN } from "../kit.mjs";

// Abstract "smile" hero art: soft shapes, a tooth glyph and a booking card.
const art = svg(700, 640, `
<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe6da"/><stop offset="1" stop-color="#e7f4ef"/></linearGradient></defs>
<rect width="700" height="640" rx="40" fill="url(#a)"/>
<circle cx="520" cy="150" r="190" fill="#9fd6c6" opacity=".55"/><circle cx="140" cy="520" r="160" fill="#fff" opacity=".6"/>
<path d="M350 170 c-60 -40 -150 -20 -150 70 c0 70 30 110 45 190 c10 50 60 55 70 0 c8 -40 15 -70 35 -70 s27 30 35 70 c10 55 60 50 70 0 c15 -80 45 -120 45 -190 c0 -90 -90 -110 -150 -70z" fill="#fff"/>
<path d="M290 200 c-30 0 -55 20 -55 55" stroke="#bfe6da" stroke-width="14" fill="none" stroke-linecap="round"/>
<g font-family="Manrope"><rect x="410" y="420" width="250" height="150" rx="22" fill="#0e3b37"/><text x="434" y="458" fill="#9fd6c6" font-size="13" font-weight="700" letter-spacing="2">NEXT AVAILABLE</text><text x="434" y="496" fill="#fff" font-size="26" font-weight="800">Tue 14 · 9:30</text><rect x="434" y="516" width="130" height="34" rx="17" fill="#f6c453"/><text x="452" y="538" fill="#0e3b37" font-size="14" font-weight="800">Book this slot</text></g>
<g font-family="Manrope"><rect x="40" y="70" width="230" height="74" rx="18" fill="#fff"/><circle cx="76" cy="107" r="18" fill="#f6c453"/><text x="104" y="102" fill="#0e3b37" font-size="15" font-weight="800">New patients</text><text x="104" y="122" fill="#4f6f6a" font-size="13">welcome this month</text></g>`);

const icon = (d) => `<svg viewBox="0 0 40 40" width="44" height="44"><rect width="40" height="40" rx="12" fill="#e2f3ed"/><path d="${d}" stroke="#0e3b37" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const css = `
body{font-family:Manrope;color:#0e3b37;background:#fbfaf6}
.wrap{max-width:1240px;margin:0 auto;padding:0 40px}
.top{background:#0e3b37;color:#cfe9e1;font-size:13px;font-weight:600;padding:10px 0}.top .wrap{display:flex;justify-content:space-between}
nav .wrap{display:flex;align-items:center;justify-content:space-between;height:86px}
.logo{font-weight:800;font-size:24px;letter-spacing:-.03em;display:flex;align-items:center;gap:10px}.logo span{color:#2f9c86}
.links{display:flex;gap:30px;font-weight:600;font-size:15px;color:#335a55}
.btn{display:inline-flex;align-items:center;gap:8px;background:#0e3b37;color:#fff;border-radius:14px;padding:15px 24px;font-weight:700;font-size:15px}
.btn.y{background:#f6c453;color:#0e3b37}.btn.o{background:transparent;border:2px solid #0e3b37;color:#0e3b37}
.hero .wrap{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center;padding-top:30px;padding-bottom:90px}
.pill{display:inline-flex;gap:8px;align-items:center;background:#e2f3ed;border-radius:999px;padding:8px 14px;font-size:13px;font-weight:700;color:#2f7c6c}
h1{font-size:76px;line-height:1;letter-spacing:-.045em;font-weight:800;margin:22px 0}
h1 span{color:#2f9c86}
.lede{font-size:19px;line-height:1.6;color:#41635e;max-width:500px}
.ctas{display:flex;gap:12px;margin-top:34px}
.trust{display:flex;gap:30px;margin-top:44px;font-size:14px;font-weight:700;color:#335a55}.trust div{display:flex;gap:8px;align-items:center}.trust i{width:10px;height:10px;border-radius:50%;background:#2f9c86}
section{padding:100px 0}
h2{font-size:52px;letter-spacing:-.04em;line-height:1.02;font-weight:800}
.sub{color:#4f6f6a;font-size:18px;line-height:1.6;max-width:560px;margin-top:16px}
.svc{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:50px}
.card{background:#fff;border:1px solid #e3ece8;border-radius:24px;padding:28px}
.card h3{font-size:21px;margin:20px 0 8px;letter-spacing:-.02em}.card p{color:#56736e;line-height:1.55;font-size:15px}
.card a{display:inline-block;margin-top:16px;font-weight:700;color:#2f9c86;font-size:14px}
.band{background:#0e3b37;color:#e9f4f0;border-radius:40px;margin:0 30px;padding:90px 0}
.band .wrap{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
.band .sub{color:#a9cbc2}
.times{background:#123f3a;border-radius:24px;padding:30px;display:grid;gap:4px}
.times div{display:flex;justify-content:space-between;padding:14px 4px;border-bottom:1px solid rgba(255,255,255,.08);font-size:16px}
.times b{color:#f6c453}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:50px}
.step{border-radius:24px;padding:30px;background:#eef6f2}
.step .n{width:44px;height:44px;border-radius:50%;background:#0e3b37;color:#fff;display:grid;place-items:center;font-weight:800}
.step h4{font-size:21px;margin:22px 0 8px}.step p{color:#56736e;line-height:1.55}
.team{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:50px}
.doc{border-radius:24px;overflow:hidden;background:#fff;border:1px solid #e3ece8}
.doc .ph{height:260px}
.doc .b{padding:22px}.doc h4{font-size:20px}.doc p{color:#56736e;font-size:14px;margin-top:4px}
.cta .wrap{background:#f6c453;border-radius:36px;padding:70px;display:flex;justify-content:space-between;align-items:center}
footer{padding:70px 0 40px;color:#4f6f6a;font-size:14px}footer .wrap{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:30px}footer h5{color:#0e3b37;font-size:14px;margin-bottom:12px}footer p{line-height:1.9}
@media(max-width:700px){.wrap{padding:0 20px}.top{display:none}.links,nav .btn{display:none}.hero .wrap{grid-template-columns:1fr;padding-bottom:50px}h1{font-size:46px}.lede{font-size:16px}.trust{flex-wrap:wrap;gap:12px}
h2{font-size:36px}.svc,.steps,.team,.band .wrap,footer .wrap{grid-template-columns:1fr}.band{margin:0 12px}.cta .wrap{flex-direction:column;align-items:start;gap:20px;padding:40px}section{padding:60px 0}}
`;
const person = (bg, skin, hair, seed) => svg(400, 260, `<rect width="400" height="260" fill="${bg}"/><circle cx="${200 + seed}" cy="120" r="56" fill="${skin}"/><path d="M${144 + seed} 112 a56 56 0 0 1 112 0 q -20 -30 -56 -30 q -36 0 -56 30z" fill="${hair}"/><path d="M${100 + seed} 260 q 0 -80 100 -80 q 100 0 100 80z" fill="#fff"/><path d="M${176 + seed} 186 l24 30 l24 -30" stroke="#2f9c86" stroke-width="6" fill="none"/>`);

const html = doc({
  title: "Halden Dental", head: fonts("manrope"), css, body: `
<div class="top"><div class="wrap"><span>Mon–Fri 8:00–18:00 · Sat 9:00–13:00</span><span>Emergency appointments available same day</span></div></div>
<nav><div class="wrap"><div class="logo"><svg width="30" height="30" viewBox="0 0 30 30"><rect width="30" height="30" rx="9" fill="#0e3b37"/><path d="M15 8c-3-2-8-1-8 4 0 4 2 6 3 10 1 3 3 3 4 0 0-2 0-4 1-4s1 2 1 4c1 3 3 3 4 0 1-4 3-6 3-10 0-5-5-6-8-4z" fill="#fff"/></svg>Halden<span>Dental</span></div>
<div class="links"><a>Treatments</a><a>Fees</a><a>Our team</a><a>New patients</a><a>Contact</a></div><a class="btn">Book online</a></div></nav>
<header class="hero"><div class="wrap"><div><span class="pill">● Accepting new patients</span><h1>Calm, modern dentistry for the <span>whole family.</span></h1>
<p class="lede">Check-ups, hygiene, whitening and emergency care in a practice designed to feel nothing like a dentist's. Book online in two minutes.</p>
<div class="ctas"><a class="btn">Book an appointment →</a><a class="btn o">See our fees</a></div>
<div class="trust"><div><i></i>Online booking 24/7</div><div><i></i>Clear upfront pricing</div><div><i></i>Nervous-patient friendly</div></div></div>
<div>${art}</div></div></header>
<section style="padding-top:40px"><div class="wrap"><h2>Treatments</h2><p class="sub">From routine check-ups to straightening and whitening — explained in plain language with prices on the page.</p>
<div class="svc">
<div class="card">${icon("M12 14c0-4 3-6 8-6s8 2 8 6c0 5-2 7-3 12-1 4-3 4-4 0l-1-4-1 4c-1 4-3 4-4 0-1-5-3-7-3-12z")}<h3>Check-ups</h3><p>A thorough exam, X-rays when needed, and a clear plan.</p><a>From $65 →</a></div>
<div class="card">${icon("M10 28l20-16M14 12h12M12 20h16")}<h3>Hygiene</h3><p>Gentle cleaning and advice to keep gums healthy.</p><a>From $80 →</a></div>
<div class="card">${icon("M20 8v6M20 26v6M8 20h6M26 20h6M12 12l4 4M24 24l4 4M28 12l-4 4M16 24l-4 4")}<h3>Whitening</h3><p>Take-home and in-chair options with natural results.</p><a>From $290 →</a></div>
<div class="card">${icon("M20 10v10l6 4M20 32a12 12 0 1 1 0-24 12 12 0 0 1 0 24z")}<h3>Emergency</h3><p>Same-day slots held back every morning for pain.</p><a>Call or book →</a></div></div></div></section>
<div class="band"><div class="wrap"><div><h2>Open when it suits you.</h2><p class="sub">Early mornings and Saturdays, with reminders by text so you never miss a visit. Change or cancel online any time.</p><div class="ctas"><a class="btn y">Find a time →</a></div></div>
<div class="times"><div><span>Monday – Thursday</span><b>8:00 – 18:00</b></div><div><span>Friday</span><b>8:00 – 16:00</b></div><div><span>Saturday</span><b>9:00 – 13:00</b></div><div><span>Sunday</span><span>Closed</span></div></div></div></div>
<section><div class="wrap"><h2>Your first visit</h2><p class="sub">What to expect when you join the practice.</p><div class="steps">
<div class="step"><div class="n">1</div><h4>Book online</h4><p>Choose a time and fill in your medical history from your phone.</p></div>
<div class="step"><div class="n">2</div><h4>Meet your dentist</h4><p>A relaxed 30-minute exam with time for questions.</p></div>
<div class="step"><div class="n">3</div><h4>Get a clear plan</h4><p>Written treatment options and prices before anything starts.</p></div></div></div></section>
<section style="padding-top:0"><div class="wrap"><h2>The team</h2><div class="team">
<div class="doc"><div class="ph">${person("#d8efe7", "#c58e6c", "#2b211c", 0)}</div><div class="b"><h4>Dr. Sample Name</h4><p>Principal dentist</p></div></div>
<div class="doc"><div class="ph">${person("#f6e5b8", "#eac2a0", "#7b4b2a", 10)}</div><div class="b"><h4>Dr. Sample Name</h4><p>Associate dentist</p></div></div>
<div class="doc"><div class="ph">${person("#e3e7f3", "#8d5c3f", "#141010", -10)}</div><div class="b"><h4>Sample Name</h4><p>Dental hygienist</p></div></div></div></div></section>
<section class="cta" style="padding-top:0"><div class="wrap"><h2 style="max-width:560px">Ready for a brighter check-up?</h2><a class="btn">Book online →</a></div></section>
<footer><div class="wrap"><div><div class="logo" style="font-size:20px">Halden<span>Dental</span></div><p style="margin-top:12px;max-width:300px">A fictional dental practice designed as a website sample.</p></div><div><h5>Treatments</h5><p>Check-ups<br>Hygiene<br>Whitening<br>Emergency</p></div><div><h5>Practice</h5><p>Fees<br>Team<br>New patients<br>Accessibility</p></div><div><h5>Visit</h5><p>12 Sample Street<br>hello@halden.example</p></div></div></footer>`,
});
export default [{ id: "halden-dental", html }];
