import { writeSite, img, video } from "../livekit.mjs";

const SERV = [["Check-up & clean", "45 min", 85, "🦷"], ["Teeth whitening", "60 min", 290, "✨"], ["Invisible aligners", "Consultation", 0, "😁"], ["Children's dentistry", "30 min", 0, "🧸"], ["Emergency appointment", "Same day", 95, "🚑"], ["Implants", "Consultation", 0, "🔩"]];
const css = `
:root{--ink:#10243b;--blue:#2c6bed;--mint:#e6f3f0;--bg:#fbfcfd}
body{font-family:Lexend;background:var(--bg);color:var(--ink)}.wrap{max-width:1200px;margin:0 auto;padding:0 26px}
header{background:#fff;border-bottom:1px solid #eef1f5;position:sticky;top:0;z-index:20}header .wrap{height:78px;display:flex;align-items:center;justify-content:space-between}.logo{font-weight:600;font-size:22px}.logo span{color:var(--blue)}
.nl{display:flex;gap:26px;font-size:15px;color:#41536a}.burger{display:none;font-size:24px}
.btn{display:inline-block;background:var(--blue);color:#fff;padding:14px 24px;border-radius:10px;font-weight:500;transition:.2s}.btn:hover{background:#1f58d0}.btn.l{background:#fff;color:var(--ink);border:1px solid #dbe2ec}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center;padding:70px 0 90px}.hero h1{font-size:clamp(44px,5.6vw,72px);line-height:1.02;font-weight:600;letter-spacing:-.02em}.hero h1 span{color:var(--blue)}
.hero p{font-size:19px;color:#4c5e74;line-height:1.7;margin:20px 0 30px}.hv{position:relative;border-radius:26px;overflow:hidden;height:560px}.hv video{width:100%;height:100%;object-fit:cover}
.chip{position:absolute;background:#fff;border-radius:14px;padding:14px 18px;box-shadow:0 20px 40px -20px rgba(16,36,59,.35);font-size:14px}.chip b{display:block;font-size:16px}
.pills{display:flex;gap:18px;flex-wrap:wrap;margin-top:30px;font-size:14px;color:#41536a}
section{padding:90px 0}.k{color:var(--blue);font-weight:600;font-size:14px}h2{font-size:clamp(36px,4.5vw,54px);font-weight:600;letter-spacing:-.02em;margin:8px 0 30px;line-height:1.05}
.sv{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.sv article{background:#fff;border:1px solid #eef1f5;border-radius:18px;padding:26px;transition:.2s}.sv article:hover{border-color:var(--blue);transform:translateY(-3px)}.sv i{font-style:normal;font-size:30px}.sv h3{font-weight:600;margin:12px 0 6px}.sv p{color:#5b6c80;font-size:15px}
.team{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.team figure img{height:300px;width:100%;object-fit:cover;border-radius:16px}.team figcaption{margin-top:10px;font-weight:500}.team small{display:block;color:#6b7b8f;font-weight:400}
.bw{background:var(--mint)}.wiz{background:#fff;border-radius:22px;padding:36px;max-width:860px;margin:0 auto;box-shadow:0 30px 60px -40px rgba(16,36,59,.35)}
.prog{display:flex;gap:8px;margin-bottom:26px}.prog i{flex:1;height:6px;border-radius:9px;background:#e6ebf2}.prog i.on{background:var(--blue)}
.opts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.opts button{border:1px solid #dbe2ec;border-radius:12px;padding:16px;text-align:left;font-size:15px}.opts button.on{border-color:var(--blue);background:#eef3ff}
.days{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin-bottom:16px}.days button{border:1px solid #dbe2ec;border-radius:12px;padding:12px 0;font-size:13px}.days button b{display:block;font-size:20px}.days button.on{background:var(--blue);color:#fff;border-color:var(--blue)}.days button:disabled{opacity:.35}
.times{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}.times button{border:1px solid #dbe2ec;border-radius:10px;padding:10px 0}.times button.on{background:var(--ink);color:#fff}
.wiz input{width:100%;border:1px solid #dbe2ec;border-radius:10px;padding:14px;margin-bottom:10px}.nav2{display:flex;justify-content:space-between;margin-top:26px}
.ok{background:#e6f6ee;color:#155c3a;border-radius:14px;padding:22px;line-height:1.7}
.faq .qa{border-bottom:1px solid #e6ebf2}.qa button{width:100%;text-align:left;padding:20px 0;font-size:18px;font-weight:500}.qa p{display:none;padding-bottom:20px;color:#5b6c80;line-height:1.7}.qa.open p{display:block}
footer{background:var(--ink);color:#9fb0c4;padding:56px 0;font-size:14px}footer .wrap{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}
.mnav{display:none}
@media(max-width:860px){.nl,header .btn{display:none}.burger{display:block}body.menu-open .mnav{display:flex;flex-direction:column;gap:18px;position:fixed;inset:78px 0 0;z-index:19;background:#fff;padding:30px;font-size:22px}
.hero,.sv,.team{grid-template-columns:1fr}.hv{height:380px}.team{grid-template-columns:1fr 1fr}.team figure img{height:200px}.opts{grid-template-columns:1fr 1fr}.days{grid-template-columns:repeat(4,1fr)}.times{grid-template-columns:repeat(3,1fr)}.wiz{padding:22px}section{padding:60px 0}}
`;
writeSite({
  id: "halden-dental", title: "Halden Dental", fonts: ["lexend"], css, body: `
<header><div class="wrap"><a class="logo" href="#top">halden<span>.</span>dental</a><nav class="nl"><a href="#services">Treatments</a><a href="#team">Our team</a><a href="#faq">Prices & FAQ</a><a href="#book">Book</a></nav><a class="btn" href="#book">Book online</a><button class="burger" data-menu aria-label="Menu">☰</button></div></header>
<nav class="mnav"><a href="#services">Treatments</a><a href="#team">Our team</a><a href="#faq">Prices & FAQ</a><a href="#book">Book online</a></nav>
<div class="wrap hero" id="top"><div><h1>Calm, modern dentistry for the <span>whole family.</span></h1><p>Book a check-up in under a minute. Evening and Saturday appointments, and same-day emergency slots.</p><a class="btn" href="#book">Book an appointment</a> &nbsp; <a class="btn l" href="#services">Treatments & prices</a>
<div class="pills"><span>✓ New patients welcome</span><span>✓ Payment plans</span><span>✓ Nervous-patient friendly</span></div></div>
<div class="hv">${video(8975)}<div class="chip" style="left:18px;bottom:18px"><b>Next available</b>Tomorrow · 08:30</div><div class="chip" style="right:18px;top:18px"><b>Open late</b>Tue & Thu until 8pm</div></div></div>
<section id="services" style="background:#fff"><div class="wrap"><div class="k">Treatments</div><h2>Everything under one roof</h2><div class="sv">${SERV.map(([n, t, p, i]) => `<article class="rv"><i>${i}</i><h3>${n}</h3><p>${t} · ${p ? "from £" + p : "free consultation"}</p></article>`).join("")}</div></div></section>
<section id="team"><div class="wrap"><div class="k">Our clinic</div><h2>Gentle care, modern kit</h2><div class="team">
<figure class="rv"><img src="${img(6428)}" alt="Dentist treating a patient"><figcaption>General dentistry<small>Check-ups and fillings</small></figcaption></figure>
<figure class="rv"><img src="${img(36556)}" alt="Child patient"><figcaption>Children's dentistry<small>Fun, friendly visits</small></figcaption></figure>
<figure class="rv"><img src="${img(9027)}" alt="Digital x-ray"><figcaption>Digital x-rays<small>Low-dose imaging</small></figcaption></figure>
<figure class="rv"><img src="${img(12139)}" alt="Hygienist"><figcaption>Hygiene<small>Deep clean & polish</small></figcaption></figure></div></div></section>
<section class="bw" id="book"><div class="wrap"><div style="text-align:center"><div class="k">Online booking</div><h2>Book in three steps</h2></div>
<div class="wiz"><div class="prog"><i class="on"></i><i></i><i></i></div>
<div data-step="1"><h3 style="margin-bottom:14px">1. What do you need?</h3><div class="opts" id="svc">${SERV.map(([n]) => `<button type="button">${n}</button>`).join("")}</div></div>
<div data-step="2" hidden><h3 style="margin-bottom:14px">2. Pick a day and time</h3><div class="days" id="days"></div><div class="times" id="times"></div></div>
<div data-step="3" hidden><h3 style="margin-bottom:14px">3. Your details</h3><form data-demo id="f3"><div data-hide-on-ok><p id="pick" style="margin-bottom:14px;color:#41536a"></p><input required placeholder="Full name"><input required type="email" placeholder="Email"><input placeholder="Phone"><label style="font-size:14px;color:#5b6c80;display:flex;gap:8px;margin:6px 0 16px"><input type="checkbox" style="width:auto;margin:0"> I'm a new patient</label><button class="btn">Confirm appointment</button></div>
<div class="ok" hidden>✓ <b>Appointment requested.</b><br>Reference <b data-ref></b> — a reminder email and text would be sent automatically 24 hours before.<br><small>Sample site: no appointment was booked.</small></div></form></div>
<div class="nav2"><button class="btn l" id="back" hidden>← Back</button><span></span><button class="btn" id="next" disabled>Continue →</button></div></div></div></section>
<section id="faq"><div class="wrap faq" style="max-width:820px"><div class="k">FAQ</div><h2>Prices & questions</h2>
${[["Do you take new patients?", "Yes — book any 'check-up & clean' slot and tick 'new patient'."], ["Can I spread the cost?", "Treatments over £500 can be paid over 6–12 months, interest-free."], ["I'm nervous about the dentist.", "Tell us when you book. We'll give you a longer slot and explain every step first."], ["What if I'm in pain?", "We keep same-day emergency slots every morning. Book online or call before 9am."]].map(([q, a]) => `<div class="qa"><button data-acc>${q}</button><p>${a}</p></div>`).join("")}</div></section>
<footer><div class="wrap"><span>halden.dental — a fictional clinic. Sample website designed and built by Jaslinda Agency.</span><span>Mon–Sat · hello@halden.example</span></div></footer>`,
  script: `
const $=id=>document.getElementById(id);let step=1,svc="",day="",time="";
function show(){document.querySelectorAll("[data-step]").forEach(s=>s.hidden=+s.dataset.step!==step);document.querySelectorAll(".prog i").forEach((p,i)=>p.classList.toggle("on",i<step));
$("back").hidden=step===1;$("next").hidden=step===3;$("next").disabled=step===1?!svc:!(day&&time);if(step===3)$("pick").innerHTML="<b>"+svc+"</b> · "+day+" at "+time;}
$("svc").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;svc=b.textContent;[...$("svc").children].forEach(x=>x.classList.toggle("on",x===b));show();});
const DN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];let h="";for(let i=1;i<=7;i++){const d=new Date();d.setDate(d.getDate()+i);h+='<button type="button" '+(d.getDay()===0?"disabled":"")+' data-day="'+DN[d.getDay()]+" "+d.getDate()+'">'+DN[d.getDay()]+"<b>"+d.getDate()+"</b></button>";}$("days").innerHTML=h;
$("days").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;day=b.dataset.day;time="";[...$("days").children].forEach(x=>x.classList.toggle("on",x===b));
const s=b.dataset.day.length;$("times").innerHTML=["08:30","09:15","10:00","11:30","13:45","14:30","15:15","16:00","17:30","18:15","19:00","19:30"].filter((t,i)=>(i+s)%3).map(t=>'<button type="button">'+t+"</button>").join("");show();});
$("times").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;time=b.textContent;[...$("times").children].forEach(x=>x.classList.toggle("on",x===b));show();});
$("next").onclick=()=>{step++;show();};$("back").onclick=()=>{step--;show();};show();`,
});
console.log("live halden-dental");
