// Sample films (fictional brands). Each page defines window.seek(t) and is fully deterministic.
import { doc, fonts, svg, ridge, bottle, jar, house, tree, cypress, palm, villa, kayak, landscape, coast, rng, GRAIN } from "./kit.mjs";
const COV = process.env.COVERS || "/home/user/jaslinda-agency/public/samples/covers";

const PRE = `<script>
const cl=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-x,3),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,lin=x=>x;
const back=x=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const k=(t,a,b,e=eo)=>e(cl((t-a)/(b-a)));
const win=(t,a,b,f=.45)=>eo(cl(Math.min((t-a)/f,(b-t)/f)));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const S=(el,o)=>{if(typeof el==="string")el=$(el);if(el)Object.assign(el.style,o)};
const T=(x=0,y=0,s=1,r=0)=>"translate("+x+"px,"+y+"px) scale("+s+") rotate("+r+"deg)";
</script>`;
const base = (w, h, extra = "") => `html,body{width:${w}px;height:${h}px;overflow:hidden;background:#000}.st{position:relative;width:${w}px;height:${h}px;overflow:hidden}.a{position:absolute}.f{position:absolute;inset:0}.grain{position:absolute;inset:0;background:${GRAIN};opacity:.25;mix-blend-mode:overlay;pointer-events:none}${extra}`;
const film = (id, w, h, dur, fontsHtml, css, body, script, o = {}) => ({ id, w, h, dur, ...o, html: doc({ head: fontsHtml + PRE, css: base(w, h, css), body: `<div class="st">${body}</div><script>${script}</script>` }) });

/* 1 ── Maré Glow Serum product ad (16:9) ─────────────────────── */
const f1 = film("mare-glow-serum-ad", 1280, 720, 12, fonts("fraunces", "dm-sans"), `
.bg{background:radial-gradient(900px 600px at 60% 45%,#f6dcc8,#e9b99a 60%,#d99a7a)}
.h{font-family:Fraunces;color:#2a2522;font-weight:500;letter-spacing:-.03em}
.chip{font-family:"DM Sans";background:#fff8f2;border-radius:999px;padding:14px 22px;font-size:22px;color:#2a2522;box-shadow:0 14px 30px -14px rgba(80,40,20,.5);white-space:nowrap}
.chip b{color:#b5643b}
.sweep{width:120px;height:900px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:rotate(18deg)}
.lab{font-family:"DM Sans";font-size:16px;letter-spacing:.26em;text-transform:uppercase;color:#7a4f3a}`,
  `<div class="f bg" id="bg"></div><div class="a" id="disc" style="left:640px;top:360px;width:560px;height:560px;margin:-280px;border-radius:50%;background:#fff;opacity:.3"></div>
<div class="a" id="bot" style="left:520px;top:90px;width:240px;height:540px">${svg(240, 540, bottle({ x: 120, y: 260, s: 1, id: "fb" }), 'preserveAspectRatio="xMidYMid meet"')}</div>
<div class="a" id="sw" style="left:0;top:-90px"><div class="sweep"></div></div>
<div class="a h" id="t1" style="left:90px;top:270px;font-size:120px;line-height:1">Meet<br><i>Glow.</i></div>
<div class="a chip" id="c1" style="left:820px;top:180px">✦ <b>Vitamin C</b> for brightness</div><div class="a chip" id="c2" style="left:860px;top:300px">✦ <b>Niacinamide</b> for even tone</div><div class="a chip" id="c3" style="left:820px;top:420px">✦ <b>Fragrance-free</b> & gentle</div>
<div class="a" id="lu" style="left:0;right:0;top:110px;height:480px;display:flex;justify-content:center;gap:30px;align-items:end">
${[["#8a6bb0", "NIGHT", "OIL"], ["#d9895b", "GLOW", "SERUM"], ["#e8b84a", "SPF", "50"]].map(([g, t, sb], i) => `<div class="lu" style="width:200px;height:440px">${svg(200, 440, bottle({ x: 100, y: 200, s: .8, id: "lu" + i, glass: g, text: t, sub: sb }), 'preserveAspectRatio="xMidYMid meet"')}</div>`).join("")}</div>
<div class="a h" id="t2" style="left:0;right:0;top:600px;text-align:center;font-size:44px">The Glow Edit</div>
<div class="f" id="end" style="display:flex;flex-direction:column;align-items:center;justify-content:center;background:#2a2522;color:#f6dcc8">
<div class="h" style="color:#f6dcc8;font-size:150px">Maré</div><div class="lab" style="color:#e9b99a;margin-top:10px">Skin care, simplified</div>
<div style="margin-top:40px;font-family:'DM Sans';font-size:22px;background:#f6dcc8;color:#2a2522;border-radius:999px;padding:16px 34px;font-weight:600">Shop the edit →</div></div><div class="grain"></div>`,
  `window.seek=t=>{
const a=k(t,0,1.3),mv=k(t,3,4,eio),out=k(t,6.2,6.8,eio);
S("#bot",{opacity:a*(1-out),transform:T(230-mv*530,(1-a)*120+Math.sin(t*1.4)*6,1-mv*.05,Math.sin(t*.9)*2)});
S("#disc",{transform:T(230-mv*530,0,.6+a*.4+t*.01)});
S("#sw",{transform:T(600+k(t,1.1,2.4,lin)*600,0),opacity:t<2.5?1:0});
S("#t1",{opacity:win(t,.9,3,.5),transform:T(0,(1-k(t,.9,1.8))*30)});
["#c1","#c2","#c3"].forEach((c,i)=>S(c,{opacity:win(t,3.5+i*.5,6.3,.4),transform:T((1-k(t,3.5+i*.5,4.3+i*.5))*60,0)}));
$$(".lu").forEach((el,i)=>S(el,{opacity:win(t,6.6+i*.18,9.6,.4),transform:T(0,(1-k(t,6.6+i*.18,7.6+i*.18,back))*140,i===1?1.12:1)}));
S("#t2",{opacity:win(t,7.3,9.6,.4)});
S("#bg",{filter:"hue-rotate("+(Math.sin(t*.4)*6)+"deg)"});
S("#end",{opacity:k(t,9.6,10.2),transform:T(0,0,1.04-k(t,9.6,12)*.04)});}`, { poster: 4.8 });

/* 2 ── Casa Lumen travel promo (16:9, parallax) ─────────────── */
const LW = 2400;
const lay = (inner, h = 720) => svg(LW, h, inner, 'preserveAspectRatio="none"');
const f2 = film("casa-lumen-travel-promo", 1280, 720, 12, fonts("cormorant-garamond", "cinzel", "dm-sans"), `
.L{position:absolute;left:0;top:0;width:${LW}px;height:720px}
.t{font-family:"Cormorant Garamond";font-style:italic;color:#fff;font-size:110px;text-shadow:0 4px 40px rgba(60,30,20,.35)}
.bar{position:absolute;left:0;right:0;height:60px;background:#000;z-index:9}`,
  `<div class="f" id="sky"></div><div class="a" id="sun" style="width:150px;height:150px;border-radius:50%;background:#fff1d8;box-shadow:0 0 120px 40px rgba(255,210,160,.5)"></div>
<div class="L" id="l1">${lay(`<path d="${ridge(LW, 720, 360, 40, 2)}" fill="#d9b294" opacity=".85"/>`)}</div>
<div class="L" id="l2">${lay(`<rect y="400" width="${LW}" height="320" fill="#3f7f93"/>${Array.from({ length: 30 }, (_, i) => `<rect x="${(i * 211) % LW}" y="${410 + (i * 37) % 120}" width="${60 + (i * 53) % 160}" height="2" fill="#fff" opacity=".25"/>`).join("")}`)}</div>
<div class="L" id="l3">${lay(`<path d="M0 470 C 500 440 900 500 1400 520 S 2100 500 ${LW} 480 L ${LW} 720 L0 720Z" fill="#c9a27a"/><path d="M0 560 C 600 520 1200 600 ${LW} 600 L ${LW} 720 L0 720Z" fill="#8f9a62"/>` + villa({ x: 1100, y: 330, s: .85 }) + cypress(1040, 560, 1.3) + cypress(1075, 570, 1) + palm(1680, 600, 1))}</div>
<div class="L" id="l4">${lay(cypress(200, 760, 3.2, "#24392a") + cypress(280, 770, 2.4, "#24392a") + cypress(1500, 770, 3.4, "#24392a") + `<path d="M0 690 C 600 660 1600 700 ${LW} 680 L ${LW} 720 L0 720Z" fill="#4f5a34"/>`)}</div>
<div class="f" id="tint" style="background:linear-gradient(180deg,rgba(60,30,60,.0),rgba(40,20,20,.35))"></div>
<div class="a t" id="w1" style="left:0;right:0;top:170px;text-align:center">Slow days</div><div class="a t" id="w2" style="left:0;right:0;top:170px;text-align:center">by the sea.</div>
<div class="f" id="end" style="display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center">
<div style="font-family:Cinzel;font-size:64px;letter-spacing:.28em">CASA LUMEN</div><div style="font-family:'DM Sans';font-size:15px;letter-spacing:.5em;margin-top:10px">COASTAL RETREAT</div><div style="margin-top:40px;font-family:'DM Sans';font-size:18px;letter-spacing:.2em;border:1px solid #fff;padding:14px 30px">BOOK YOUR STAY</div></div>
<div class="bar" style="top:0"></div><div class="bar" style="bottom:0"></div><div class="grain"></div>`,
  `const mix=(a,b,p)=>a.map((v,i)=>Math.round(v+(b[i]-v)*p));
window.seek=t=>{const p=t/12;
const top=mix([150,190,215],[80,60,110],p),bot=mix([246,222,196],[240,150,110],p);
S("#sky",{background:"linear-gradient(180deg,rgb("+top+"),rgb("+bot+"))"});
S("#sun",{left:(820-p*80)+"px",top:(120+p*260)+"px",background:"rgb("+mix([255,244,220],[255,170,110],p)+")"});
[["#l1",30],["#l2",60],["#l3",80],["#l4",90]].forEach(([s,v])=>S(s,{transform:T(-t*v,0)}));
S("#tint",{opacity:p});
S("#w1",{opacity:win(t,.6,3.6,.6),transform:T(0,(1-k(t,.6,2))*20)});
S("#w2",{opacity:win(t,4,7.2,.6),transform:T(0,(1-k(t,4,5.4))*20)});
S("#end",{opacity:k(t,7.8,9),background:"rgba(40,22,20,"+(k(t,7.8,9)*.45)+")"});}`, { poster: 2.2 });

/* 3 ── Ledgerly explainer (16:9) ─────────────────────────────── */
const f3 = film("ledgerly-explainer", 1280, 720, 14, fonts("bricolage-grotesque"), `
.bg{background:#f6f5ff}
.h{font-family:"Bricolage Grotesque";font-weight:700;color:#16133a;letter-spacing:-.04em}
.cap{position:absolute;left:50%;bottom:44px;transform:translateX(-50%);background:rgba(22,19,58,.88);color:#fff;font-family:"Bricolage Grotesque";font-size:24px;padding:12px 22px;border-radius:10px;white-space:nowrap}
.rc{position:absolute;width:150px;height:190px;background:#fff;border-radius:10px;box-shadow:0 10px 24px -10px rgba(22,19,58,.35);padding:16px}
.rc i{display:block;height:8px;border-radius:4px;background:#e4e1fb;margin-bottom:10px}.rc b{display:block;height:14px;width:60%;border-radius:4px;background:#5b4cf0;margin-bottom:16px}
.ic{width:150px;height:150px;border-radius:36px;display:grid;place-items:center;font-size:70px;color:#fff;font-family:"Bricolage Grotesque";font-weight:800}
.tx{position:absolute;left:0;top:0;background:#fff;border-radius:999px;padding:10px 18px;font-family:"Bricolage Grotesque";font-size:18px;color:#16133a;box-shadow:0 8px 20px -10px rgba(22,19,58,.4);white-space:nowrap}
.tx em{font-style:normal;color:#18a06b;font-weight:700;margin-left:8px}
.k{background:#fff;border:1px solid #e4e1fb;border-radius:16px;padding:20px;width:230px}.k small{font-family:"Bricolage Grotesque";color:#8a87a8;font-size:15px}.k b{display:block;font-family:"Bricolage Grotesque";font-size:40px;color:#16133a;letter-spacing:-.03em;margin-top:6px}
.bars{display:flex;align-items:end;gap:14px;height:240px;width:740px;background:#fff;border:1px solid #e4e1fb;border-radius:16px;padding:20px}.bars i{flex:1;background:#5b4cf0;border-radius:8px 8px 3px 3px}`,
  `<div class="f bg"></div>
<div class="f" id="s1"><div class="a h" style="left:80px;top:90px;font-size:68px;width:560px;line-height:1">Receipts.<br>Invoices.<br>Spreadsheets.</div>
${Array.from({ length: 9 }, (_, i) => `<div class="rc" id="r${i}"><b></b><i></i><i style="width:80%"></i><i></i><i style="width:50%"></i></div>`).join("")}</div>
<div class="f" id="s2"><div class="a" style="left:150px;top:220px"><div class="ic" style="background:#16133a">🏦</div></div><div class="a" style="right:150px;top:220px"><div class="ic" style="background:#5b4cf0">◆</div></div>
<svg class="a" style="left:300px;top:290px" width="680" height="10"><line x1="0" y1="5" x2="680" y2="5" stroke="#b9b2f7" stroke-width="4" stroke-dasharray="12 12" id="dl"/></svg>
${[["Stripe payout", "$1,240"], ["AWS", "$86"], ["Harbor Cafe", "$640"]].map(([n, v], i) => `<div class="tx" id="tx${i}">${n} · ${v}<em>✓ matched</em></div>`).join("")}</div>
<div class="f" id="s3"><div class="a h" style="left:80px;top:60px;font-size:46px">Cash overview</div><div class="a" style="left:80px;top:140px;display:flex;gap:16px">
<div class="k"><small>Cash in bank</small><b id="n1">$0</b></div><div class="k"><small>Owed to you</small><b id="n2">$0</b></div><div class="k"><small>Bills due</small><b id="n3">$0</b></div><div class="k" style="width:150px"><small>Runway</small><b id="n4">0 mo</b></div></div>
<div class="a" style="left:80px;top:300px"><div class="bars">${[38, 52, 44, 61, 58, 72, 66, 80, 74, 88, 83, 96].map((h) => `<i data-h="${h}"></i>`).join("")}</div></div></div>
<div class="f" id="s4" style="display:flex;flex-direction:column;align-items:center;justify-content:center"><div class="h" style="font-size:90px"><span style="color:#5b4cf0">◆</span> Ledgerly</div><div class="h" style="font-size:34px;font-weight:500;color:#55527a;margin-top:10px">Bookkeeping that does itself.</div>
<div id="cta" style="margin-top:40px;background:#5b4cf0;color:#fff;font-family:'Bricolage Grotesque';font-weight:600;font-size:24px;border-radius:14px;padding:18px 34px">Start your free trial →</div>
<div class="a" id="cur" style="width:34px;height:34px">${svg(34, 34, '<path d="M4 2 L4 28 L11 21 L16 32 L21 30 L16 19 L26 19Z" fill="#16133a" stroke="#fff" stroke-width="2"/>')}</div></div>
<div class="cap" id="cap"></div>`,
  `const caps=[[0,3.2,"It all adds up — and it eats your week."],[3.4,6.4,"Ledgerly connects to your bank and matches every transaction."],[6.6,10.4,"So you can see your cash at a glance."],[10.6,14,"Try Ledgerly free for 14 days."]];
const fmt=(v,p="$",s="")=>p+Math.round(v).toLocaleString("en-US")+s;
window.seek=t=>{
S("#s1",{opacity:win(t,-1,3.3,.35)});
for(let i=0;i<9;i++){const d=.2+i*.22,p=k(t,d,d+.7,back);S("#r"+i,{left:(700+(i%3)*150+(i*37)%40)+"px",top:(-260+p*(300+Math.floor(i/3)*120))+"px",transform:"rotate("+((i*47)%30-15)*p+"deg)"});}
S("#s2",{opacity:win(t,3.3,6.5,.35)});S("#dl",{strokeDashoffset:-t*60});
for(let i=0;i<3;i++){const p=k(t,3.8+i*.6,5+i*.6,eio);S("#tx"+i,{transform:T(330+p*450,170+i*120-p*40),opacity:win(t,3.8+i*.6,6.4,.25)});}
S("#s3",{opacity:win(t,6.5,10.5,.35)});
const c=k(t,6.8,8.6);$("#n1").textContent=fmt(84210*c);$("#n2").textContent=fmt(12940*c);$("#n3").textContent=fmt(4380*c);$("#n4").textContent=Math.round(14*c)+" mo";
$$(".bars i").forEach((el,i)=>S(el,{height:(+el.dataset.h*k(t,7+i*.1,7.8+i*.1,back))+"%"}));
S("#s4",{opacity:k(t,10.5,11)});
const cp=k(t,11.4,12.6,eio);S("#cur",{left:(900-cp*260)+"px",top:(620-cp*160)+"px",opacity:k(t,11.2,11.5)});
S("#cta",{transform:T(0,0,t>12.7&&t<12.95?.94:1)});
const c0=caps.find(([a,b])=>t>=a&&t<b);S("#cap",{opacity:c0?win(t,c0[0],c0[1],.25):0});$("#cap").textContent=c0?c0[2]:"";}`, { poster: 8.6 });


/* 4 ── Fieldnote Coffee reel (9:16) ─────────────────────────── */
const cup = svg(500, 520, `<ellipse cx="250" cy="470" rx="200" ry="30" fill="#000" opacity=".15"/><path d="M90 160 h320 l-30 290 q-4 30 -40 30 h-180 q-36 0 -40 -30z" fill="#f4efe6"/><path d="M410 210 q 70 0 70 70 q 0 70 -80 80" stroke="#f4efe6" stroke-width="28" fill="none"/>
<rect x="90" y="150" width="320" height="26" rx="13" fill="#e3d8c6"/><ellipse cx="250" cy="166" rx="150" ry="10" fill="#5a3a26"/><rect x="150" y="270" width="200" height="90" rx="8" fill="#c4572e"/><text x="250" y="326" text-anchor="middle" font-family="Fraunces" font-size="30" font-weight="700" fill="#f4efe6">FIELDNOTE</text>`, 'preserveAspectRatio="xMidYMid meet"');
const bean = (i) => `<div class="bn" id="bn${i}">${svg(40, 56, '<ellipse cx="20" cy="28" rx="16" ry="24" fill="#5a3a26"/><path d="M20 6 q -8 22 0 44" stroke="#2e1d12" stroke-width="3" fill="none"/>', 'preserveAspectRatio="xMidYMid meet"')}</div>`;
const f4 = film("fieldnote-coffee-reel", 720, 1280, 10, fonts("fraunces", "dm-sans"), `
.bg{background:linear-gradient(180deg,#f3e3cc,#e8cfae)}
.w{font-family:Fraunces;font-weight:800;color:#2e1d12;font-size:96px;line-height:.95;letter-spacing:-.03em;text-align:center}
.w span{display:inline-block}
.hl{background:#c4572e;color:#f4efe6;padding:0 14px;border-radius:12px}
.it{position:absolute;left:50px;right:130px;background:#fffaf2;border-radius:24px;padding:26px 30px;display:flex;gap:22px;align-items:center;font-family:"DM Sans";font-size:34px;color:#2e1d12;box-shadow:0 20px 40px -24px rgba(46,29,18,.5)}
.it b{width:64px;height:64px;border-radius:50%;background:#c4572e;color:#fff;display:grid;place-items:center;font-family:Fraunces;font-size:34px;flex:none}
.it small{display:block;font-size:22px;color:#8a6e58}
.bn{position:absolute;width:40px;height:56px}
.ui{position:absolute;right:26px;bottom:300px;display:grid;gap:34px;text-align:center;font-family:"DM Sans";color:#fff;font-size:18px;text-shadow:0 1px 6px rgba(0,0,0,.4)}
.ui i{display:block;font-style:normal;font-size:46px}
.pb{position:absolute;left:24px;right:24px;top:24px;height:6px;border-radius:3px;background:rgba(46,29,18,.18)}.pb i{display:block;height:100%;border-radius:3px;background:#2e1d12}
.st2{position:absolute;inset:0}`,
  `<div class="f bg"></div>${Array.from({ length: 10 }, (_, i) => bean(i)).join("")}
<div class="a" id="cup" style="left:110px;top:640px;width:500px;height:520px">${cup}</div>
<div class="a" id="steam" style="left:250px;top:460px;width:220px;height:200px">${svg(220, 200, [0, 1, 2].map((i) => `<path id="sm${i}" d="M${50 + i * 60} 190 q -24 -40 0 -80 q 24 -40 0 -80" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none" opacity=".7"/>`).join(""))}</div>
<div class="a w" id="h1" style="left:30px;right:30px;top:170px"><span>3 ways</span> <span>to brew</span><br><span class="hl">better coffee</span><br><span>at home</span></div>
<div id="list">${[["French press", "4 min · coarse grind"], ["Pour-over", "3 min · medium grind"], ["Cold brew", "12 hrs · coarse grind"]].map(([a, b], i) => `<div class="it" id="it${i}" style="top:${300 + i * 170}px"><b>${i + 1}</b><div>${a}<small>${b}</small></div></div>`).join("")}</div>
<div class="f" id="end" style="background:#2e1d12;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center"><div class="w" style="color:#f3e3cc;font-size:84px">Fieldnote<br>Coffee</div><div style="font-family:'DM Sans';font-size:28px;color:#e8cfae;margin-top:24px">Small-batch beans, roasted weekly</div><div style="margin-top:44px;background:#c4572e;color:#fff;font-family:'DM Sans';font-weight:700;font-size:30px;border-radius:999px;padding:22px 44px">Shop beans · link in bio</div></div>
<div class="ui"><div><i>♡</i>Like</div><div><i>💬</i>Reply</div><div><i>↗</i>Share</div></div><div class="pb"><i id="pb"></i></div>`,
  `window.seek=t=>{
$$("#h1 span").forEach((el,i)=>{const p=k(t,.2+i*.35,.6+i*.35,back);S(el,{transform:T(0,(1-p)*60,.6+p*.4),opacity:p*(1-k(t,3.2,3.6))});});
for(let i=0;i<10;i++){const d=(i*.37)%2.4,y=((t*260+i*190)%1500)-120;S("#bn"+i,{left:(40+(i*131)%640)+"px",top:y+"px",transform:"rotate("+(t*90+i*40)+"deg)",opacity:.85*(1-k(t,3.2,3.6))+0});}
const lu=k(t,3.4,4.1,eio);S("#cup",{transform:T(0,lu*240+(1-k(t,0,.8,back))*400,1-lu*.25)});S("#steam",{transform:T(0,lu*240),opacity:1-lu});
for(let i=0;i<3;i++){$("#sm"+i).setAttribute("transform","translate("+Math.sin(t*3+i)*8+" "+(-((t*40+i*30)%40))+")");}
for(let i=0;i<3;i++){const p=k(t,3.8+i*.7,4.4+i*.7,back);S("#it"+i,{transform:T((1-p)*-760,0),opacity:p*(1-k(t,7.8,8.2))});}
S("#end",{opacity:k(t,8,8.5)});S("#pb",{width:(t/10*100)+"%"});}`, { poster: 1.6, crf: 25 });

/* 5 ── Northline logo animation (16:9) ──────────────────────── */
const f5 = film("northline-logo-animation", 1280, 720, 6, fonts("syne", "dm-sans"), `
.bg{background:radial-gradient(800px 500px at 50% 50%,#173a5c,#0b1d33)}
.wm{font-family:Syne;font-weight:800;color:#eef4f8;font-size:88px;letter-spacing:.04em;display:flex}
.wm span{display:inline-block}
.tg{font-family:"DM Sans";color:#8fc1e3;font-size:20px;letter-spacing:.5em}`,
  `<div class="f bg"></div>
<div class="a" id="mk" style="left:560px;top:180px;width:160px;height:160px">${svg(160, 160, `<circle id="ring" cx="80" cy="80" r="70" fill="none" stroke="#8fc1e3" stroke-width="6" stroke-dasharray="440" stroke-dashoffset="440" transform="rotate(-90 80 80)"/><path id="ar" d="M80 20 L 112 110 L 80 92 L 48 110Z" fill="#f2c14e" opacity="0"/><path id="ln" d="M80 20 L80 140" stroke="#eef4f8" stroke-width="4" stroke-dasharray="120" stroke-dashoffset="120"/>`, 'preserveAspectRatio="xMidYMid meet"')}</div>
<div class="a wm" id="wm" style="left:0;right:0;top:380px;justify-content:center">${"NORTHLINE".split("").map((c) => `<span>${c}</span>`).join("")}</div>
<div class="a tg" id="tg" style="left:0;right:0;top:500px;text-align:center">OUTDOOR SUPPLY CO.</div>`,
  `window.seek=t=>{
$("#ring").setAttribute("stroke-dashoffset",440*(1-k(t,.2,1.4,eio)));
$("#ln").setAttribute("stroke-dashoffset",120*(1-k(t,.8,1.5)));
const a=k(t,1.3,2,back);$("#ar").setAttribute("opacity",k(t,1.3,1.6));$("#ar").setAttribute("transform","rotate("+((1-a)*-180)+" 80 80)");
S("#mk",{transform:T(0,0,1+Math.sin(cl((t-1.3)/.6)*Math.PI)*.08)});
$$("#wm span").forEach((el,i)=>{const p=k(t,1.9+i*.06,2.5+i*.06,back);S(el,{opacity:p,transform:T(0,(1-p)*40)});});
S("#tg",{opacity:k(t,2.9,3.5),letterSpacing:(.8-k(t,2.9,4)*.3)+"em"});
S(".st",{transform:"scale("+(1+t*.006)+")"});}`, { poster: 4.5 });

/* 6 ── Harbor Estates property film (16:9) ───────────────────── */
const scene = (night) => landscape({ w: 1600, h: 900, id: night ? "hn" : "hd", sky: night ? ["#1f2742", "#7a5a7a"] : ["#f5c99a", "#fbe9d6"], sun: night ? { x: 300, y: 230, r: 60, c: "#f3e7c4" } : { x: 300, y: 230, r: 80, c: "#fff3dc" },
  layers: [{ y: 560, amp: 50, c: night ? "#3d4663" : "#d6b79b", seed: 6, o: .8 }, { y: 640, amp: 26, c: night ? "#2e3c45" : "#8ea27a", seed: 11 }],
  extra: house({ x: 520, y: 400, s: 1.15, night, glass: "#ffd79a" }) + `<rect y="760" width="1600" height="140" fill="${night ? "#26322f" : "#6f8a5e"}"/>` + tree(440, 760, 1.6, night ? "#22352a" : "#3e5a3a") + cypress(1450, 770, 1.4, night ? "#1b2b22" : "#2f4a33") + cypress(1490, 780, 1.1, night ? "#1b2b22" : "#2f4a33") });
const f6 = film("harbor-estates-property-film", 1280, 720, 12, fonts("cormorant-garamond", "outfit"), `
.card{position:absolute;right:60px;background:rgba(19,32,54,.88);color:#fff;border-radius:10px;padding:24px 30px;font-family:Outfit;backdrop-filter:blur(6px)}
.card small{display:block;color:#d9b46a;font-size:14px;letter-spacing:.2em;text-transform:uppercase}.card b{display:block;font-family:"Cormorant Garamond";font-weight:500;font-size:44px;margin-top:6px}
.chips{display:flex;gap:12px;margin-top:14px}.chips span{border:1px solid rgba(255,255,255,.3);border-radius:6px;padding:8px 14px;font-size:18px}`,
  `<div class="f" id="day">${scene(false)}</div><div class="f" id="night">${scene(true)}</div>
<div class="card" id="c1" style="top:80px"><small>Harbourside · For sale</small><b>Modern 4-bed with pool</b></div>
<div class="card" id="c2" style="top:80px"><small>The details</small><div class="chips"><span>4 bed</span><span>3 bath</span><span>2,480 sq ft</span></div></div>
<div class="card" id="c3" style="top:80px"><small>Evenings here</small><b>Heated pool · Sea views</b></div>
<div class="f" id="end" style="display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(19,32,54,.7);color:#fff;text-align:center">
<div style="font-family:'Cormorant Garamond';font-size:80px">Harbor <span style="color:#d9b46a">Estates</span></div><div style="font-family:Outfit;font-size:22px;margin-top:12px;opacity:.85">Book a private viewing</div></div><div class="grain"></div>`,
  `window.seek=t=>{const z=1+t*.018;S("#day",{transform:T(-t*8,-t*3,z)});S("#night",{transform:T(-t*8,-t*3,z),opacity:k(t,4,8.5,eio)});
[["#c1",.8,3.8],["#c2",4.2,7],["#c3",7.4,10]].forEach(([s,a,b])=>S(s,{opacity:win(t,a,b,.4),transform:T((1-k(t,a,a+.6))*60,0)}));
S("#end",{opacity:k(t,10.2,10.8)});}`, { poster: 5.5 });

/* 7 ── Deep Orbit faceless YouTube (16:9) ────────────────────── */
const R7 = rng(77);
const starLayer = (n, s) => svg(2560, 720, Array.from({ length: n }, () => `<circle cx="${R7() * 2560}" cy="${R7() * 720}" r="${(R7() * 1.4 + .4) * s}" fill="#fff" opacity="${R7() * .7 + .3}"/>`).join(""), 'preserveAspectRatio="none"');
const f7 = film("deep-orbit-youtube", 1280, 720, 12, fonts("space-grotesk", "dm-sans"), `
.bg{background:radial-gradient(900px 600px at 70% 40%,#13254a,#050914)}
.sl{position:absolute;left:0;top:0;width:2560px;height:720px}
.sub{position:absolute;left:0;right:0;bottom:70px;text-align:center;font-family:"DM Sans";font-weight:600;font-size:38px;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.8)}
.sub b{color:#7fe3ff}
.lt{position:absolute;left:50px;top:44px;font-family:"Space Grotesk";color:#fff;font-size:18px;letter-spacing:.3em;display:flex;align-items:center;gap:12px}.lt i{width:12px;height:12px;border-radius:50%;background:#7fe3ff}
.ch{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:"Space Grotesk";color:#fff}
.ch small{font-size:20px;letter-spacing:.5em;color:#7fe3ff}.ch b{font-size:92px;font-weight:600;letter-spacing:-.03em;margin-top:10px}`,
  `<div class="f bg"></div><div class="sl" id="s1">${starLayer(220, 1)}</div><div class="sl" id="s2">${starLayer(80, 1.8)}</div>
<div class="a" id="pl" style="left:720px;top:140px;width:440px;height:440px">${svg(440, 440, `<defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bff3f6"/><stop offset=".5" stop-color="#7fd6e3"/><stop offset="1" stop-color="#4fa7c4"/></linearGradient><radialGradient id="ps" cx=".3" cy=".3" r=".9"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient><clipPath id="pc"><circle cx="220" cy="220" r="170"/></clipPath></defs>
<g id="ring2"><ellipse cx="220" cy="220" rx="215" ry="40" fill="none" stroke="#bfe7ef" stroke-opacity=".5" stroke-width="5"/></g>
<circle cx="220" cy="220" r="170" fill="url(#pg)"/><g clip-path="url(#pc)" id="bands">${Array.from({ length: 8 }, (_, i) => `<rect x="0" y="${70 + i * 40}" width="440" height="${10 + (i % 3) * 6}" fill="#fff" opacity=".12"/>`).join("")}</g><circle cx="220" cy="220" r="170" fill="url(#ps)"/>`, 'preserveAspectRatio="xMidYMid meet"')}</div>
<div class="a" id="moon" style="width:26px;height:26px;border-radius:50%;background:#d8dde6;box-shadow:inset -6px -4px 0 rgba(0,0,0,.35)"></div>
<div class="ch" id="ch"><small>CHAPTER 2</small><b>The Ice Giants</b></div>
<div class="lt"><i></i>DEEP ORBIT</div><div class="sub" id="sub"></div>`,
  `const L=[[2.8,5.6,"Out past Saturn, the planets <b>change.</b>"],[5.8,8.6,"They're colder, darker — and wrapped in <b>ice.</b>"],[8.8,11.8,"And one of them spins <b>on its side.</b>"]];
window.seek=t=>{S("#s1",{transform:T(-t*12,0)});S("#s2",{transform:T(-t*30,0)});
S("#ch",{opacity:win(t,.2,2.6,.5),transform:T(0,0,1+t*.02)});
const tilt=k(t,8.8,10.5,eio)*-75;S("#pl",{transform:T(-t*14,0,.9+k(t,2.4,6)*.15,tilt),opacity:k(t,1.6,2.8)});
$("#bands").setAttribute("transform","translate(0 "+(Math.sin(t*.6)*6)+")");
const a=t*.9;S("#moon",{left:(940-t*14+Math.cos(a)*300)+"px",top:(350+Math.sin(a)*60)+"px",opacity:k(t,1.6,2.8),zIndex:Math.sin(a)>0?2:0});
const l=L.find(([x,y])=>t>=x&&t<y);$("#sub").innerHTML=l?l[2]:"";S("#sub",{opacity:l?win(t,l[0],l[1],.25):0});}`, { poster: 6.5 });

/* 8 ── Cold Harbour book trailer (16:9) ─────────────────────── */
const f8 = film("cold-harbour-book-trailer", 1280, 720, 12, fonts("anton", "dm-sans"), `
.bg{background:#06090c}
.tx{position:absolute;left:0;right:0;text-align:center;font-family:"DM Sans";color:#dfe6ea;font-size:40px;letter-spacing:.02em}
.big{font-family:Anton;font-size:180px;color:#eef2f4;letter-spacing:.02em;line-height:.9}`,
  `<div class="f bg"></div><div class="f" id="fog" style="background:radial-gradient(700px 300px at 50% 75%,rgba(70,90,105,.55),transparent)"></div>
<div class="f">${svg(1280, 720, `<defs><linearGradient id="bm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff2c9" stop-opacity=".55"/><stop offset="1" stop-color="#fff2c9" stop-opacity="0"/></linearGradient></defs>
<g id="beam"><path d="M0 0 L 1400 -110 L 1400 110 Z" fill="url(#bm)"/></g>
<rect x="0" y="560" width="1280" height="160" fill="#04070a"/><path d="M820 560 L 836 300 L 868 300 L 884 560Z" fill="#0b1117"/><rect x="826" y="270" width="52" height="34" fill="#0b1117"/><path d="M820 270 L852 236 L884 270Z" fill="#0b1117"/><circle id="lamp" cx="852" cy="287" r="10" fill="#ffe7a3"/>
<rect x="820" y="560" width="64" height="160" fill="#ffe7a3" opacity=".06"/>`)}</div>
<div class="tx" id="a1" style="top:120px">Every night, the light comes on.</div><div class="tx" id="a2" style="top:120px">The lighthouse has been empty for twenty years.</div>
<div class="f" id="tt" style="display:flex;align-items:center;justify-content:center"><div class="big">COLD HARBOUR</div></div>
<div class="f" id="end" style="background:#06090c;display:flex;align-items:center;justify-content:center;gap:70px">
<img id="cov" src="file://${COV}/cold-harbour.jpg" style="height:560px;box-shadow:0 30px 60px rgba(0,0,0,.8)"><div style="font-family:'DM Sans';color:#dfe6ea"><div style="font-family:Anton;font-size:72px;line-height:1">COLD<br>HARBOUR</div><div style="font-size:24px;margin-top:20px;color:#ff6a4d;letter-spacing:.14em">A THRILLER BY J. R. CALLOWAY</div><div style="font-size:22px;margin-top:30px;opacity:.75">Coming soon in paperback & e-book</div></div></div><div class="grain" style="opacity:.4"></div>`,
  `window.seek=t=>{const ang=Math.sin(t*1.2)*28-8;$("#beam").setAttribute("transform","translate(852 287) rotate("+ang+")");
const fl=t>6.6&&t<7?.0:1;$("#beam").setAttribute("opacity",fl*k(t,.2,1));$("#lamp").setAttribute("opacity",fl);
S("#fog",{transform:T(Math.sin(t*.5)*60,0,1+t*.02)});
S("#a1",{opacity:win(t,.8,3.4,.5)});S("#a2",{opacity:win(t,3.8,6.4,.5)});
S("#tt",{opacity:win(t,7,9.4,.15),transform:T(0,0,1.15-k(t,7,9.4,lin)*.12)});
S("#end",{opacity:k(t,9.4,9.9)});S("#cov",{transform:T(0,0,.96+k(t,9.4,12)*.04)});}`, { poster: 2.0 });

/* 9 ── Tidewater UGC-style ad (9:16) ────────────────────────── */
const f9 = film("tidewater-ugc-ad", 720, 1280, 10, fonts("dm-sans", "fraunces"), `
.cap{position:absolute;left:40px;right:40px;top:120px;background:#fff;border-radius:22px;padding:22px 26px;font-family:"DM Sans";font-weight:700;font-size:40px;color:#12303b;line-height:1.2;box-shadow:0 12px 30px -10px rgba(0,0,0,.35)}
.ph{position:absolute;left:110px;top:300px;width:500px;height:860px;border-radius:56px;background:#111;padding:16px;box-shadow:0 40px 80px -20px rgba(0,0,0,.6)}
.scr{width:100%;height:100%;border-radius:42px;background:#fffdf8;overflow:hidden;font-family:"DM Sans";color:#12303b;position:relative}
.scr .hd{height:240px}.scr .b{padding:26px}.scr h4{font-family:Fraunces;font-size:38px}.scr .r{display:flex;justify-content:space-between;border:1px solid #e4dccd;border-radius:16px;padding:18px;margin-top:14px;font-size:22px}
.scr .bt{margin-top:24px;background:#e8612c;color:#fff;text-align:center;border-radius:999px;padding:22px;font-weight:700;font-size:26px}
.ok{position:absolute;inset:0;background:#12303b;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:30px}
.ok i{width:120px;height:120px;border-radius:50%;background:#2fb67c;display:grid;place-items:center;font-style:normal;font-size:70px;margin-bottom:26px}
.tap{position:absolute;width:90px;height:90px;border-radius:50%;background:rgba(255,255,255,.65);border:4px solid #fff}
.tag{position:absolute;left:30px;bottom:40px;font-family:"DM Sans";color:#fff;font-size:24px;text-shadow:0 1px 6px rgba(0,0,0,.5)}`,
  `<div class="f" id="bgw">${coast({ w: 720, h: 1280, id: "ug", left: false, kayaks: false })}</div>
<div class="a" id="ky" style="left:0;top:0;width:720px;height:1280px">${svg(720, 1280, kayak(360, 960, 1.6))}</div>
<div class="cap" id="c1">POV: you finally booked the sunset paddle 🌅</div><div class="cap" id="c2">It took me literally 60 seconds 👇</div>
<div class="ph" id="ph"><div class="scr"><div class="hd">${coast({ w: 468, h: 240, id: "ug2", left: false })}</div><div class="b"><h4>Sunset Paddle</h4><div class="r"><span>Sat 22 Aug</span><b>18:00</b></div><div class="r"><span>Guests</span><b>2</b></div><div class="bt" id="bt">Reserve · $45 pp</div></div>
<div class="ok" id="ok"><i>✓</i>You're booked!<div style="font-size:22px;opacity:.75;margin-top:10px">Confirmation sent to your email</div></div></div></div>
<div class="tap" id="tap"></div>
<div class="f" id="end" style="background:rgba(18,48,59,.98);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center"><div style="font-family:Fraunces;font-size:76px;font-weight:600;line-height:1">Tidewater<br>Kayak</div><div style="font-family:'DM Sans';font-size:30px;margin-top:20px">Book in 60 seconds</div><div style="margin-top:40px;background:#e8612c;font-family:'DM Sans';font-weight:700;font-size:28px;border-radius:999px;padding:20px 40px">Book a tour</div></div>
<div class="tag">@tidewaterkayak · sample ad</div>`,
  `window.seek=t=>{S("#ky",{transform:T(Math.sin(t*1.1)*14,Math.sin(t*2.2)*8,1,Math.sin(t*1.7)*2)});S("#bgw",{transform:T(0,0,1.05+t*.01)});
S("#c1",{opacity:win(t,.3,3.2,.3),transform:T(0,0,.9+k(t,.3,.7,back)*.1)});S("#c2",{opacity:win(t,3.4,8,.3),transform:T(0,0,.9+k(t,3.4,3.8,back)*.1)});
const p=k(t,3.6,4.4,back);S("#ph",{transform:T(0,(1-p)*1100)});
const tp=k(t,5,5.6,eio);S("#tap",{left:(520-tp*160)+"px",top:(1180-tp*120)+"px",opacity:win(t,4.9,6.4,.2),transform:T(0,0,t>5.7&&t<6.1?.8:1)});
S("#bt",{filter:t>5.7&&t<6.1?"brightness(.85)":"none"});S("#ok",{opacity:k(t,6.1,6.5)});
S("#end",{opacity:k(t,8.1,8.6)});}`, { poster: 4.8, crf: 25 });

/* 10 ── Podcast clip audiogram (9:16) ───────────────────────── */
const f10 = film("small-biz-hour-podcast-clip", 720, 1280, 10, fonts("unbounded", "dm-sans"), `
.bg{background:linear-gradient(180deg,#1b1b3a,#2c1d4f)}
.cv{position:absolute;left:160px;top:150px;width:400px;height:400px;border-radius:28px;background:#ff5a36;overflow:hidden;box-shadow:0 30px 60px -20px rgba(0,0,0,.6)}
.cv b{position:absolute;left:30px;bottom:30px;font-family:Unbounded;font-weight:800;font-size:46px;line-height:1;color:#1b1b3a}
.cv small{position:absolute;left:30px;top:28px;font-family:"DM Sans";font-weight:700;font-size:20px;color:#fff;letter-spacing:.2em}
.wv{position:absolute;left:60px;right:60px;top:620px;height:140px;display:flex;align-items:center;gap:7px}.wv i{flex:1;border-radius:6px;background:#ffd23f}
.cap{position:absolute;left:50px;right:50px;top:820px;text-align:center;font-family:Unbounded;font-weight:700;font-size:46px;line-height:1.2;color:rgba(255,255,255,.35)}
.cap span.on{color:#fff}.cap span.hot{color:#ffd23f}
.pr{position:absolute;left:60px;right:60px;bottom:110px;height:6px;border-radius:3px;background:rgba(255,255,255,.2)}.pr i{display:block;height:100%;background:#fff;border-radius:3px}
.who{position:absolute;left:0;right:0;bottom:150px;text-align:center;font-family:"DM Sans";color:#c9c3e6;font-size:24px}`,
  `<div class="f bg"></div><div class="cv" id="cv"><small>EP. 12</small><b>THE SMALL<br>BIZ HOUR</b>${svg(400, 400, `<rect x="262" y="50" width="76" height="130" rx="38" fill="#ffd23f"/><path d="M240 140 q 0 70 60 70 q 60 0 60 -70" stroke="#1b1b3a" stroke-width="12" fill="none"/><rect x="294" y="210" width="12" height="40" fill="#1b1b3a"/><rect x="260" y="246" width="80" height="12" rx="6" fill="#1b1b3a"/>`)}</div>
<div class="wv" id="wv">${Array.from({ length: 40 }, () => "<i></i>").join("")}</div><div class="cap" id="cap"></div><div class="who">Guest · Sample Name, founder</div><div class="pr"><i id="pr"></i></div>`,
  `const lines=[[.3,4.6,"The best marketing advice I ever got?"],[4.8,9.8,"Talk to ten customers before you spend a dollar."]];
window.seek=t=>{S("#cv",{transform:T(0,0,1+Math.sin(t*6)*.006+k(t,0,.6,back)*0-.0)});
$$("#wv i").forEach((el,i)=>{const v=(Math.sin(t*9+i*.7)+Math.sin(t*13.7+i*1.9)+Math.sin(t*5.3+i*.3))/3;const amp=(t%5)>4.5?.15:1;S(el,{height:(14+Math.abs(v)*120*amp)+"px",opacity:.6+Math.abs(v)*.4});});
const l=lines.find(([a,b])=>t>=a&&t<b);if(l){const w=l[2].split(" ");const n=Math.floor(cl((t-l[0])/((l[1]-l[0])*.75))*w.length+.5);$("#cap").innerHTML=w.map((x,i)=>"<span class='"+(i<n?(i===n-1?"hot":"on"):"")+"'>"+x+"</span>").join(" ");S("#cap",{opacity:win(t,l[0],l[1],.2)});}else S("#cap",{opacity:0});
S("#pr",{width:(t/10*100)+"%"});}`, { poster: 6.2, crf: 25 });

export const FILMS = [f1, f2, f3, f4, f5, f6, f7, f8, f9, f10];
