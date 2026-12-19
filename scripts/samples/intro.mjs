// "Welcome to Jaslinda Agency" intro film: stock footage (Mixkit, free licence), real client
// and sample-site screens, kinetic titles. Rendered by render-films.mjs (FILMS_MODULE=intro.mjs).
import { doc, fonts, GRAIN, ROOT } from "./kit.mjs";

const T = ROOT + "/tmp/intro"; // footage clips + site screenshots, see README
const PUB = ROOT + "/../../public";
const COV = ["the-salt-road", "cold-harbour", "the-starkeepers-daughter", "slow-kitchen", "wildflower-summer"];

// [id, title, sub, background clip, visual]
const SERV = [
  ["Website design", "Fast, beautiful sites that turn visitors into customers.", "c24945", "browser:sarnova"],
  ["AI automation", "Workflows and assistants that do the busywork for you.", "c44786b", "flow"],
  ["Video production", "Ads, reels, explainers and brand films.", "c15875", "rec"],
  ["Branding & design", "Logos, identities and everything they live on.", "", "brand"],
  ["Digital marketing", "Social, ads and email that people actually notice.", "c33201", "social"],
  ["E‑commerce", "Online stores that are a pleasure to buy from.", "", "browser:mare"],
  ["Book publishing", "Covers, formatting and publishing support for authors.", "", "covers"],
  ["Travel & OTA", "Booking websites, OTA listings and guest messaging.", "c4047", "ota"],
  ["Virtual assistance", "Inbox, calendar, admin and research — handled.", "c9180", "tasks"],
  ["SEO", "Get found by the people already searching for you.", "c47286", "search"],
];
const INTRO = 9.5, SEG = 3.4, OUTRO = 6.5;
export const DUR = INTRO + SERV.length * SEG + OUTRO;

function film(id, w, h, L) {
  const portrait = h > w;
  const BROW = { sarnova: ["sarnova-website.webflow.io", `${PUB}/uploads/work/sarnova-website-fd5a90-webflow-io-full.jpg`, 6819, "Client website"], mare: ["mare-skin · sample store", `${T}/mare-skin-d.jpg`, 3534, "Sample store"] };
  const Z = L.zoom || 1;
  const vis = (kind, i) => visRaw(kind, i).replace(/^<div class="vis ([a-z]+)" style="([^"]*)"/, (m, c, st) => `<div class="vis ${c}" style="${st.replace(/(-?[\d.]+)px/g, (q, n) => (+n / Z).toFixed(1) + 'px')};zoom:${Z}"`);
  const visRaw = (kind, i) => {
    const V = L.vis;
    if (kind.startsWith("browser:")) {
      const [url, src, hgt, tag] = BROW[kind.split(":")[1]];
      return `<div class="vis br" style="left:${V.x}px;top:${V.y}px;width:${V.w}px"><div class="bar"><i></i><i></i><i></i><span>${url}</span><em>${tag}</em></div><div class="vp" style="height:${V.h / Z}px"><img id="sc${i}" data-h="${hgt}" src="file://${src}"></div>${kind.endsWith("mare") ? `<div class="toast" id="to${i}">✓ Added to bag</div>` : ""}</div>`;
    }
    if (kind === "flow") return `<div class="vis fl" style="left:${V.x}px;top:${V.y}px;width:${V.w}px">${["Web form", "AI reads request", "CRM record", "Quote emailed", "Booked ✓"].map((s, k) => `<div class="nd" id="n${i}_${k}"><b>${k + 1}</b>${s}</div>`).join('<span class="ln"></span>')}</div>`;
    if (kind === "rec") return `<div class="vis rec" style="left:${V.x}px;top:${V.y}px;width:${V.w}px;height:${V.h}px"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><div class="rc"><span></span>REC <em id="tc${i}">00:00:00:00</em></div></div>`;
    if (kind === "brand") return `<div class="vis bd" style="left:${V.x}px;top:${V.y}px;width:${V.w}px"><div class="lg">MARÉ</div><div class="sw">${["#2a2522", "#c46d5e", "#e9b38f", "#d9895b", "#9fb7a6"].map((c, k) => `<span id="sw${i}_${k}" style="background:${c}"></span>`).join("")}</div><div class="ty"><b>Aa</b><span>Fraunces · DM Sans</span></div></div>`;
    if (kind === "social") return `<div class="vis so" style="left:${V.x + V.w - (portrait ? 330 : 360) * Z}px;top:${V.y + 10}px"><div class="sh"><span></span><b>fieldnote.coffee</b></div><div class="si" style="background-image:url(file://${PUB}/samples/films/fieldnote-coffee-reel.jpg)"><div class="hp" id="hp${i}">♥</div></div><div class="sf">♡ &nbsp;💬 &nbsp;↗ <em>New autumn menu is here</em></div></div>`;
    if (kind === "covers") return `<div class="vis cv" style="left:${V.x}px;top:${V.y}px;width:${V.w}px;height:${V.h + 60}px">${COV.map((c, k) => `<img id="cv${i}_${k}" src="file://${PUB}/samples/covers/${c}.jpg">`).join("")}</div>`;
    if (kind === "ota") return `<div class="vis ot" style="left:${V.x + V.w - 400 * Z}px;top:${V.y}px"><div class="oh"><b>Casa Lumen</b><span>Boutique hotel · sample</span></div>${["Direct website", "Airbnb", "Booking.com", "Expedia"].map((c, k) => `<div class="oc" id="oc${i}_${k}"><span>${c}</span><em>Synced ✓</em></div>`).join("")}<div class="ok2" id="ok${i}">New booking · 4 nights · confirmed</div></div>`;
    if (kind === "tasks") return `<div class="vis tk" style="left:${V.x + V.w - 400 * Z}px;top:${V.y}px"><b>Today</b>${["Inbox sorted & replied", "Calendar booked for the week", "Invoices sent", "Supplier research done"].map((c, k) => `<div id="tk${i}_${k}"><i></i>${c}</div>`).join("")}</div>`;
    if (kind === "search") return `<div class="vis se" style="left:${V.x + V.w * .05}px;top:${V.y + 20}px;width:${V.w * .9}px"><div class="sb"><span>🔍</span><em id="q${i}"></em><i class="cur"></i></div><div class="rs" id="rs${i}"><small>casalumen.example › rooms</small><b>Casa Lumen — Boutique Hotel by the Harbour</b><p>14 sea-view rooms, pool & spa. Book direct for the best rate.</p></div></div>`;
    return "";
  };

  const css = `html,body{width:${w}px;height:${h}px;overflow:hidden;background:#0b0a09}
.st{position:relative;width:${w}px;height:${h}px;overflow:hidden;background:radial-gradient(${w}px ${h}px at 70% 30%,#2a221a,#0b0a09);color:#f3ece2;font-family:"Bricolage Grotesque",sans-serif}
.sc{position:absolute;inset:0;opacity:0}.sc video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.shade{position:absolute;inset:0;background:${portrait ? "linear-gradient(180deg,rgba(11,10,9,.55),rgba(11,10,9,.35) 45%,rgba(11,10,9,.85) 70%)" : "linear-gradient(90deg,rgba(11,10,9,.82),rgba(11,10,9,.25) 55%,rgba(11,10,9,.55)),linear-gradient(0deg,rgba(11,10,9,.7),transparent 40%)"}}
.tx{position:absolute;left:${L.tx}px;top:${L.ty}px;width:${L.tw}px;${portrait ? "" : "text-align:left"}}
.k{font:500 ${L.k}px/1 "Space Grotesk",sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#ff8a4c;margin-bottom:${L.k}px}
.h{font:800 ${L.h}px/.95 Syne,sans-serif;letter-spacing:-.02em;overflow:hidden;padding-bottom:.08em}.h span{display:inline-block}
.p{font-size:${L.p}px;line-height:1.35;opacity:.88;margin-top:${L.p * .7}px;max-width:${L.tw}px}
.vis{position:absolute}
.br{border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 40px 90px -30px rgba(0,0,0,.85)}.br .bar{height:30px;background:#ece7df;display:flex;align-items:center;gap:6px;padding:0 12px;color:#6b655c;font:500 11px "Space Grotesk",sans-serif}.br .bar i{width:9px;height:9px;border-radius:50%;background:#d2cabd}.br .bar span{margin-left:10px;flex:1;background:#fff;border-radius:6px;padding:3px 10px}.br .bar em{font-style:normal;background:#111;color:#fff;border-radius:99px;padding:3px 8px;font-size:10px}
.br .vp{overflow:hidden;position:relative}.br img{position:absolute;left:0;top:0;width:100%}
.toast{position:absolute;right:16px;top:46px;background:#2a2522;color:#fff;font:600 14px "DM Sans",sans-serif;padding:10px 14px;border-radius:10px;opacity:0}
.fl{display:flex;flex-direction:column;gap:0}.nd{display:flex;align-items:center;gap:12px;margin:0;background:rgba(20,20,24,.82);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:${portrait ? 10 : 12}px 16px;font:600 ${portrait ? 18 : 19}px "Bricolage Grotesque";backdrop-filter:blur(6px);opacity:.25;transform:translateX(30px)}
.nd b{width:30px;height:30px;border-radius:8px;background:#5B8DEF;display:grid;place-items:center;font-size:14px}.nd.on{opacity:1;transform:none;border-color:#7CF2C4}.nd.on b{background:#30A46C}.ln{width:2px;height:${portrait ? 6 : 8}px;background:rgba(255,255,255,.3);margin-left:30px}
.rec i{position:absolute;width:44px;height:44px;border:3px solid #fff}.rec .c1{left:0;top:0;border-right:0;border-bottom:0}.rec .c2{right:0;top:0;border-left:0;border-bottom:0}.rec .c3{left:0;bottom:0;border-right:0;border-top:0}.rec .c4{right:0;bottom:0;border-left:0;border-top:0}
.rc{position:absolute;left:24px;top:20px;font:600 16px "Space Grotesk",sans-serif;display:flex;gap:10px;align-items:center}.rc span{width:12px;height:12px;border-radius:50%;background:#e5484d}.rc em{font-style:normal;opacity:.85}
.bd{background:#f7f1ea;color:#2a2522;border-radius:16px;padding:28px;box-shadow:0 40px 80px -30px rgba(0,0,0,.8)}.bd .lg{font:400 ${portrait ? 64 : 72}px Fraunces;letter-spacing:.1em}.bd .sw{display:flex;gap:8px;margin:16px 0}.bd .sw span{flex:1;height:58px;border-radius:10px;transform:scaleY(0);transform-origin:bottom}.bd .ty{display:flex;align-items:baseline;gap:14px}.bd .ty b{font:400 54px Fraunces}.bd .ty span{font:500 14px "DM Sans"}
.so{width:${portrait ? 330 : 360}px;background:#fff;color:#111;border-radius:16px;overflow:hidden;box-shadow:0 40px 80px -30px rgba(0,0,0,.8)}.sh{display:flex;align-items:center;gap:10px;padding:10px 12px;font:600 14px "DM Sans"}.sh span{width:28px;height:28px;border-radius:50%;background:linear-gradient(45deg,#f5a524,#e5484d,#7c66dc)}
.si{height:${portrait ? 230 : 250}px;background-size:cover;background-position:center;position:relative}.hp{position:absolute;left:50%;top:50%;font-size:120px;color:#fff;transform:translate(-50%,-50%) scale(0);text-shadow:0 10px 30px rgba(0,0,0,.4)}.sf{padding:12px;font:500 15px "DM Sans"}.sf em{font-style:normal;opacity:.7;margin-left:6px}
.cv img{position:absolute;width:${portrait ? 170 : 175}px;left:50%;top:0;box-shadow:0 30px 50px -20px rgba(0,0,0,.8);border-radius:2px 5px 5px 2px;transform-origin:50% 120%}
.ot,.tk{width:400px;background:rgba(255,255,255,.96);color:#1a1a1a;border-radius:16px;padding:18px;box-shadow:0 40px 80px -30px rgba(0,0,0,.8);font-family:"DM Sans"}.oh{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}.oh b{font:400 26px Fraunces}.oh span{font-size:12px;opacity:.6}
.oc{display:flex;justify-content:space-between;padding:11px 4px;border-bottom:1px solid #eee;font-size:16px}.oc em{font-style:normal;color:#30A46C;font-weight:700;opacity:0}.ok2{margin-top:12px;background:#e8f3f1;color:#1f5a52;border-radius:10px;padding:12px;font-weight:700;opacity:0}
.tk b{font:400 26px Fraunces;display:block;margin-bottom:8px}.tk div{display:flex;gap:12px;align-items:center;padding:11px 0;border-bottom:1px solid #eee;font-size:17px}.tk i{width:22px;height:22px;border-radius:6px;border:2px solid #bbb;flex:none;display:grid;place-items:center;font-style:normal;color:#fff;font-size:14px}.tk div.on i{background:#30A46C;border-color:#30A46C}.tk div.on i:after{content:"✓"}.tk div.on{color:#888;text-decoration:line-through}
.se .sb{background:#fff;color:#222;border-radius:999px;padding:16px 24px;display:flex;gap:12px;align-items:center;font:500 20px "DM Sans";box-shadow:0 30px 60px -20px rgba(0,0,0,.7)}.cur{width:2px;height:24px;background:#222}
.rs{margin-top:16px;background:#fff;color:#222;border-radius:14px;padding:18px 22px;font-family:"DM Sans";opacity:0}.rs small{color:#1a7f37}.rs b{display:block;color:#1a0dab;font-size:21px;font-weight:500;margin:4px 0}.rs p{font-size:15px;color:#555}
.logo{position:absolute;left:${L.logo[0]}px;top:${L.logo[1]}px;font:700 ${L.k + 2}px "Space Grotesk",sans-serif;letter-spacing:.22em;opacity:0}
.idx{position:absolute;right:${L.logo[0]}px;top:${L.logo[1]}px;font:500 ${L.k + 2}px "Space Grotesk",sans-serif;letter-spacing:.12em;opacity:0}
.pb{position:absolute;left:0;bottom:0;height:4px;background:#ff8a4c}
.grain{position:absolute;inset:0;background:${GRAIN};opacity:.14;mix-blend-mode:overlay;pointer-events:none}
.end{position:absolute;inset:0;opacity:0;display:flex;flex-direction:column;justify-content:flex-start;align-items:${portrait ? "center" : "flex-start"};padding:${portrait ? `${L.ty}px ${L.tx}px 0` : `${L.ty}px 60px 0 ${L.tx}px`};text-align:${portrait ? "center" : "left"}}
.end .big{font:800 ${L.h * 1.05}px/.9 Syne;letter-spacing:-.02em}.end .big em{font-style:normal;color:#ff8a4c}.end .ln2{margin-top:${L.p}px;font:500 ${L.k + 3}px/1.8 "Space Grotesk",sans-serif;letter-spacing:.08em;opacity:.8;max-width:${L.tw}px}
.end .cta{margin-top:${L.p * 1.4}px;font-size:${L.p * 1.3}px}`;

  const word = (s) => s.split(" ").map((x) => `<span>${x}</span>`).join(" ");
  const scenes = [
    `<div class="sc" id="sc_i0"><video id="v_i0" src="file://${T}/c2890.mp4" muted preload="auto"></video><div class="shade"></div>
     <div class="tx"><div class="k" id="w0" style="font-size:${L.p * 1.2}px;letter-spacing:.12em">Welcome to</div><div class="h" id="w1" style="font-size:${L.h * 1.15}px">${word("Jaslinda Agency")}</div><div class="p" id="w2">Where we meet all your needs.</div></div></div>`,
    `<div class="sc" id="sc_i1"><video id="v_i1" src="file://${T}/c44786a.mp4" muted preload="auto"></video><div class="shade"></div>
     <div class="tx"><div class="k">One studio · every service</div><div class="h" id="w3" style="font-size:${Math.floor(L.h * .9)}px">${word("From website design…")}</div><div class="p" id="w4">…to AI, video, marketing, publishing and travel &amp; OTA platforms.</div></div></div>`,
    ...SERV.map(([t, sub, clip, v], i) => `<div class="sc" id="sc${i}">${clip ? `<video id="v${i}" src="file://${T}/${clip}.mp4" muted preload="auto"></video>` : ""}<div class="shade"></div>
     <div class="tx"><div class="k">${String(i + 1).padStart(2, "0")} / ${SERV.length}</div><div class="h" id="h${i}" style="font-size:${Math.min(L.h, Math.floor(L.tw / (Math.max(...t.split(" ").map((x) => x.length)) * 1.1)))}px">${word(t)}</div><div class="p" id="p${i}">${sub}</div></div>${vis(v, i)}</div>`),
  ].join("");
  const end = `<div class="end" id="end"><div class="k">Welcome to</div><div class="big">Jaslinda<br><em>Agency.</em></div><div class="ln2">Websites · AI automation · Video · Branding · Marketing · E-commerce · Publishing · Travel &amp; OTA · Virtual assistance · SEO</div><div class="cta">Let's build what's next.</div></div>`;
  const body = `<div class="st">${scenes}${end}<div class="pb" id="pb"></div><div class="grain"></div></div>`;

  const script = `
const cl=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-x,3),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,$=id=>document.getElementById(id);
const INTRO=${INTRO},SEG=${SEG},N=${SERV.length},DUR=${DUR},KINDS=${JSON.stringify(SERV.map((s) => s[3]))};
const win=[["i0",0,6],["i1",6,INTRO],...KINDS.map((_,i)=>[String(i),INTRO+i*SEG,INTRO+(i+1)*SEG])];
function words(el,l,d=.09){if(!el)return;[...el.querySelectorAll("span")].forEach((s,k)=>{const q=eo(cl((l-k*d)/.35));s.style.transform="translateY("+(1-q)*110+"%)";s.style.opacity=q;});}
function fade(el,l,a=0){if(el){const q=eo(cl((l-a)/.4));el.style.opacity=q;el.style.transform="translateY("+(1-q)*14+"px)";}}
const seekV=(v,t)=>new Promise(r=>{if(!v||Math.abs(v.currentTime-t)<.001)return r();const f=()=>{v.removeEventListener("seeked",f);r();};v.addEventListener("seeked",f);v.currentTime=t;});
window.seek=async t=>{const jobs=[];
 for(const [k,a,b] of win){const el=$("sc_"+k)||$("sc"+k);const op=cl(Math.min((t-a+.25)/.3,(b+.05-t)/.3));el.style.opacity=k==="i0"?cl((b+.35-t)/.35):op;
  const v=$("v_"+k)||$("v"+k);if(v&&op>0){const lt=Math.max(0,t-a+.35);const d=v.duration||5;jobs.push(seekV(v,Math.min(d-.05,lt*(k==="i0"?.92:1))));v.style.transform="scale("+(1.1-.08*cl((t-a)/(b-a)))+")";}}
 // intro titles
 fade($("w0"),t,.3);words($("w1"),t-.9,.18);fade($("w2"),t,2.6);words($("w3"),t-6.2);fade($("w4"),t,7.4);
 // services
 for(let i=0;i<N;i++){const a=INTRO+i*SEG,l=t-a;if(l<-.5||l>SEG+.5)continue;const u=cl(l/SEG);words($("h"+i),l-.05);fade($("p"+i),l,.45);
  const vis=$("sc"+i).querySelector(".vis");if(vis){const q=eo(cl((l-.25)/.6));vis.style.opacity=q;vis.style.transform=(vis.style.transform.includes("translate")?"":"")+"translateY("+(1-q)*40+"px)";}
  const k=KINDS[i];
  if(k.startsWith("browser")){const im=$("sc"+i);const img=$("sc"+i).querySelector("img");const vp=img.parentElement;const H=+img.dataset.h*vp.clientWidth/1440;img.style.transform="translateY("+(-eio(cl((l-.5)/2.6))*Math.min(H-vp.clientHeight,vp.clientHeight*2.2))+"px)";const to=$("to"+i);if(to)to.style.opacity=cl((l-2.2)/.2);}
  if(k==="flow")for(let n=0;n<5;n++)$("n"+i+"_"+n).classList.toggle("on",l>.5+n*.45);
  if(k==="rec"){const f=Math.floor(l*25);$("tc"+i).textContent="00:00:"+String(Math.floor(f/25)).padStart(2,"0")+":"+String(f%25).padStart(2,"0");}
  if(k==="brand")for(let n=0;n<5;n++)$("sw"+i+"_"+n).style.transform="scaleY("+eo(cl((l-.7-n*.12)/.4))+")";
  if(k==="social"){const q=cl((l-1.4)/.5);$("hp"+i).style.transform="translate(-50%,-50%) scale("+(q<1?Math.sin(q*Math.PI)*1.3:0)+")";}
  if(k==="covers")for(let n=0;n<5;n++){const q=eo(cl((l-.4-n*.1)/.7));const ang=(n-2)*12*q;$("cv"+i+"_"+n).style.transform="translateX(-50%) rotate("+ang+"deg) translateY("+(1-q)*60+"px)";$("cv"+i+"_"+n).style.zIndex=n===2?5:5-Math.abs(n-2);}
  if(k==="ota"){for(let n=0;n<4;n++)$("oc"+i+"_"+n).querySelector("em").style.opacity=cl((l-.8-n*.3)/.2);$("ok"+i).style.opacity=cl((l-2.2)/.3);}
  if(k==="tasks")for(let n=0;n<4;n++)$("tk"+i+"_"+n).classList.toggle("on",l>.9+n*.45);
  if(k==="search"){const q="boutique hotel by the harbour";$("q"+i).textContent=q.slice(0,Math.floor(cl((l-.5)/1.3)*q.length));const r=eo(cl((l-2)/.4));$("rs"+i).style.opacity=r;$("rs"+i).style.transform="translateY("+(1-r)*16+"px)";}
 }
 const e=t-(INTRO+N*SEG);$("end").style.opacity=cl((e+.3)/.5);
 $("pb").style.width=(t/DUR*100)+"%";$("pb").style.opacity=e>0?0:1;
 await Promise.all(jobs);};`;
  return { id, w, h, dur: DUR, poster: 2.6, crf: 24, html: doc({ head: fonts("syne", "bricolage-grotesque", "fraunces", "dm-sans", "space-grotesk"), css, body, script: "" }).replace("</body>", `<script>${script}</script></body>`) };
}

export const FILMS = [
  film("welcome", 1600, 900, { tx: 820, ty: 56, tw: 640, k: 13, h: 70, p: 20, logo: [60, 46], zoom: .78, vis: { x: 820, y: 268, w: 640, h: 200 } }),
  film("welcome-mobile", 720, 1280, { tx: 84, ty: 120, tw: 552, k: 15, h: 62, p: 20, logo: [84, 40], zoom: .68, vis: { x: 84, y: 318, w: 552, h: 150 } }),
];
