import { writeSite, img, video } from "../livekit.mjs";

const ROOMS = [
  { id: "garden", name: "Garden Room", rate: 180, size: 28, guests: 2, pic: 4019, note: "Garden view · queen bed · breakfast table" },
  { id: "sea", name: "Sea-View Double", rate: 240, size: 32, guests: 2, pic: 4029, note: "Private balcony · king bed · sea view" },
  { id: "terrace", name: "Terrace Suite", rate: 320, size: 45, guests: 3, pic: 4047, note: "Sun terrace · lounge area · rain shower" },
  { id: "family", name: "Family Loft", rate: 390, size: 60, guests: 4, pic: 4198, note: "Two rooms · sofa bed · kitchenette" },
];

const css = `
:root{--sand:#f5efe6;--ink:#1f2a2b;--sea:#1f6f78;--clay:#c8754d}
body{font-family:"DM Sans";background:var(--sand);color:var(--ink)}
.wrap{max-width:1240px;margin:0 auto;padding:0 28px}
.serif,h1,h2,h3{font-family:Fraunces;font-weight:400}
header{position:absolute;inset:0 0 auto;z-index:10;color:#fff}header .wrap{display:flex;align-items:center;justify-content:space-between;height:90px}
.logo{font-family:Fraunces;font-size:28px;letter-spacing:.02em}.logo i{font-style:italic;color:#f3c9a6}
.nl{display:flex;gap:28px;font-size:15px}.burger{display:none;font-size:26px;color:#fff}
.btn{display:inline-block;background:var(--clay);color:#fff;padding:15px 26px;border-radius:999px;font-weight:600;font-size:15px;transition:.2s}.btn:hover{background:#b6633d}
.btn.ghost{background:transparent;border:1px solid currentColor}
.hero{height:100vh;min-height:700px;position:relative;color:#fff;overflow:hidden}.hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0) 40%,rgba(0,0,0,.55))}
.hero .t{position:absolute;z-index:2;left:0;right:0;bottom:170px;text-align:center}
.hero h1{font-size:clamp(56px,9vw,128px);line-height:.9;letter-spacing:-.02em}.hero h1 em{color:#f3c9a6}
.hero p{font-size:19px;margin-top:16px;opacity:.92}
.book{position:absolute;z-index:3;left:50%;bottom:44px;transform:translateX(-50%);width:min(1000px,calc(100% - 40px));background:#fff;color:var(--ink);border-radius:18px;display:grid;grid-template-columns:repeat(3,1fr) auto;padding:10px;box-shadow:0 30px 60px -30px rgba(0,0,0,.6)}
.book .f{padding:8px 18px;border-right:1px solid #eee3d6}.book label{display:block;font-size:12px;color:#8b8075;letter-spacing:.08em;text-transform:uppercase}.book input,.book select{border:0;outline:0;font-size:17px;width:100%;background:none;padding-top:2px}
section{padding:110px 0}.k{font-size:13px;letter-spacing:.24em;text-transform:uppercase;color:var(--clay);font-weight:600}
h2{font-size:clamp(40px,5vw,66px);line-height:1;margin:12px 0 18px}h2 em{color:var(--sea)}
.intro{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}.intro p{font-size:19px;line-height:1.75;color:#4e5656}
.stack{position:relative;height:560px}.stack img{position:absolute;object-fit:cover;border-radius:14px}.stack img:nth-child(1){left:0;top:0;width:68%;height:78%}.stack img:nth-child(2){right:0;bottom:0;width:52%;height:56%;border:8px solid var(--sand)}
.summary{display:flex;gap:12px;flex-wrap:wrap;align-items:center;background:#fff;border-radius:12px;padding:16px 20px;margin-bottom:26px;font-size:15px}.summary b{color:var(--sea)}
.rooms{display:grid;grid-template-columns:repeat(2,1fr);gap:28px}
.room{background:#fff;border-radius:16px;overflow:hidden;display:grid;grid-template-rows:280px auto;transition:.3s}.room:hover{transform:translateY(-4px);box-shadow:0 30px 50px -35px rgba(0,0,0,.4)}
.room img{width:100%;height:100%;object-fit:cover}.room .b{padding:26px;display:grid;gap:8px}.room h3{font-size:30px}.room .m{color:#7a7168;font-size:15px}
.room .row{display:flex;justify-content:space-between;align-items:end;margin-top:10px;border-top:1px solid #f0e8dd;padding-top:16px}.room .p{font-size:15px;color:#7a7168}.room .p b{font-family:Fraunces;font-size:32px;color:var(--ink);font-weight:400}
.room.off{opacity:.45}.room.off .btn{pointer-events:none;background:#bbb}
.pool{position:relative;height:620px;color:#fff;display:flex;align-items:flex-end}.pool img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.pool:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.65),transparent 60%)}.pool .wrap{position:relative;z-index:2;padding-bottom:70px;width:100%}.pool p{max-width:520px;font-size:18px;opacity:.9}
.exp{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.exp figure{border-radius:14px;overflow:hidden;position:relative;height:420px}.exp img{width:100%;height:100%;object-fit:cover;transition:transform .8s}.exp figure:hover img{transform:scale(1.06)}
.exp figcaption{position:absolute;left:0;right:0;bottom:0;padding:24px;color:#fff;background:linear-gradient(0deg,rgba(0,0,0,.7),transparent)}.exp figcaption b{font-family:Fraunces;font-weight:400;font-size:26px;display:block}
.faq{max-width:820px}.qa{border-bottom:1px solid #e0d5c6}.qa button{width:100%;text-align:left;padding:22px 0;font-size:19px;display:flex;justify-content:space-between}.qa button:after{content:"+";font-size:24px;color:var(--clay)}.qa.open button:after{content:"–"}
.qa p{display:none;padding:0 0 22px;color:#5c6262;line-height:1.7}.qa.open p{display:block}
.mb{background:#fff;border-radius:18px;max-width:560px;width:100%;padding:34px;position:relative;max-height:92vh;overflow:auto}.x{position:absolute;right:18px;top:12px;font-size:30px}
.mb form{display:grid;gap:12px;margin-top:16px}.mb input,.mb select{border:1px solid #e4d9ca;border-radius:10px;padding:14px;width:100%}
.line{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px dashed #e4d9ca;font-size:15px}.line.t{font-weight:700;border:0;font-size:18px}
.ok{background:#e8f3f1;color:#1f5a52;border-radius:10px;padding:16px;line-height:1.6}
footer{background:#1f2a2b;color:#b8bcb8;padding:70px 0 40px}footer .wrap{display:flex;justify-content:space-between;gap:30px;flex-wrap:wrap}footer p{line-height:1.9;font-size:14px}
.mnav{display:none}
@media(max-width:860px){.nl,header .btn{display:none}.burger{display:block}body.menu-open .mnav{display:flex;flex-direction:column;gap:20px;position:fixed;inset:0;z-index:9;background:var(--ink);color:#fff;padding:120px 30px;font-size:26px;font-family:Fraunces}
.hero .t{bottom:330px}.book{grid-template-columns:1fr 1fr;bottom:20px}.book .f{border:0;border-bottom:1px solid #eee3d6}.book .btn{grid-column:1/-1;text-align:center;margin-top:6px}
.intro,.rooms,.exp{grid-template-columns:1fr}.stack{height:400px}section{padding:70px 0}.pool{height:480px}.exp figure{height:320px}}
`;

writeSite({
  id: "casa-lumen", title: "Casa Lumen", fonts: ["fraunces", "dm-sans"], css, body: `
<header><div class="wrap"><a class="logo" href="#top">Casa <i>Lumen</i></a><nav class="nl"><a href="#stay">Stay</a><a href="#rooms">Rooms</a><a href="#pool">Pool & spa</a><a href="#exp">Experiences</a><a href="#faq">FAQ</a></nav><a class="btn" href="#rooms">Book direct</a><button class="burger" data-menu aria-label="Menu">☰</button></div></header>
<nav class="mnav"><a href="#stay">Stay</a><a href="#rooms">Rooms</a><a href="#pool">Pool & spa</a><a href="#exp">Experiences</a><a href="#faq">FAQ</a></nav>
<section class="hero" id="top" style="padding:0">${video(2890)}<div class="t"><h1>Slow days,<br><em>island light.</em></h1><p>A 14-room boutique hotel on the water's edge.</p></div>
<form class="book" id="book"><div class="f"><label>Check in</label><input type="date" id="ci" required></div><div class="f"><label>Check out</label><input type="date" id="co" required></div>
<div class="f"><label>Guests</label><select id="gu"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></div><button class="btn">Check availability</button></form></section>
<section id="stay"><div class="wrap intro"><div><div class="k">Welcome</div><h2>Barefoot luxury, <em>done quietly.</em></h2><p>Fourteen rooms, one long pool, and a kitchen that cooks what the boats bring in. Book direct for the best rate, free late check-out and a welcome drink on the terrace.</p><p style="margin-top:26px"><a class="btn ghost" href="#rooms" style="color:var(--clay)">See rooms & rates</a></p></div>
<div class="stack rv"><img src="${img(4047)}" alt="Suite"><img src="${img(2597)}" alt="Lane with café tables"></div></div></section>
<section id="rooms" style="background:#efe6d8"><div class="wrap"><div class="k">Rooms & rates</div><h2>Choose your <em>room.</em></h2>
<div class="summary" id="sum">Pick your dates above to see the total for your stay.</div>
<div class="rooms">${ROOMS.map((r) => `<article class="room rv" data-room="${r.id}" data-rate="${r.rate}" data-max="${r.guests}"><img src="${img(r.pic)}" alt="${r.name}"><div class="b"><h3>${r.name}</h3><div class="m">${r.note} · ${r.size} m² · up to ${r.guests} guests</div>
<div class="row"><div class="p">from <b>€${r.rate}</b> / night<br><span class="tot"></span></div><button class="btn" data-pick="${r.id}">Select</button></div></div></article>`).join("")}</div></div></section>
<section class="pool" id="pool" style="padding:0"><img src="${img(6837)}" alt="Indoor pool"><div class="wrap"><div class="k" style="color:#f3c9a6">Pool & spa</div><h2>Swim before breakfast.</h2><p>A heated indoor pool, two treatment rooms and a sauna — free for hotel guests from 7am to 10pm.</p></div></section>
<section id="exp"><div class="wrap"><div class="k">Experiences</div><h2>Things to do <em>nearby.</em></h2><div class="exp">
<figure class="rv"><img src="${img(2890)}" alt=""><figcaption><b>Island boat trip</b>Half-day · from €45</figcaption></figure>
<figure class="rv"><img src="${img(2597)}" alt=""><figcaption><b>Old-town food walk</b>3 hours · from €35</figcaption></figure>
<figure class="rv"><img src="${img(34613)}" alt=""><figcaption><b>Spa evening</b>90 minutes · from €60</figcaption></figure></div></div></section>
<section id="faq" style="padding-top:0"><div class="wrap faq"><div class="k">Good to know</div><h2>Questions</h2>
${[["What time is check-in?", "Rooms are ready from 3pm. Check-out is 11am — book direct and it's 1pm, free."], ["Is breakfast included?", "Yes, every rate includes breakfast on the terrace from 7.30 to 10.30."], ["Can I cancel?", "Flexible rates can be cancelled free up to 7 days before arrival."], ["Do you have parking?", "There are 8 free spaces behind the hotel — first come, first served."]].map(([q, a]) => `<div class="qa"><button data-acc>${q}</button><p>${a}</p></div>`).join("")}</div></section>
<footer><div class="wrap"><div><div class="logo" style="color:#fff">Casa <i>Lumen</i></div><p style="max-width:360px;margin-top:10px">A fictional boutique hotel — a sample website designed and built by Jaslinda Agency. Rates and availability are illustrative.</p></div><p>Rooms<br>Pool & spa<br>Experiences</p><p>stay@casalumen.example<br>Harbour Lane 4</p></div></footer>
<div class="modal" id="bm"><div class="mb"><button class="x" data-close aria-label="Close">×</button><div class="k">Book direct</div><h2 style="font-size:40px" id="bt">Room</h2><div id="lines"></div>
<form data-demo><div data-hide-on-ok style="display:grid;gap:12px"><input required placeholder="Full name"><input required type="email" placeholder="Email"><select><option>No extras</option><option>Airport transfer (+€40)</option><option>Spa evening (+€60)</option></select><button class="btn">Confirm booking</button></div>
<div class="ok" hidden>✓ Booking confirmed — reference <b data-ref></b>.<br>This is a sample site, so no booking or payment was made.</div></form></div></div>`,
  script: `
const $=id=>document.getElementById(id),d=n=>{const x=new Date();x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
$("ci").value=d(14);$("co").value=d(18);$("ci").min=d(0);
let nights=4,guests=2;
function update(){nights=Math.max(1,Math.round((new Date($("co").value)-new Date($("ci").value))/864e5)||1);guests=+$("gu").value;
$("sum").innerHTML="<span>📅 <b>"+nights+" night"+(nights>1?"s":"")+"</b></span><span>·</span><span>"+new Date($("ci").value).toDateString()+" → "+new Date($("co").value).toDateString()+"</span><span>·</span><span><b>"+guests+" guest"+(guests>1?"s":"")+"</b></span>";
document.querySelectorAll(".room").forEach(r=>{const ok=+r.dataset.max>=guests;r.classList.toggle("off",!ok);r.querySelector(".tot").textContent=ok?"€"+(r.dataset.rate*nights).toLocaleString()+" total for "+nights+" nights":"Not available for "+guests+" guests";});}
["ci","co","gu"].forEach(i=>$(i).addEventListener("change",update));update();
$("book").addEventListener("submit",e=>{e.preventDefault();update();$("rooms").scrollIntoView({behavior:"smooth"});});
document.addEventListener("click",e=>{const b=e.target.closest("[data-pick]");if(!b)return;const r=b.closest(".room"),rate=+r.dataset.rate,sub=rate*nights,tax=Math.round(sub*.1);
$("bt").textContent=r.querySelector("h3").textContent;$("lines").innerHTML='<div class="line"><span>€'+rate+' × '+nights+' nights</span><span>€'+sub.toLocaleString()+'</span></div><div class="line"><span>Tourist tax & VAT (10%)</span><span>€'+tax+'</span></div><div class="line t"><span>Total</span><span>€'+(sub+tax).toLocaleString()+'</span></div>';
const f=$("bm").querySelector("form");f.querySelector("[data-hide-on-ok]").hidden=false;f.querySelector(".ok").hidden=true;$("bm").classList.add("open");});`,
});
console.log("live casa-lumen");
