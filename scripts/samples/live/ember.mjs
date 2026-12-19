import { writeSite, img, video } from "../livekit.mjs";

const MENU = {
  starters: [["Charred flatbread", "whipped feta, chilli honey, herbs", 9], ["Wood-roast peppers", "anchovy, capers, sourdough", 11], ["Burrata", "blood orange, pistachio, basil oil", 13], ["Smoked fish croquettes", "lemon aioli", 10]],
  mains: [["Fire-grilled ribeye", "chimichurri, beef-fat potatoes", 34], ["Half chicken", "piri-piri, charred corn, slaw", 22], ["Whole sea bream", "salsa verde, grilled lemon", 27], ["Ember-roast cauliflower", "tahini, dukkah, pomegranate", 18]],
  desserts: [["Burnt basque cheesecake", "seasonal fruit", 9], ["Dark chocolate pot", "olive oil, sea salt", 8], ["Grilled peaches", "mascarpone, honey", 8]],
  drinks: [["House negroni", "smoked orange", 11], ["Natural wines", "by the glass", 8], ["Craft lager", "local brewery", 6], ["Fresh lemonade", "mint, ginger", 4]],
};
const css = `
:root{--bg:#141110;--ink:#f3ebe0;--ember:#e0692e;--muted:#a99b8b}
body{font-family:Manrope;background:var(--bg);color:var(--ink)}
.wrap{max-width:1240px;margin:0 auto;padding:0 28px}h1,h2,h3,.serif{font-family:"DM Serif Display";font-weight:400}
header{position:fixed;inset:0 0 auto;z-index:20;transition:.3s}header.s{background:rgba(20,17,16,.94);backdrop-filter:blur(8px)}header .wrap{height:84px;display:flex;justify-content:space-between;align-items:center}
.logo{font-family:"DM Serif Display";font-size:28px}.logo span{color:var(--ember)}.nl{display:flex;gap:30px;font-size:15px}.nl a:hover{color:var(--ember)}
.btn{display:inline-block;background:var(--ember);color:#160d08;padding:14px 26px;border-radius:999px;font-weight:700;font-size:15px;transition:.2s}.btn:hover{background:#f07a3e}.btn.ghost{background:none;border:1px solid rgba(243,235,224,.4);color:var(--ink)}
.burger{display:none;font-size:26px}
.hero{height:100vh;min-height:680px;position:relative;overflow:hidden;display:flex;align-items:flex-end}.hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.75}
.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,var(--bg),rgba(20,17,16,.2) 50%,rgba(20,17,16,.5))}.hero .wrap{position:relative;z-index:2;padding-bottom:90px;width:100%}
.hero h1{font-size:clamp(64px,10vw,150px);line-height:.88}.hero h1 em{color:var(--ember)}.hero p{font-size:20px;color:#d8cbbb;max-width:520px;margin:22px 0 32px}
.hours{display:flex;gap:28px;margin-top:40px;color:var(--muted);font-size:14px;flex-wrap:wrap}.hours b{color:var(--ink);display:block;font-size:16px}
section{padding:110px 0}.k{color:var(--ember);font-size:13px;letter-spacing:.24em;text-transform:uppercase;font-weight:700}h2{font-size:clamp(44px,6vw,76px);line-height:.95;margin:12px 0 20px}
.story{display:grid;grid-template-columns:1.1fr 1fr;gap:70px;align-items:center}.story p{color:#cbbfb0;font-size:18px;line-height:1.75}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:16px}.duo img{border-radius:14px;height:440px;object-fit:cover;width:100%}.duo img:last-child{margin-top:60px}
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin:30px 0}.tabs button{padding:12px 22px;border-radius:999px;border:1px solid #3a322d;font-weight:600}.tabs .on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.mgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px 60px}.dish{display:flex;justify-content:space-between;gap:20px;padding:20px 0;border-bottom:1px solid #2c2622}.dish h3{font-size:24px}.dish p{color:var(--muted);font-size:15px;margin-top:4px}.dish b{font-family:"DM Serif Display";font-size:24px;font-weight:400;color:var(--ember)}
.film{position:relative;border-radius:18px;overflow:hidden;height:560px}.film video{width:100%;height:100%;object-fit:cover}.film .cap{position:absolute;left:30px;bottom:30px;background:rgba(20,17,16,.75);padding:18px 22px;border-radius:12px;max-width:380px;backdrop-filter:blur(6px)}
.gal{display:grid;grid-template-columns:2fr 1fr 1fr;grid-template-rows:260px 260px;gap:14px}.gal img{width:100%;height:100%;object-fit:cover;border-radius:12px}.gal img:first-child{grid-row:span 2}
.res{display:grid;grid-template-columns:1fr 1.1fr;gap:60px;align-items:start}.panel{background:#1e1916;border:1px solid #2e2723;border-radius:18px;padding:30px}
.panel label{font-size:13px;color:var(--muted);display:block;margin:14px 0 8px}.panel input,.panel select{width:100%;background:#141110;border:1px solid #3a322d;border-radius:10px;padding:14px;color:var(--ink);color-scheme:dark}
.slots{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.slots button{padding:12px 0;border-radius:10px;border:1px solid #3a322d;font-weight:600}.slots button.on{background:var(--ember);color:#160d08;border-color:var(--ember)}.slots button:disabled{opacity:.3;text-decoration:line-through;cursor:not-allowed}
.ok{background:#20301f;color:#bfe6b9;border-radius:12px;padding:18px;margin-top:16px;line-height:1.6}
footer{border-top:1px solid #2c2622;padding:60px 0 40px;color:var(--muted);font-size:14px}footer .wrap{display:flex;justify-content:space-between;flex-wrap:wrap;gap:30px}footer p{line-height:1.9}
.mnav{display:none}
@media(max-width:860px){.nl,header .btn{display:none}.burger{display:block}body.menu-open .mnav{display:flex;flex-direction:column;gap:22px;position:fixed;inset:84px 0 0;z-index:19;background:var(--bg);padding:30px;font-size:28px;font-family:"DM Serif Display"}
.story,.mgrid,.res{grid-template-columns:1fr}.duo img{height:280px}section{padding:70px 0}.gal{grid-template-columns:1fr 1fr;grid-template-rows:200px 200px 200px}.gal img:first-child{grid-column:span 2;grid-row:auto}.film{height:420px}.slots{grid-template-columns:repeat(3,1fr)}}
`;
const pane = (k, hidden) => `<div class="mgrid" data-pane="menu" data-key="${k}" ${hidden ? "hidden" : ""}>${MENU[k].map(([n, d, p]) => `<div class="dish"><div><h3>${n}</h3><p>${d}</p></div><b>£${p}</b></div>`).join("")}</div>`;

writeSite({
  id: "ember-oak", title: "Ember & Oak", fonts: ["dm-serif-display", "manrope"], css, body: `
<header id="hd"><div class="wrap"><a class="logo" href="#top">Ember <span>&</span> Oak</a><nav class="nl"><a href="#story">Story</a><a href="#menu">Menu</a><a href="#kitchen">Kitchen</a><a href="#gallery">Gallery</a><a href="#book">Reserve</a></nav><a class="btn" href="#book">Book a table</a><button class="burger" data-menu aria-label="Menu">☰</button></div></header>
<nav class="mnav"><a href="#story">Story</a><a href="#menu">Menu</a><a href="#kitchen">Kitchen</a><a href="#gallery">Gallery</a><a href="#book">Reserve</a></nav>
<section class="hero" id="top" style="padding:0">${video(47555)}<div class="wrap"><h1>Cooked over<br><em>live fire.</em></h1><p>A neighbourhood grill in the old town. Seasonal plates, wood smoke and natural wine.</p><a class="btn" href="#book">Book a table</a> &nbsp; <a class="btn ghost" href="#menu">View menu</a>
<div class="hours"><div><b>Tue – Thu</b>17:00 – 22:30</div><div><b>Fri – Sat</b>12:00 – 23:30</div><div><b>Sunday</b>12:00 – 18:00</div><div><b>Monday</b>Closed</div></div></div></section>
<section id="story"><div class="wrap story"><div><div class="k">Our story</div><h2>Simple food,<br>honest flame.</h2><p>Everything on the menu touches the fire: steaks over oak, fish in the embers, vegetables blistered on the grill. We buy from small farms and change the menu when the season does.</p></div>
<div class="duo"><img class="rv" src="${img(13261)}" alt="Chef plating"><img class="rv" src="${img(32457)}" alt="Grilled steak and potatoes"></div></div></section>
<section id="menu" style="padding-top:0"><div class="wrap"><div class="k">Menu</div><h2>Tonight's menu</h2>
<div class="tabs">${Object.keys(MENU).map((k, i) => `<button data-tab="${k}" data-group="menu" class="${i ? "" : "on"}">${k[0].toUpperCase() + k.slice(1)}</button>`).join("")}</div>
${Object.keys(MENU).map((k, i) => pane(k, i)).join("")}</div></section>
<section id="kitchen" style="padding-top:0"><div class="wrap"><div class="film">${video(15875)}<div class="cap"><div class="k">Behind the pass</div><p style="margin-top:8px;color:#d8cbbb">Our kitchen team prepping for Saturday service — filmed in-house for our socials.</p></div></div></div></section>
<section id="gallery" style="padding-top:0"><div class="wrap"><div class="k">Gallery</div><h2>The room</h2><div class="gal"><img src="${img(4043)}" alt="Bar"><img src="${img(29050)}" alt="Dining room"><img src="${img(4385)}" alt="Tables"><img src="${img(39535)}" alt="Chef cooking"><img src="${img(47555)}" alt="Pan on flame"></div></div></section>
<section id="book" style="padding-top:0"><div class="wrap res"><div><div class="k">Reservations</div><h2>Book a table</h2><p style="color:#cbbfb0;font-size:18px;line-height:1.75">Choose a date, party size and time. Tables are held for 15 minutes. For groups of 9 or more, call us.</p></div>
<form class="panel" data-demo><div data-hide-on-ok><label>Date</label><input type="date" id="dt" required><label>Guests</label><select id="ps">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option ${n === 2 ? "selected" : ""}>${n}</option>`).join("")}</select>
<label>Time</label><div class="slots" id="slots"></div><label>Name</label><input required placeholder="Your name"><label>Phone</label><input required placeholder="Mobile number"><br><br><button class="btn" style="width:100%" id="go" disabled>Choose a time</button></div>
<div class="ok" hidden>✓ Table booked: <b id="sumr"></b><br>Reference <b data-ref></b>. Sample site — no reservation was made.</div></form></div></section>
<footer><div class="wrap"><div><div class="logo" style="color:var(--ink)">Ember <span style="color:var(--ember)">&</span> Oak</div><p style="max-width:360px;margin-top:10px">A fictional restaurant — sample website designed and built by Jaslinda Agency. Menu and prices are illustrative.</p></div><p>7 Cooper's Yard<br>Old Town<br>hello@emberoak.example</p><p>Instagram<br>Gift cards<br>Private dining</p></div></footer>`,
  script: `
const $=id=>document.getElementById(id);addEventListener("scroll",()=>$("hd").classList.toggle("s",scrollY>40));
const t=new Date();t.setDate(t.getDate()+3);$("dt").value=t.toISOString().slice(0,10);$("dt").min=new Date().toISOString().slice(0,10);
const TIMES=["17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00"];let pick="";
function draw(){const seed=[...$("dt").value+$("ps").value].reduce((a,c)=>a+c.charCodeAt(0),0);pick="";$("go").disabled=true;$("go").textContent="Choose a time";
$("slots").innerHTML=TIMES.map((x,i)=>'<button type="button" '+((seed+i*7)%5===0?"disabled":"")+'>'+x+'</button>').join("");}
$("slots").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;pick=b.textContent;[...$("slots").children].forEach(x=>x.classList.toggle("on",x===b));$("go").disabled=false;$("go").textContent="Book for "+$("ps").value+" at "+pick;
$("sumr").textContent=new Date($("dt").value).toDateString()+", "+pick+", "+$("ps").value+" guests";});
$("dt").addEventListener("change",draw);$("ps").addEventListener("change",draw);draw();`,
});
console.log("live ember-oak");
