import { writeSite, img, video } from "../livekit.mjs";

const TOURS = [
  { id: "sunrise", name: "Sunrise paddle", time: "2 hours", level: "Beginner", price: 45, pic: 1903, d: "Calm water, coffee on the beach and the bay to yourselves." },
  { id: "caves", name: "Sea caves & cliffs", time: "3.5 hours", level: "Intermediate", price: 69, pic: 23196, d: "Paddle the coast to three sea caves with a guide." },
  { id: "sunset", name: "Sunset & snacks", time: "2.5 hours", level: "All levels", price: 55, pic: 7899, d: "Golden hour on the water, then local snacks on the shore." },
];
const css = `
:root{--ink:#0e2a33;--sea:#0f7c8c;--sun:#ff8a3d;--foam:#f2f8f7}
body{font-family:"Space Grotesk";background:var(--foam);color:var(--ink)}
.wrap{max-width:1220px;margin:0 auto;padding:0 26px}h1,h2,h3{font-family:Syne;font-weight:800;letter-spacing:-.02em}
header{position:absolute;inset:0 0 auto;z-index:10;color:#fff}header .wrap{height:86px;display:flex;justify-content:space-between;align-items:center}.logo{font-family:Syne;font-weight:800;font-size:24px}.logo span{color:var(--sun)}
.nl{display:flex;gap:26px}.burger{display:none;font-size:26px}
.btn{display:inline-block;background:var(--sun);color:#26130a;padding:15px 26px;border-radius:12px;font-weight:700;transition:.2s}.btn:hover{transform:translateY(-2px)}.btn.w{background:#fff;color:var(--ink)}
.hero{position:relative;height:96vh;min-height:640px;overflow:hidden;color:#fff;display:flex;align-items:center}.hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,30,38,.75),rgba(6,30,38,.1))}
.hero .wrap{position:relative;z-index:2;width:100%}.hero h1{font-size:clamp(54px,8.5vw,120px);line-height:.9;max-width:900px}.hero p{font-size:20px;max-width:480px;margin:20px 0 30px;opacity:.92}
.trust{display:flex;gap:30px;margin-top:40px;font-size:14px;opacity:.9;flex-wrap:wrap}
section{padding:100px 0}.k{color:var(--sea);font-weight:700;letter-spacing:.2em;text-transform:uppercase;font-size:13px}h2{font-size:clamp(40px,5.5vw,70px);line-height:.95;margin:10px 0 30px}
.tours{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.tour{background:#fff;border-radius:20px;overflow:hidden;border:2px solid transparent;cursor:pointer;transition:.25s}.tour:hover{transform:translateY(-4px)}.tour.on{border-color:var(--sun)}
.tour img{height:230px;width:100%;object-fit:cover}.tour .b{padding:22px}.tour h3{font-size:26px}.tour .m{display:flex;gap:8px;margin:10px 0;flex-wrap:wrap}.tour .m span{background:#e3f1f0;color:var(--sea);padding:5px 10px;border-radius:8px;font-size:13px;font-weight:600}.tour p{color:#4d6870}.tour .pr{font-family:Syne;font-weight:800;font-size:28px;margin-top:14px}
.bk{display:grid;grid-template-columns:1.2fr 1fr;gap:40px;background:var(--ink);color:#fff;border-radius:26px;padding:50px}
.bk label{font-size:13px;opacity:.7;display:block;margin:16px 0 8px}.bk input,.bk select{width:100%;padding:14px;border-radius:10px;border:0;color:var(--ink)}
.cnt{display:flex;align-items:center;gap:14px}.cnt button{width:44px;height:44px;border-radius:10px;background:rgba(255,255,255,.12);font-size:22px}.cnt b{min-width:30px;text-align:center;font-size:20px}
.rec{background:rgba(255,255,255,.07);border-radius:18px;padding:26px}.rec .l{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.1)}.rec .t{font-family:Syne;font-size:34px;font-weight:800;margin:16px 0}
.ok{background:#d9f3e6;color:#0d4a33;border-radius:12px;padding:16px;line-height:1.6;margin-top:12px}
.split{display:grid;grid-template-columns:1fr 1fr;gap:20px}.split img{border-radius:20px;height:420px;width:100%;object-fit:cover}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;counter-reset:s}.steps div{background:#fff;border-radius:16px;padding:24px}.steps div:before{counter-increment:s;content:"0" counter(s);font-family:Syne;font-weight:800;color:var(--sun);font-size:28px;display:block;margin-bottom:10px}
footer{background:var(--ink);color:#a9c1c6;padding:60px 0;font-size:14px}footer .wrap{display:flex;justify-content:space-between;flex-wrap:wrap;gap:20px}
.mnav{display:none}
@media(max-width:860px){.nl,header .btn{display:none}.burger{display:block}body.menu-open .mnav{display:flex;flex-direction:column;gap:20px;position:fixed;inset:0;z-index:9;background:var(--ink);color:#fff;padding:110px 30px;font-size:28px;font-family:Syne;font-weight:800}
.tours,.bk,.split,.steps{grid-template-columns:1fr}.bk{padding:26px}section{padding:70px 0}.split img{height:280px}}
`;
writeSite({
  id: "tidewater-kayak", title: "Tidewater Kayak Co.", fonts: ["syne", "space-grotesk"], css, body: `
<header><div class="wrap"><a class="logo" href="#top">TIDEWATER<span>.</span></a><nav class="nl"><a href="#tours">Tours</a><a href="#how">How it works</a><a href="#book">Book</a></nav><a class="btn" href="#book">Book a tour</a><button class="burger" data-menu aria-label="Menu">☰</button></div></header>
<nav class="mnav"><a href="#tours">Tours</a><a href="#how">How it works</a><a href="#book">Book</a></nav>
<section class="hero" id="top" style="padding:0">${video(23196)}<div class="wrap"><h1>Paddle the wild coast.</h1><p>Guided sea-kayak tours for every level. All gear included, no experience needed.</p><a class="btn" href="#book">Book a tour</a> &nbsp; <a class="btn w" href="#tours">See tours</a>
<div class="trust"><span>🛶 Small groups (max 10)</span><span>🦺 All gear included</span><span>☀️ Free rebooking if the weather turns</span></div></div></section>
<section id="tours"><div class="wrap"><div class="k">Tours</div><h2>Pick your paddle</h2><div class="tours">${TOURS.map((t, i) => `<article class="tour rv ${i ? "" : "on"}" data-t="${t.id}" data-price="${t.price}" data-name="${t.name}"><img src="${img(t.pic)}" alt="${t.name}"><div class="b"><h3>${t.name}</h3><div class="m"><span>${t.time}</span><span>${t.level}</span></div><p>${t.d}</p><div class="pr">$${t.price}<small style="font-size:14px;font-weight:500"> / adult</small></div></div></article>`).join("")}</div></div></section>
<section id="how" style="padding-top:0"><div class="wrap"><div class="split"><img class="rv" src="${img(23935)}" alt="Guide with paddle"><img class="rv" src="${img(1903)}" alt="Beach at sunrise"></div><br><br>
<div class="steps"><div><h3>Book online</h3><p>Choose a tour, date and group size.</p></div><div><h3>Get your kit</h3><p>Boat, paddle, life jacket and dry bag.</p></div><div><h3>Quick lesson</h3><p>15 minutes on the beach with your guide.</p></div><div><h3>Paddle</h3><p>Photos from the tour sent the same day.</p></div></div></div></section>
<section id="book" style="padding-top:0"><div class="wrap"><form class="bk" data-demo><div><div class="k" style="color:var(--sun)">Book</div><h2 style="margin-bottom:10px">Reserve your spot</h2>
<label>Tour</label><select id="tr">${TOURS.map((t) => `<option value="${t.id}">${t.name} — $${t.price}</option>`).join("")}</select>
<label>Date</label><input type="date" id="dt" required>
<label>Adults</label><div class="cnt"><button type="button" data-c="a" data-d="-1">−</button><b id="a">2</b><button type="button" data-c="a" data-d="1">+</button></div>
<label>Children (under 14, half price)</label><div class="cnt"><button type="button" data-c="c" data-d="-1">−</button><b id="c">0</b><button type="button" data-c="c" data-d="1">+</button></div>
<label>Email</label><input type="email" required placeholder="you@example.com"></div>
<div class="rec"><div id="lines"></div><div class="t" id="tot"></div><div data-hide-on-ok><button class="btn" style="width:100%">Pay & book</button><p style="font-size:13px;opacity:.65;margin-top:10px">Free cancellation up to 24 hours before.</p></div>
<div class="ok" hidden>✓ Booked! Reference <b data-ref></b>. Sample site — no payment was taken.</div></div></form></div></section>
<footer><div class="wrap"><span>TIDEWATER. — a fictional tour company. Sample website designed and built by Jaslinda Agency.</span><span>hello@tidewater.example</span></div></footer>`,
  script: `
const $=id=>document.getElementById(id),T=${JSON.stringify(TOURS.map(({ id, name, price }) => ({ id, name, price })))};const d=new Date();d.setDate(d.getDate()+7);$("dt").value=d.toISOString().slice(0,10);
const n={a:2,c:0};function calc(){const t=T.find(x=>x.id===$("tr").value);const A=n.a*t.price,C=n.c*t.price/2;$("a").textContent=n.a;$("c").textContent=n.c;
$("lines").innerHTML='<div class="l"><b>'+t.name+'</b><span>'+new Date($("dt").value).toDateString()+'</span></div><div class="l"><span>'+n.a+' adult'+(n.a>1?"s":"")+' × $'+t.price+'</span><span>$'+A+'</span></div>'+(n.c?'<div class="l"><span>'+n.c+' child × $'+t.price/2+'</span><span>$'+C+'</span></div>':"");$("tot").textContent="$"+(A+C);
document.querySelectorAll(".tour").forEach(x=>x.classList.toggle("on",x.dataset.t===t.id));}
document.addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(b){n[b.dataset.c]=Math.max(b.dataset.c==="a"?1:0,Math.min(10,n[b.dataset.c]+ +b.dataset.d));calc();}
const t=e.target.closest(".tour");if(t){$("tr").value=t.dataset.t;calc();$("book").scrollIntoView({behavior:"smooth"});}});
$("tr").addEventListener("change",calc);$("dt").addEventListener("change",calc);calc();`,
});
console.log("live tidewater-kayak");
