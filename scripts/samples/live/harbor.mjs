import { writeSite, img, vid, video } from "../livekit.mjs";

const L = [
  { id: 1, cat: "sale", tag: "For sale", price: 845000, title: "Modern villa with pool", place: "Harbourside", bed: 4, bath: 3, sq: 2480, pics: [47286, 4045, 4029, 4488] },
  { id: 2, cat: "sale", tag: "New", price: 1150000, title: "Clifftop house with sea views", place: "Cliff Road", bed: 5, bath: 4, sq: 3200, pics: [30357, 4030, 4046, 4488] },
  { id: 3, cat: "sale", tag: "For sale", price: 1390000, title: "Country manor & olive grove", place: "Hill Farm Lane", bed: 6, bath: 5, sq: 4100, pics: [8603, 4029, 4030, 4046] },
  { id: 4, cat: "rent", tag: "To rent", price: 3200, title: "Gated family home", place: "Old Town", bed: 3, bath: 2, sq: 1920, pics: [27773, 4488, 4030, 4029] },
  { id: 5, cat: "new", tag: "New build", price: 690000, title: "New-build townhouse", place: "Westfield", bed: 3, bath: 2, sq: 1650, pics: [24945, 4488, 4029, 4045] },
  { id: 6, cat: "rent", tag: "To rent", price: 4800, title: "Resort-style apartment", place: "Harbourside", bed: 2, bath: 2, sq: 1300, pics: [4045, 4029, 4030, 4046] },
];
const money = (l) => l.cat === "rent" ? `$${l.price.toLocaleString("en-US")} <small>/ month</small>` : `$${l.price.toLocaleString("en-US")}`;

const css = `
:root{--ink:#132036;--gold:#c9a45c;--paper:#f8f5ef}
body{font-family:Outfit;background:var(--paper);color:var(--ink)}
.serif{font-family:"Cormorant Garamond";font-weight:500}
.wrap{max-width:1280px;margin:0 auto;padding:0 32px}
header.nav{position:fixed;inset:0 0 auto;z-index:20;transition:background .3s}header.nav.solid{background:rgba(19,32,54,.96)}
header.nav .wrap{display:flex;justify-content:space-between;align-items:center;height:84px;color:#fff}
.logo{font-family:"Cormorant Garamond";font-size:30px;font-weight:600}.logo b{color:var(--gold);font-weight:600}
.links{display:flex;gap:30px;font-size:15px}.links a:hover{color:var(--gold)}
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--gold);color:var(--ink);padding:14px 24px;border-radius:4px;font-weight:600;font-size:15px;transition:transform .2s,filter .2s}.btn:hover{filter:brightness(1.07);transform:translateY(-1px)}
.btn.dark{background:var(--ink);color:#fff}.btn.line{background:transparent;border:1px solid currentColor}
.burger{display:none;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.4)}
.hero{position:relative;height:100vh;min-height:680px;color:#fff;overflow:hidden}
.hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,18,32,.55),rgba(10,18,32,.15) 40%,rgba(10,18,32,.75))}
.hero .in{position:relative;z-index:2;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:0 20px}
.hero h1{font-family:"Cormorant Garamond";font-weight:500;font-size:clamp(52px,8vw,112px);line-height:.92}
.hero p{font-size:19px;max-width:560px;margin:18px auto 34px;opacity:.9}
.search{background:#fff;color:var(--ink);border-radius:8px;padding:10px;display:grid;grid-template-columns:auto 1.4fr 1fr 1fr auto;gap:0;width:min(1000px,100%);box-shadow:0 30px 60px -25px rgba(0,0,0,.5);text-align:left}
.tabs{display:flex;gap:4px;padding:4px}.tabs button{padding:12px 16px;border-radius:6px;font-weight:600;font-size:14px}.tabs .on{background:var(--ink);color:#fff}
.sf{padding:6px 18px;border-left:1px solid #ece6da}.sf label{display:block;color:#8892a3;font-size:12px}.sf select,.sf input{border:0;outline:0;font-size:16px;width:100%;background:transparent;padding:2px 0}
section{padding:110px 0}
.lb{color:#a8823a;font-size:13px;letter-spacing:.22em;text-transform:uppercase;font-weight:600}
h2{font-family:"Cormorant Garamond";font-weight:500;font-size:clamp(40px,5vw,64px);line-height:1;margin-top:10px}
.hd{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:34px;flex-wrap:wrap}
.chips{display:flex;gap:8px;flex-wrap:wrap}.chips button{border:1px solid #d9cfbd;border-radius:999px;padding:9px 16px;font-size:14px;font-weight:500}.chips .on{background:var(--ink);color:#fff;border-color:var(--ink)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}
.card{background:#fff;border-radius:10px;overflow:hidden;cursor:pointer;transition:transform .3s,box-shadow .3s;box-shadow:0 1px 0 #ece6da}.card:hover{transform:translateY(-4px);box-shadow:0 24px 40px -24px rgba(19,32,54,.35)}
.card .im{height:250px;position:relative;overflow:hidden}.card .im img{width:100%;height:100%;object-fit:cover;transition:transform .6s}.card:hover .im img{transform:scale(1.05)}
.st{position:absolute;left:14px;top:14px;background:var(--ink);color:#fff;font-size:12px;padding:6px 10px;border-radius:4px;letter-spacing:.08em;text-transform:uppercase}
.fav{position:absolute;right:14px;top:14px;width:38px;height:38px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:18px}.fav.on{color:#d14b4b}
.card .b{padding:22px}.pr{font-size:26px;font-weight:600}.pr small{font-size:14px;font-weight:400;color:#6c778a}.card h3{font-size:18px;font-weight:500;margin-top:4px}.card p{color:#6c778a;font-size:14px}
.sp{display:flex;gap:16px;border-top:1px solid #f0ebe1;margin-top:14px;padding-top:12px;font-size:14px;color:#3f4b5f}
.empty{grid-column:1/-1;text-align:center;padding:50px;color:#6c778a}
.tour{background:var(--ink);color:#fff}.tour .wrap{display:grid;grid-template-columns:1.25fr 1fr;gap:60px;align-items:center}
.vbox{position:relative;border-radius:12px;overflow:hidden;aspect-ratio:16/10}.vbox video{width:100%;height:100%;object-fit:cover}
.vbox .badge{position:absolute;left:16px;top:16px;background:rgba(0,0,0,.55);padding:8px 12px;border-radius:6px;font-size:13px;display:flex;gap:8px;align-items:center}.vbox .badge i{width:8px;height:8px;border-radius:50%;background:#e5484d}
.tour p{color:#b8c1d0;font-size:18px;line-height:1.7;margin:20px 0 28px}
.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:30px}.facts div{border:1px solid #2b3a56;border-radius:8px;padding:16px}.facts b{font-family:"Cormorant Garamond";font-size:30px;display:block}.facts small{color:#93a0b6}
.calc .wrap{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
.cbox{background:#fff;border-radius:12px;padding:34px;box-shadow:0 20px 50px -30px rgba(19,32,54,.4)}
.row{margin-bottom:20px}.row label{display:flex;justify-content:space-between;font-size:14px;color:#55607a;margin-bottom:8px}.row b{color:var(--ink)}input[type=range]{width:100%;accent-color:var(--ink)}
.res{background:var(--paper);border-radius:10px;padding:22px;display:flex;justify-content:space-between;align-items:center}.res b{font-family:"Cormorant Garamond";font-size:44px}
.val .wrap{background:url(${img(8603)}) center/cover;border-radius:14px;padding:80px;display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;position:relative;overflow:hidden;color:#fff}
.val .wrap:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(19,32,54,.85),rgba(19,32,54,.35))}.val .wrap>*{position:relative}
form.f{background:#fff;color:var(--ink);border-radius:10px;padding:26px;display:grid;gap:12px}
.f input,.f select,.f textarea{border:1px solid #e3dccd;border-radius:6px;padding:14px 16px;width:100%;outline:0}.f input:focus,.f select:focus{border-color:var(--ink)}
.ok{background:#eaf6ef;color:#17603a;border-radius:8px;padding:16px;font-size:15px}
.mbox{background:#fff;border-radius:14px;max-width:1000px;width:100%;max-height:92vh;overflow:auto;display:grid;grid-template-columns:1.3fr 1fr}
.gal .main{aspect-ratio:4/3;object-fit:cover;width:100%}.thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px}.thumbs img{aspect-ratio:4/3;object-fit:cover;cursor:pointer;opacity:.7;border-radius:4px}.thumbs img.on{opacity:1;outline:2px solid var(--gold)}
.mi{padding:30px;position:relative}.x{position:absolute;right:16px;top:12px;font-size:28px}
footer{background:#0d1626;color:#9aa6ba;padding:70px 0 40px;font-size:14px}footer .wrap{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:30px}footer h5{color:#fff;font-size:14px;margin-bottom:12px}footer p{line-height:1.9}
.mnav{display:none}
@media(max-width:820px){.wrap{padding:0 18px}.links,.nav .btn{display:none}.burger{display:grid;place-items:center;color:#fff}
body.menu-open .mnav{display:flex;position:fixed;inset:84px 0 0;z-index:19;background:var(--ink);flex-direction:column;gap:22px;padding:30px;font-size:24px;color:#fff}
.search{grid-template-columns:1fr}.sf{border-left:0;border-top:1px solid #ece6da;padding:10px}.grid,.tour .wrap,.calc .wrap,.val .wrap,.mbox,footer .wrap{grid-template-columns:1fr}.val .wrap{padding:30px}section{padding:70px 0}.facts{grid-template-columns:repeat(3,1fr)}}
`;

const card = (l) => `<article class="card rv" data-cat="${l.cat}" data-price="${l.price}" data-bed="${l.bed}" data-open="m${l.id}"><div class="im"><img src="${img(l.pics[0])}" alt="${l.title}" loading="lazy"><span class="st">${l.tag}</span><button class="fav" data-fav aria-label="Save">♡</button></div>
<div class="b"><div class="pr">${money(l)}</div><h3>${l.title}</h3><p>${l.place}</p><div class="sp"><span>${l.bed} bed</span><span>${l.bath} bath</span><span>${l.sq.toLocaleString("en-US")} sq ft</span></div></div></article>`;
const modal = (l) => `<div class="modal" id="m${l.id}"><div class="mbox"><div class="gal"><img class="main" src="${img(l.pics[0])}" alt="${l.title}"><div class="thumbs">${l.pics.map((p, i) => `<img src="${img(p)}" data-thumb class="${i ? "" : "on"}" alt="">`).join("")}</div></div>
<div class="mi"><button class="x" data-close aria-label="Close">×</button><span class="lb">${l.tag} · ${l.place}</span><h2 style="font-size:40px">${l.title}</h2><div class="pr" style="margin:12px 0">${money(l)}</div>
<div class="sp" style="border:0;padding:0;margin-bottom:18px"><span>${l.bed} bed</span><span>${l.bath} bath</span><span>${l.sq.toLocaleString("en-US")} sq ft</span></div>
<p style="color:#55607a;line-height:1.7;margin-bottom:20px">Light-filled rooms, generous outdoor space and a short walk to the harbour. Ask for the full floor plan and energy report.</p>
<form class="f" data-demo style="padding:0"><div data-hide-on-ok style="display:grid;gap:10px"><select required><option value="">Choose a viewing time</option><option>Sat 10:00</option><option>Sat 11:30</option><option>Mon 17:30</option></select><input required placeholder="Your name"><input required type="email" placeholder="Email"><button class="btn dark" style="justify-content:center">Book a viewing</button></div>
<div class="ok" hidden>✓ Viewing requested — reference <b data-ref></b>. (Sample site: no request was sent.)</div></form></div></div></div>`;

writeSite({
  id: "harbor-estates", title: "Harbor Estates", fonts: ["cormorant-garamond", "outfit"], css, body: `
<header class="nav" id="nav"><div class="wrap"><a class="logo" href="#top">Harbor <b>Estates</b></a><nav class="links"><a href="#homes">Buy</a><a href="#homes" data-quick="rent">Rent</a><a href="#tour">Video tours</a><a href="#calc">Mortgages</a><a href="#val">Sell</a></nav><a class="btn" href="#val">Book a valuation</a><button class="burger" data-menu aria-label="Menu">☰</button></div></header>
<nav class="mnav"><a href="#homes">Buy</a><a href="#homes">Rent</a><a href="#tour">Video tours</a><a href="#calc">Mortgages</a><a href="#val">Sell</a></nav>
<section class="hero" id="top" style="padding:0">${video(24945)}<div class="in"><h1>Find the home<br>that fits your life.</h1><p>Coastal and countryside homes, with local agents who know every street.</p>
<form class="search" id="search"><div class="tabs"><button type="button" class="on" data-mode="sale">Buy</button><button type="button" data-mode="rent">Rent</button></div>
<div class="sf"><label>Location</label><select id="loc"><option value="">Anywhere</option><option>Harbourside</option><option>Cliff Road</option><option>Old Town</option><option>Westfield</option><option>Hill Farm Lane</option></select></div>
<div class="sf"><label>Max price</label><select id="max"><option value="0">Any</option><option value="700000">$700k</option><option value="900000">$900k</option><option value="1200000">$1.2m</option><option value="5000">$5,000 / mo</option></select></div>
<div class="sf"><label>Bedrooms</label><select id="beds"><option value="0">Any</option><option value="2">2+</option><option value="3">3+</option><option value="4">4+</option></select></div><button class="btn" style="justify-content:center">Search</button></form></div></section>
<section id="homes"><div class="wrap"><div class="hd"><div><div class="lb">Homes this week</div><h2>Featured homes</h2></div><div class="chips" id="chips"><button class="on" data-c="all">All</button><button data-c="sale">For sale</button><button data-c="rent">To rent</button><button data-c="new">New build</button></div></div>
<div class="grid" id="grid">${L.map(card).join("")}<div class="empty" id="empty" hidden>No homes match — try widening your search.</div></div></div></section>
<section class="tour" id="tour"><div class="wrap"><div class="vbox">${video(47286)}<span class="badge"><i></i>Video tour · 4K walkthrough</span></div>
<div><div class="lb">Property of the month</div><h2>The Garden Villa, Harbourside</h2><p>Walk through the garden, pool terrace and open-plan living space before you visit. Every featured home comes with a filmed tour.</p>
<div class="facts"><div><b>4</b><small>Bedrooms</small></div><div><b>3</b><small>Bathrooms</small></div><div><b>0.4</b><small>Acres</small></div></div><button class="btn" data-open="m1">See details & book</button></div></div></section>
<section class="calc" id="calc"><div class="wrap"><div><div class="lb">Plan your budget</div><h2>Mortgage calculator</h2><p style="color:#55607a;font-size:18px;line-height:1.7;margin-top:18px">Move the sliders to estimate a monthly repayment. Figures are illustrative — speak to an adviser for a real quote.</p></div>
<div class="cbox"><div class="row"><label>Property price <b id="pv"></b></label><input type="range" id="price" min="200000" max="2000000" step="5000" value="845000"></div>
<div class="row"><label>Deposit <b id="dv"></b></label><input type="range" id="dep" min="5" max="50" value="20"></div>
<div class="row"><label>Interest rate <b id="rv"></b></label><input type="range" id="rate" min="1" max="9" step=".1" value="4.5"></div>
<div class="row"><label>Term <b id="tv"></b></label><input type="range" id="term" min="10" max="35" value="25"></div>
<div class="res"><span>Estimated monthly payment</span><b id="pay"></b></div></div></div></section>
<section class="val" id="val"><div class="wrap"><div><div class="lb" style="color:#e8cd94">Selling?</div><h2>What's your home worth?</h2><p style="font-size:18px;line-height:1.7;margin-top:16px;opacity:.9">Get a free, no-obligation valuation from a local agent within 48 hours.</p></div>
<form class="f" data-demo><div data-hide-on-ok style="display:grid;gap:12px"><input required placeholder="Property address"><select required><option value="">Bedrooms</option><option>1–2</option><option>3</option><option>4</option><option>5+</option></select><input required type="email" placeholder="Your email"><button class="btn dark" style="justify-content:center">Request valuation</button></div>
<div class="ok" hidden>✓ Thanks! A local agent would call you within 48 hours. Reference <b data-ref></b>. (Sample site: nothing was sent.)</div></form></div></section>
<footer><div class="wrap"><div><div class="logo" style="color:#fff">Harbor <b>Estates</b></div><p style="margin-top:12px;max-width:320px">A fictional estate agency — sample website designed and built by Jaslinda Agency. Listings and prices are illustrative.</p></div>
<div><h5>Buy & rent</h5><p>Homes for sale<br>Homes to rent<br>New builds<br>Video tours</p></div><div><h5>Sell</h5><p>Free valuation<br>Our fees<br>Selling guide</p></div><div><h5>Contact</h5><p>hello@harbor.example<br>12 Quay Street</p></div></div></footer>
${L.map(modal).join("")}`,
  script: `
const nav=document.getElementById("nav");addEventListener("scroll",()=>nav.classList.toggle("solid",scrollY>60));
let cat="all",mode="";const cards=[...document.querySelectorAll(".card")];
function apply(){const loc=document.getElementById("loc").value,max=+document.getElementById("max").value,beds=+document.getElementById("beds").value;let n=0;
cards.forEach(c=>{const p=+c.dataset.price,b=+c.dataset.bed,place=c.querySelector("p").textContent;const ok=(cat==="all"||c.dataset.cat===cat)&&(!mode||(mode==="rent"?c.dataset.cat==="rent":c.dataset.cat!=="rent"))&&(!loc||place===loc)&&(!max||p<=max)&&(!beds||b>=beds);c.style.display=ok?"":"none";if(ok)n++;});
document.getElementById("empty").hidden=n>0;}
document.getElementById("chips").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;cat=b.dataset.c;mode="";document.querySelectorAll("#chips button").forEach(x=>x.classList.toggle("on",x===b));apply();});
document.querySelectorAll(".tabs button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("on",x===b));mode=b.dataset.mode;}));
document.getElementById("search").addEventListener("submit",e=>{e.preventDefault();if(!mode)mode="sale";cat="all";document.querySelectorAll("#chips button").forEach((x,i)=>x.classList.toggle("on",i===0));apply();document.getElementById("homes").scrollIntoView({behavior:"smooth"});});
document.addEventListener("click",e=>{const f=e.target.closest("[data-fav]");if(f){e.stopPropagation();f.classList.toggle("on");f.textContent=f.classList.contains("on")?"♥":"♡";}
const t=e.target.closest("[data-thumb]");if(t){const g=t.closest(".gal");g.querySelector(".main").src=t.src;g.querySelectorAll("[data-thumb]").forEach(x=>x.classList.toggle("on",x===t));}},true);
const $=id=>document.getElementById(id),fmt=v=>"$"+Math.round(v).toLocaleString("en-US");
function calc(){const P=+$("price").value,d=+$("dep").value,r=+$("rate").value/1200,n=+$("term").value*12,L=P*(1-d/100);const m=r?L*r/(1-Math.pow(1+r,-n)):L/n;
$("pv").textContent=fmt(P);$("dv").textContent=d+"% · "+fmt(P*d/100);$("rv").textContent=(+$("rate").value).toFixed(1)+"%";$("tv").textContent=$("term").value+" years";$("pay").textContent=fmt(m);}
["price","dep","rate","term"].forEach(i=>$(i).addEventListener("input",calc));calc();`,
});
console.log("live harbor-estates");
