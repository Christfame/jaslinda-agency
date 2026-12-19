import { writeSite, img, video } from "../livekit.mjs";

const P = [
  { id: "serum", name: "Glow Serum", sub: "Vitamin C · 30ml", price: 38, c1: "#e9b38f", c2: "#c97a4f", tags: ["dull", "all"] },
  { id: "cream", name: "Cloud Cream", sub: "Ceramide moisturiser · 50ml", price: 32, c1: "#efe3d6", c2: "#d7c2ad", tags: ["dry", "all"] },
  { id: "cleanser", name: "Soft Cleanser", sub: "Gel-to-milk · 150ml", price: 22, c1: "#d9e4dc", c2: "#9fb7a6", tags: ["oily", "all"] },
  { id: "oil", name: "Night Oil", sub: "Squalane + rosehip · 30ml", price: 41, c1: "#f0d18a", c2: "#c7983a", tags: ["dry", "dull"] },
  { id: "spf", name: "Daily SPF 50", sub: "Invisible fluid · 50ml", price: 28, c1: "#f6e9c9", c2: "#e2c98a", tags: ["all"] },
  { id: "clay", name: "Clay Mask", sub: "Pink clay · 75ml", price: 26, c1: "#ecc7c1", c2: "#c98d86", tags: ["oily"] },
];
const bottle = (p) => `<svg viewBox="0 0 200 260" style="width:100%;height:100%"><defs><linearGradient id="g${p.id}" x1="0" x2="1"><stop offset="0" stop-color="${p.c1}"/><stop offset="1" stop-color="${p.c2}"/></linearGradient></defs><ellipse cx="100" cy="246" rx="60" ry="8" fill="#000" opacity=".1"/><rect x="82" y="18" width="36" height="40" rx="6" fill="#2a2522"/><rect x="52" y="56" width="96" height="186" rx="22" fill="url(#g${p.id})"/><rect x="66" y="120" width="68" height="70" rx="4" fill="#fff" opacity=".85"/><text x="100" y="150" text-anchor="middle" font-family="Fraunces" font-size="15" font-weight="600" fill="#2a2522">MARÉ</text><text x="100" y="170" text-anchor="middle" font-family="DM Sans" font-size="7" letter-spacing="2" fill="#2a2522">${p.name.toUpperCase()}</text><rect x="60" y="70" width="8" height="150" rx="4" fill="#fff" opacity=".35"/></svg>`;
const css = `
:root{--bg:#f7f1ea;--ink:#2a2522;--rose:#c46d5e}
body{font-family:"DM Sans";background:var(--bg);color:var(--ink)}.wrap{max-width:1240px;margin:0 auto;padding:0 26px}h1,h2,h3{font-family:Fraunces;font-weight:400}
.bar{background:var(--ink);color:#f7f1ea;text-align:center;font-size:13px;padding:9px;letter-spacing:.06em}
header{position:sticky;top:0;z-index:20;background:rgba(247,241,234,.92);backdrop-filter:blur(8px)}header .wrap{height:74px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center}
.logo{font-family:Fraunces;font-size:30px;letter-spacing:.08em;text-align:center}.nl{display:flex;gap:24px;font-size:15px}.ic{display:flex;justify-content:flex-end;gap:14px}
.cartb{position:relative;font-size:15px;font-weight:600}.cartb i{font-style:normal;background:var(--rose);color:#fff;border-radius:999px;padding:2px 8px;margin-left:6px;font-size:12px}
.btn{display:inline-block;background:var(--ink);color:#fff;padding:15px 26px;border-radius:999px;font-weight:600;font-size:15px;transition:.2s}.btn:hover{background:var(--rose)}.btn.w{background:#fff;color:var(--ink)}
.hero{display:grid;grid-template-columns:1.1fr 1fr;min-height:calc(100vh - 110px)}.hero .t{display:flex;flex-direction:column;justify-content:center;padding:60px 60px 60px max(26px,calc((100vw - 1240px)/2 + 26px))}
.hero h1{font-size:clamp(54px,7vw,104px);line-height:.92}.hero h1 em{color:var(--rose)}.hero p{font-size:19px;color:#6b5f58;max-width:440px;margin:22px 0 32px;line-height:1.7}.hero video{width:100%;height:100%;object-fit:cover;max-height:calc(100vh - 110px)}
section{padding:100px 0}.k{color:var(--rose);font-size:13px;letter-spacing:.22em;text-transform:uppercase;font-weight:700}h2{font-size:clamp(40px,5vw,64px);line-height:1;margin:10px 0 30px}
.hd{display:flex;justify-content:space-between;align-items:end;flex-wrap:wrap;gap:16px}.flt{display:flex;gap:8px;flex-wrap:wrap}.flt button{border:1px solid #dccfc2;padding:9px 16px;border-radius:999px;font-size:14px}.flt .on{background:var(--ink);color:#fff;border-color:var(--ink)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.pc{background:#fff;border-radius:20px;padding:20px;transition:.3s}.pc:hover{transform:translateY(-4px)}.pc .im{height:300px;background:#f1e8de;border-radius:14px;padding:30px 60px}
.pc h3{font-size:24px;margin-top:16px}.pc p{color:#7d716a;font-size:14px}.pc .r{display:flex;justify-content:space-between;align-items:center;margin-top:14px}.pc .r b{font-size:20px}.add{background:var(--ink);color:#fff;border-radius:999px;padding:10px 18px;font-weight:600;font-size:14px}.add.done{background:#4e8a62}
.ritual{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.ritual figure{position:relative;height:460px;border-radius:20px;overflow:hidden}.ritual img{width:100%;height:100%;object-fit:cover}.ritual figcaption{position:absolute;left:20px;bottom:20px;right:20px;background:rgba(247,241,234,.92);border-radius:14px;padding:16px}.ritual b{font-family:Fraunces;font-size:22px;font-weight:400;display:block}
.quiz{background:#efe2d6;border-radius:28px;padding:60px;display:grid;grid-template-columns:1fr 1.2fr;gap:50px;align-items:center}
.qq{background:#fff;border-radius:20px;padding:30px;min-height:330px}.qq .o{display:grid;gap:10px;margin-top:18px}.qq .o button{border:1px solid #e3d6c9;border-radius:12px;padding:15px;text-align:left}.qq .o button:hover{border-color:var(--rose);background:#fbf3ef}
.qbar{height:5px;border-radius:9px;background:#efe2d6;overflow:hidden;margin-bottom:18px}.qbar i{display:block;height:100%;background:var(--rose);transition:width .3s}
.drawer{position:fixed;top:0;right:0;bottom:0;width:min(420px,100%);background:#fff;z-index:70;transform:translateX(100%);transition:transform .35s;display:flex;flex-direction:column;box-shadow:-30px 0 60px -30px rgba(0,0,0,.3)}.drawer.open{transform:none}
.dh{display:flex;justify-content:space-between;align-items:center;padding:22px;border-bottom:1px solid #f0e8df}.di{flex:1;overflow:auto;padding:10px 22px}.it{display:grid;grid-template-columns:60px 1fr auto;gap:14px;align-items:center;padding:14px 0;border-bottom:1px solid #f4eee7}.it .th{height:70px;background:#f1e8de;border-radius:10px;padding:6px}
.q{display:flex;gap:10px;align-items:center;margin-top:6px}.q button{width:26px;height:26px;border-radius:50%;border:1px solid #ddd}.df{padding:22px;border-top:1px solid #f0e8df}.ship{font-size:13px;color:#7d716a;margin-bottom:10px}.ship i{display:block;height:5px;border-radius:9px;background:#efe2d6;margin-top:6px;overflow:hidden}.ship i b{display:block;height:100%;background:#4e8a62}
.shade{position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:65;display:none}.shade.open{display:block}
.ok{background:#e6f2ea;color:#2f5f3f;border-radius:12px;padding:14px;margin-top:10px;font-size:14px}
footer{background:var(--ink);color:#bfb3aa;padding:60px 0;font-size:14px}footer .wrap{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}
@media(max-width:860px){.nl{display:none}header .wrap{grid-template-columns:auto 1fr}.logo{text-align:left}.hero,.grid,.ritual,.quiz{grid-template-columns:1fr}.hero .t{padding:40px 22px}.hero video{height:420px}.quiz{padding:24px}.ritual figure{height:340px}section{padding:70px 0}}
`;
writeSite({
  id: "mare-skin", title: "Maré Skin", fonts: ["fraunces", "dm-sans"], css, body: `
<div class="bar">Free shipping over $60 · 30-day returns</div>
<header><div class="wrap"><nav class="nl"><a href="#shop">Shop</a><a href="#ritual">Ritual</a><a href="#quiz">Skin quiz</a></nav><a class="logo" href="#top">MARÉ</a><div class="ic"><button class="cartb" id="openCart">Bag<i id="count">0</i></button></div></div></header>
<div class="hero" id="top"><div class="t"><div class="k">New · Glow Serum</div><h1>Skin that <em>looks rested.</em></h1><p>Short ingredient lists, clinically-studied actives and refills that cut packaging by 70%.</p><div><a class="btn" href="#shop">Shop the range</a> &nbsp; <a class="btn w" href="#quiz">Take the skin quiz</a></div></div>${video(51185)}</div>
<section id="shop"><div class="wrap"><div class="hd"><div><div class="k">Shop</div><h2>The essentials</h2></div><div class="flt" id="flt"><button class="on" data-f="all">All</button><button data-f="dry">Dry skin</button><button data-f="oily">Oily skin</button><button data-f="dull">Dull skin</button></div></div>
<div class="grid">${P.map((p) => `<article class="pc rv" data-tags="${p.tags.join(" ")}"><div class="im">${bottle(p)}</div><h3>${p.name}</h3><p>${p.sub}</p><div class="r"><b>$${p.price}</b><button class="add" data-add="${p.id}">Add to bag</button></div></article>`).join("")}</div></div></section>
<section id="ritual" style="padding-top:0"><div class="wrap"><div class="k">The ritual</div><h2>Three steps, morning and night</h2><div class="ritual">
<figure class="rv"><img src="${img(50426)}" alt="Applying cleanser"><figcaption><b>1 · Cleanse</b>Massage for 60 seconds, rinse warm.</figcaption></figure>
<figure class="rv"><img src="${img(45160)}" alt="Cream jar"><figcaption><b>2 · Treat</b>Three drops of serum on damp skin.</figcaption></figure>
<figure class="rv"><img src="${img(33201)}" alt="Smiling woman"><figcaption><b>3 · Protect</b>Moisturise, then SPF every morning.</figcaption></figure></div></div></section>
<section id="quiz" style="padding-top:0"><div class="wrap"><div class="quiz"><div><div class="k">Skin quiz</div><h2>Find your routine in 30 seconds</h2><p style="color:#6b5f58;font-size:18px;line-height:1.7">Three questions, then we build your routine and add it to your bag in one tap.</p></div><div class="qq" id="qq"></div></div></div></section>
<footer><div class="wrap"><span>MARÉ — a fictional skincare brand. Sample online store designed and built by Jaslinda Agency.</span><span>Shop · Ritual · Refills</span></div></footer>
<div class="shade" id="shade"></div><aside class="drawer" id="drawer"><div class="dh"><h3 style="font-size:26px">Your bag</h3><button id="closeCart" style="font-size:28px" aria-label="Close">×</button></div><div class="di" id="items"></div>
<div class="df"><div class="ship" id="ship"></div><div style="display:flex;justify-content:space-between;font-size:18px;margin-bottom:14px"><span>Subtotal</span><b id="sub">$0</b></div><button class="btn" style="width:100%" id="checkout">Checkout</button><div class="ok" id="cok" hidden>✓ Order placed — reference <b id="cref"></b>. Sample store: no payment was taken.</div></div></aside>`,
  script: `
const $=id=>document.getElementById(id),P=${JSON.stringify(P.map(({ id, name, price, c1, c2 }) => ({ id, name, price, c1, c2 })))},cart={};
function render(){const ids=Object.keys(cart).filter(k=>cart[k]>0);let n=0,s=0;ids.forEach(k=>{n+=cart[k];s+=cart[k]*P.find(p=>p.id===k).price;});$("count").textContent=n;$("sub").textContent="$"+s;
$("items").innerHTML=ids.length?ids.map(k=>{const p=P.find(x=>x.id===k);return '<div class="it"><div class="th" style="background:linear-gradient('+p.c1+','+p.c2+')"></div><div><b>'+p.name+'</b><div class="q"><button data-q="'+k+'" data-d="-1">−</button>'+cart[k]+'<button data-q="'+k+'" data-d="1">+</button></div></div><b>$'+p.price*cart[k]+'</b></div>';}).join(""):'<p style="padding:40px 0;color:#7d716a;text-align:center">Your bag is empty.</p>';
$("ship").innerHTML=(s>=60?"✓ You've unlocked free shipping":"Add $"+(60-s)+" more for free shipping")+'<i><b style="width:'+Math.min(100,s/60*100)+'%"></b></i>';$("checkout").disabled=!n;$("cok").hidden=true;}
const open=v=>{$("drawer").classList.toggle("open",v);$("shade").classList.toggle("open",v);};
$("openCart").onclick=()=>open(true);$("closeCart").onclick=$("shade").onclick=()=>open(false);
$("checkout").onclick=()=>{$("cref").textContent="SMP-"+Math.random().toString(36).slice(2,7).toUpperCase();Object.keys(cart).forEach(k=>delete cart[k]);render();$("cok").hidden=false;};
document.addEventListener("click",e=>{const a=e.target.closest("[data-add]");if(a){cart[a.dataset.add]=(cart[a.dataset.add]||0)+1;render();a.textContent="✓ Added";a.classList.add("done");setTimeout(()=>{a.textContent="Add to bag";a.classList.remove("done");},1400);open(true);}
const q=e.target.closest("[data-q]");if(q){cart[q.dataset.q]=Math.max(0,cart[q.dataset.q]+ +q.dataset.d);render();}
const f=e.target.closest("[data-f]");if(f){document.querySelectorAll("[data-f]").forEach(x=>x.classList.toggle("on",x===f));document.querySelectorAll(".pc").forEach(c=>c.style.display=f.dataset.f==="all"||c.dataset.tags.includes(f.dataset.f)?"":"none");}});
const Q=[["How does your skin feel by midday?",[["Tight or flaky","dry"],["Shiny, especially the T-zone","oily"],["Fine, but it looks tired","dull"]]],["What's your main goal?",[["More hydration","dry"],["Fewer breakouts","oily"],["More glow","dull"]]],["How many steps do you want?",[["Just the basics (3)",3],["The full ritual (4)",4]]]];
let qi=0,ans=[];function quiz(){const el=$("qq");if(qi<Q.length){el.innerHTML='<div class="qbar"><i style="width:'+(qi/Q.length*100)+'%"></i></div><small style="color:#7d716a">Question '+(qi+1)+' of '+Q.length+'</small><h3 style="font-size:28px;margin-top:6px">'+Q[qi][0]+'</h3><div class="o">'+Q[qi][1].map((o,i)=>'<button data-qa="'+i+'">'+o[0]+'</button>').join("")+'</div>';return;}
const t={};ans.slice(0,2).forEach(a=>t[a]=(t[a]||0)+1);const type=Object.keys(t).sort((a,b)=>t[b]-t[a])[0];const base={dry:["cleanser","cream","oil"],oily:["cleanser","clay","spf"],dull:["cleanser","serum","spf"]}[type];const rec=ans[2]===4?[...base,base.includes("spf")?"cream":"spf"]:base;
el.innerHTML='<div class="qbar"><i style="width:100%"></i></div><small style="color:#7d716a">Your result</small><h3 style="font-size:30px;margin:6px 0 12px">Your routine for '+type+' skin</h3>'+rec.map((id,i)=>{const p=P.find(x=>x.id===id);return '<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #f0e8df"><span>'+(i+1)+'. '+p.name+'</span><b>$'+p.price+'</b></div>';}).join("")+'<br><button class="btn" id="addAll">Add routine to bag</button> <button class="btn w" id="redo" style="border:1px solid #ddd">Start again</button>';
$("addAll").onclick=()=>{rec.forEach(id=>cart[id]=(cart[id]||0)+1);render();open(true);};$("redo").onclick=()=>{qi=0;ans=[];quiz();};}
$("qq").addEventListener("click",e=>{const b=e.target.closest("[data-qa]");if(!b)return;ans.push(Q[qi][1][+b.dataset.qa][1]);qi++;quiz();});quiz();render();`,
});
console.log("live mare-skin");
