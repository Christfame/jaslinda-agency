import { doc, fonts, svg, landscape, tree, GRAIN } from "../kit.mjs";

/* ── Brightpath Academy: online courses / membership ────────── */
const shapes = (bg, a, b, c, seed = 0) => svg(600, 380, `<rect width="600" height="380" fill="${bg}"/><circle cx="${420 + seed}" cy="120" r="110" fill="${a}"/><rect x="60" y="${170 - seed / 2}" width="200" height="200" rx="30" fill="${b}" transform="rotate(-12 160 270)"/><path d="M300 380 L420 220 L540 380Z" fill="${c}"/><circle cx="150" cy="90" r="22" fill="#fff" opacity=".7"/>`);
const course = (art, tag, t, l, m) => `<article class="co"><div class="im">${art}<span class="tg">${tag}</span></div><div class="b"><h3>${t}</h3><p>${l}</p><div class="m"><span>${m[0]}</span><span>${m[1]}</span><b>${m[2]}</b></div></div></article>`;
const bcss = `
body{font-family:Lexend;background:#fffaf0;color:#1f1640}
.wrap{max-width:1240px;margin:0 auto;padding:0 40px}
nav .wrap{display:flex;justify-content:space-between;align-items:center;height:88px}
.logo{font-family:Unbounded;font-weight:700;font-size:22px}.logo span{display:inline-block;width:26px;height:26px;border-radius:8px;background:#ffcf33;margin-right:8px;vertical-align:-5px;box-shadow:6px 6px 0 #7c5cff}
.links{display:flex;gap:30px;font-size:15px}
.btn{display:inline-flex;gap:8px;align-items:center;background:#1f1640;color:#fff;border-radius:999px;padding:15px 26px;font-weight:600;font-size:15px}.btn.y{background:#ffcf33;color:#1f1640}.btn.o{background:#fff;color:#1f1640;border:2px solid #1f1640}
.hero .wrap{display:grid;grid-template-columns:1.05fr .95fr;gap:50px;align-items:center;padding-top:40px;padding-bottom:90px}
h1{font-family:Unbounded;font-weight:700;font-size:70px;line-height:1.02;letter-spacing:-.03em}
h1 mark{background:#ffcf33;padding:0 10px;border-radius:14px;color:inherit}
.lede{font-size:19px;line-height:1.6;color:#4f4670;margin:24px 0 32px;max-width:520px}
.stats{display:flex;gap:34px;margin-top:40px}.stats b{font-family:Unbounded;font-size:26px;display:block}.stats small{color:#6d6590}
.collage{position:relative;height:560px}
.c1{position:absolute;left:0;top:30px;width:330px;height:420px;border-radius:200px 200px 30px 30px;background:#7c5cff;overflow:hidden}
.c2{position:absolute;right:0;top:0;width:250px;height:250px;border-radius:50%;background:#ffcf33}
.c3{position:absolute;right:20px;bottom:20px;width:290px;height:260px;border-radius:30px;background:#ff8a5b;overflow:hidden}
.card{position:absolute;background:#fff;border-radius:20px;padding:16px 18px;box-shadow:0 20px 40px -20px rgba(31,22,64,.35);font-size:14px}
.card b{display:block;font-size:16px}.bar{height:8px;border-radius:8px;background:#efe9ff;margin-top:10px;overflow:hidden}.bar i{display:block;height:100%;width:68%;background:#7c5cff}
section{padding:100px 0}
h2{font-family:Unbounded;font-size:48px;letter-spacing:-.03em;line-height:1.05}
.hd{display:flex;justify-content:space-between;align-items:end;margin-bottom:44px}
.chips{display:flex;gap:10px;margin-bottom:30px}.chips span{border:2px solid #1f1640;border-radius:999px;padding:9px 16px;font-size:14px;font-weight:500}.chips .on{background:#1f1640;color:#fff}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.co{background:#fff;border:2px solid #1f1640;border-radius:24px;overflow:hidden;box-shadow:6px 6px 0 #1f1640}.co .im{height:200px;position:relative;border-bottom:2px solid #1f1640}.tg{position:absolute;left:14px;top:14px;background:#fff;border:2px solid #1f1640;border-radius:999px;padding:4px 12px;font-size:12px;font-weight:600}
.co .b{padding:22px}.co h3{font-size:21px;line-height:1.25}.co p{color:#6d6590;font-size:14px;margin-top:6px}.m{display:flex;gap:14px;margin-top:18px;font-size:13px;color:#4f4670;align-items:center}.m b{margin-left:auto;font-family:Unbounded;font-size:18px;color:#1f1640}
.how{background:#1f1640;color:#fff;border-radius:40px;margin:0 30px}.how .g{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:50px}.how .s{background:#2c2160;border-radius:22px;padding:26px}.how .s i{font-style:normal;font-family:Unbounded;font-size:34px;color:#ffcf33}.how .s h4{font-size:19px;margin:16px 0 6px}.how .s p{color:#bdb3e6;font-size:15px;line-height:1.55}
.plans{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:44px}.pl{border:2px solid #1f1640;border-radius:26px;padding:36px;background:#fff}.pl.hi{background:#ffcf33}.pl .a{font-family:Unbounded;font-size:52px;margin:14px 0}.pl .a small{font-size:16px;font-family:Lexend}.pl ul{list-style:none;display:grid;gap:10px;margin:18px 0 26px}.pl li:before{content:"★ ";color:#7c5cff}
footer{padding:50px 0;color:#6d6590;font-size:14px}footer .wrap{display:flex;justify-content:space-between}
@media(max-width:700px){.wrap{padding:0 20px}.links,nav .btn{display:none}.hero .wrap{grid-template-columns:1fr;padding-bottom:50px}h1{font-size:40px}.collage{height:420px;transform:scale(.8);transform-origin:top left;width:125%}
.hd{flex-direction:column;align-items:start;gap:14px}h2{font-size:32px}.grid,.how .g,.plans{grid-template-columns:1fr}.how{margin:0 12px}.chips{flex-wrap:wrap}section{padding:60px 0}footer .wrap{flex-direction:column;gap:8px}}
`;
const person = svg(330, 420, `<rect width="330" height="420" fill="#7c5cff"/><circle cx="165" cy="190" r="70" fill="#c78b62"/><path d="M95 180 q0 -80 70 -80 q70 0 70 80 q-20 -40 -70 -40 q-50 0 -70 40z" fill="#2a1d1a"/><path d="M40 420 q0 -130 125 -130 q125 0 125 130z" fill="#ffcf33"/><rect x="120" y="182" width="38" height="24" rx="10" fill="none" stroke="#1f1640" stroke-width="5"/><rect x="172" y="182" width="38" height="24" rx="10" fill="none" stroke="#1f1640" stroke-width="5"/>`);
const laptop = svg(290, 260, `<rect width="290" height="260" fill="#ff8a5b"/><rect x="50" y="60" width="190" height="120" rx="10" fill="#1f1640"/><rect x="62" y="72" width="166" height="96" rx="4" fill="#fffaf0"/><rect x="74" y="84" width="80" height="10" rx="5" fill="#7c5cff"/><rect x="74" y="102" width="130" height="6" rx="3" fill="#d9d1ff"/><rect x="74" y="114" width="110" height="6" rx="3" fill="#d9d1ff"/><circle cx="196" cy="140" r="16" fill="#ffcf33"/><path d="M30 180 h230 l-16 20 h-198z" fill="#1f1640"/>`);
const bright = doc({
  title: "Brightpath Academy", head: fonts("unbounded", "lexend"), css: bcss, body: `
<nav><div class="wrap"><div class="logo"><span></span>Brightpath</div><div class="links"><a>Courses</a><a>Membership</a><a>For teams</a><a>Blog</a></div><div style="display:flex;gap:10px"><a class="btn o">Log in</a><a class="btn">Join free</a></div></div></nav>
<header class="hero"><div class="wrap"><div><h1>Learn skills that <mark>open doors.</mark></h1><p class="lede">Short, practical online courses in design, writing and business — taught by working professionals, with projects you can show off.</p>
<div style="display:flex;gap:12px"><a class="btn y">Browse courses →</a><a class="btn o">How it works</a></div><div class="stats"><div><b>Self-paced</b><small>Learn on your schedule</small></div><div><b>Projects</b><small>Build a portfolio</small></div><div><b>Certificate</b><small>On completion</small></div></div></div>
<div class="collage"><div class="c1">${person}</div><div class="c2"></div><div class="c3">${laptop}</div>
<div class="card" style="left:220px;top:300px;width:240px"><b>UX Design Basics</b>Module 4 of 6<div class="bar"><i></i></div></div><div class="card" style="right:150px;top:200px"><b>🎉 Lesson complete</b>+20 XP today</div></div></div></header>
<section style="padding-top:20px"><div class="wrap"><div class="hd"><h2>Popular courses</h2><a class="btn o">See all courses →</a></div><div class="chips"><span class="on">All</span><span>Design</span><span>Writing</span><span>Business</span><span>Marketing</span><span>Tech</span></div><div class="grid">
${course(shapes("#d9d1ff", "#7c5cff", "#ffcf33", "#ff8a5b"), "Beginner", "UX Design Basics", "Plan, sketch and test your first app screens.", ["6 modules", "4 hrs", "$49"])}
${course(shapes("#ffe8a3", "#ff8a5b", "#7c5cff", "#1f1640", -60), "Bestseller", "Copywriting That Converts", "Write headlines, emails and pages people act on.", ["8 modules", "5 hrs", "$59"])}
${course(shapes("#ffd6c7", "#1f1640", "#ffcf33", "#7c5cff", 40), "New", "Start a Side Business", "Validate an idea and land your first customers.", ["5 modules", "3 hrs", "$39"])}</div></div></section>
<section class="how"><div class="wrap"><h2>How Brightpath works</h2><div class="g">
<div class="s"><i>01</i><h4>Pick a course</h4><p>Preview the first lesson free before you commit.</p></div><div class="s"><i>02</i><h4>Learn in bites</h4><p>10-minute video lessons with notes and quizzes.</p></div><div class="s"><i>03</i><h4>Build a project</h4><p>Every course ends with something real to share.</p></div><div class="s"><i>04</i><h4>Get certified</h4><p>Download a certificate when you finish.</p></div></div></div></section>
<section><div class="wrap"><h2>Membership</h2><div class="plans"><div class="pl"><h3>Single course</h3><div class="a">$49<small> once</small></div><ul><li>Lifetime access to one course</li><li>Project feedback</li><li>Certificate</li></ul><a class="btn o">Browse courses</a></div>
<div class="pl hi"><h3>All-access</h3><div class="a">$19<small> /month</small></div><ul><li>Every course, new ones monthly</li><li>Member community</li><li>Live Q&A sessions</li></ul><a class="btn">Start membership</a></div></div></div></section>
<footer><div class="wrap"><span class="logo" style="font-size:16px;color:#1f1640"><span></span>Brightpath</span><span>A fictional learning platform — website design sample. Prices are illustrative.</span></div></footer>`,
});

/* ── Greenroots: nonprofit ───────────────────────────────── */
const forest = (id, o = {}) => landscape({ w: 1600, h: 900, id, sky: o.sky || ["#f3e6c9", "#f6efdf"], sun: { x: o.sx ?? 1380, y: 200, r: 110, c: "#f2b544", o: .9 },
  layers: [{ y: 520, amp: 60, c: "#a9b98c", seed: 3 }, { y: 620, amp: 40, c: "#6f8f5a", seed: 7 }, { y: 720, amp: 30, c: "#3f6440", seed: 13 }],
  extra: [180, 320, 460, 1250, 1380, 1500].map((x, i) => tree(x, 760 + (i % 2) * 30, 1.4 + (i % 3) * .3, i % 2 ? "#2f5233" : "#3c6a3f")).join("") + `<g transform="translate(760 700)"><rect x="-3" y="0" width="6" height="40" fill="#5b4636"/><path d="M0 0 q -30 -20 -10 -50 q 10 20 10 50z M0 0 q 30 -20 10 -50 q -10 20 -10 50z" fill="#7fbf5a"/></g>` });
const gcss = `
body{font-family:Manrope;background:#f6efdf;color:#1e3a26}
.wrap{max-width:1240px;margin:0 auto;padding:0 40px}
nav{position:absolute;inset:0 0 auto;z-index:3}nav .wrap{display:flex;justify-content:space-between;align-items:center;height:90px}
.logo{font-family:Fraunces;font-weight:700;font-size:28px;letter-spacing:-.02em}.logo i{color:#d9822b}
.links{display:flex;gap:30px;font-weight:600;font-size:15px}
.btn{display:inline-flex;gap:8px;align-items:center;background:#d9822b;color:#fff;border-radius:999px;padding:15px 26px;font-weight:700;font-size:15px}.btn.g{background:#1e3a26}.btn.o{background:transparent;border:2px solid #1e3a26;color:#1e3a26}
.hero{position:relative;height:860px;overflow:hidden}.hero .art{position:absolute;inset:0}.hero .c{position:absolute;left:0;right:0;top:170px;text-align:center}
h1{font-family:Fraunces;font-size:104px;line-height:.92;letter-spacing:-.035em;font-weight:600}h1 em{font-weight:400;color:#d9822b}
.hero p{font-size:20px;max-width:560px;margin:22px auto 30px;line-height:1.55;color:#33503a}
section{padding:110px 0}
.mission{display:grid;grid-template-columns:1fr 1fr;gap:80px}.mission h2{font-family:Fraunces;font-size:58px;line-height:1;letter-spacing:-.03em;font-weight:600}.mission p{font-size:20px;line-height:1.7;color:#3e5a45}
.prog{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:60px}.pg{background:#fffaf0;border-radius:26px;overflow:hidden}.pg .im{height:220px}.pg .b{padding:26px}.pg h3{font-family:Fraunces;font-size:28px;font-weight:600}.pg p{color:#4f6a55;line-height:1.6;margin-top:8px}
.donate{background:#1e3a26;color:#f6efdf}.donate .wrap{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}.donate h2{font-family:Fraunces;font-size:66px;line-height:.95;letter-spacing:-.03em;font-weight:600}.donate p{color:#bcd0bf;font-size:18px;line-height:1.7;margin-top:20px}
.box{background:#f6efdf;color:#1e3a26;border-radius:28px;padding:34px}.tog{display:grid;grid-template-columns:1fr 1fr;background:#e9dfc8;border-radius:999px;padding:5px;margin-bottom:20px}.tog span{text-align:center;padding:12px;border-radius:999px;font-weight:700}.tog .on{background:#1e3a26;color:#fff}
.amts{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.amts span{border:2px solid #cfc3a6;border-radius:14px;padding:18px 0;text-align:center;font-weight:800;font-size:20px}.amts .on{border-color:#d9822b;background:#fff3e4;color:#b8651a}
.note{background:#fff;border-radius:14px;padding:16px;margin:16px 0;font-size:15px;color:#4f6a55}
.ways{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:50px}.w{border-top:3px solid #d9822b;padding-top:22px}.w h4{font-family:Fraunces;font-size:28px;font-weight:600}.w p{color:#4f6a55;line-height:1.6;margin:10px 0 14px}.w a{font-weight:800;color:#b8651a}
footer{padding:50px 0;font-size:14px;color:#4f6a55}footer .wrap{display:flex;justify-content:space-between}
@media(max-width:700px){.wrap{padding:0 20px}.links,nav .btn{display:none}.hero{height:720px}.hero .c{top:120px;padding:0 20px}h1{font-size:54px}.hero p{font-size:16px}.mission,.prog,.donate .wrap,.ways{grid-template-columns:1fr}.mission h2,.donate h2{font-size:40px}.amts{grid-template-columns:1fr 1fr}section{padding:60px 0}footer .wrap{flex-direction:column;gap:8px}}
`;
const pgArt = (sky, c1, c2, seed) => landscape({ w: 600, h: 300, id: "pg" + seed, sky, layers: [{ y: 180, amp: 30, c: c1, seed }, { y: 230, amp: 20, c: c2, seed: seed + 4 }], extra: tree(150, 250, .9, "#2f5233") + tree(420, 260, 1.1) + tree(500, 250, .8, "#2f5233") });
const green = doc({
  title: "Greenroots", head: fonts("fraunces", "manrope"), css: gcss, body: `
<nav><div class="wrap"><div class="logo">green<i>roots</i></div><div class="links"><a>Our work</a><a>Get involved</a><a>Stories</a><a>About</a></div><a class="btn">Donate</a></div></nav>
<header class="hero"><div class="art">${forest("gr")}</div><div class="c"><h1>Planting trees<br>where <em>people</em> live.</h1><p>Greenroots brings neighbours together to plant and care for street trees, school gardens and pocket woodlands.</p><div style="display:flex;gap:12px;justify-content:center"><a class="btn">Give monthly →</a><a class="btn o">Volunteer with us</a></div></div></header>
<section><div class="wrap"><div class="mission"><h2>Greener streets are healthier, cooler and kinder places to live.</h2><p>We work with residents, schools and councils to choose the right trees for each street — then train volunteers to plant and water them through their first three summers, when young trees need help most.</p></div>
<div class="prog"><div class="pg"><div class="im">${pgArt(["#cfe3d4", "#f6efdf"], "#a9c79a", "#6f8f5a", 2)}</div><div class="b"><h3>Street trees</h3><p>Residents nominate a spot; we handle permits, planting and aftercare.</p></div></div>
<div class="pg"><div class="im">${pgArt(["#f7dcb2", "#f6efdf"], "#d8c08a", "#8fa86a", 9)}</div><div class="b"><h3>School gardens</h3><p>Outdoor classrooms where pupils grow food and learn about nature.</p></div></div>
<div class="pg"><div class="im">${pgArt(["#d4dcef", "#f6efdf"], "#9fb4a0", "#4f7350", 15)}</div><div class="b"><h3>Pocket woodlands</h3><p>Dense native planting on small plots of unused land.</p></div></div></div></div></section>
<section class="donate"><div class="wrap"><div><h2>Help a young tree through its first summer.</h2><p>Regular gifts let us plan planting seasons ahead and pay for watering crews during heatwaves.</p></div>
<div class="box"><div class="tog"><span class="on">Monthly</span><span>One-off</span></div><div class="amts"><span>$5</span><span class="on">$15</span><span>$30</span><span>Other</span></div><div class="note">$15 a month could help water a street of new trees through the summer.</div><a class="btn" style="width:100%;justify-content:center">Donate $15 monthly →</a></div></div></section>
<section><div class="wrap"><h2 style="font-family:Fraunces;font-size:58px;letter-spacing:-.03em;font-weight:600">Other ways to help</h2><div class="ways">
<div class="w"><h4>Volunteer</h4><p>Join a weekend planting day — no experience needed, tools provided.</p><a>See dates →</a></div><div class="w"><h4>Fundraise</h4><p>Run, bake or cycle for trees with your own fundraising page.</p><a>Start a page →</a></div><div class="w"><h4>Partner</h4><p>Businesses can sponsor a woodland or give staff volunteering days.</p><a>Get in touch →</a></div></div></div></section>
<footer><div class="wrap"><span class="logo" style="font-size:20px">green<i>roots</i></span><span>A fictional charity — website design sample.</span></div></footer>`,
});

export default [{ id: "brightpath-academy", html: bright }, { id: "greenroots", html: green }];
