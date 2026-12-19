// Sample films cut from real stock footage (Mixkit, free licence) with titles and captions.
// 1) `node footfilm.mjs prep` cuts each shot into tmp/ff/  2) render with render-films.mjs (FILMS_MODULE=footfilm.mjs).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { doc, fonts, GRAIN, ROOT } from "./kit.mjs";

const RAW = process.env.RAW || "./mk/raw";
const FF = path.join(ROOT, "tmp/ff");
const H = 1280, V = 720;

// Bottle illustration for end cards (product is fictional, so it is drawn, not photographed).
const bottle = (c1, c2, name, w = 150) => `<svg viewBox="0 0 200 260" style="width:${w}px"><defs><linearGradient id="bg${c1.slice(1)}" x1="0" x2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><ellipse cx="100" cy="248" rx="62" ry="8" fill="#000" opacity=".25"/><rect x="82" y="16" width="36" height="42" rx="6" fill="#2a2522"/><rect x="52" y="56" width="96" height="188" rx="22" fill="url(#bg${c1.slice(1)})"/><rect x="66" y="118" width="68" height="74" rx="4" fill="#fff" opacity=".9"/><text x="100" y="152" text-anchor="middle" font-family="Fraunces" font-size="15" font-weight="600" fill="#2a2522">${name[0]}</text><text x="100" y="172" text-anchor="middle" font-family="DM Sans" font-size="8" letter-spacing="2" fill="#2a2522">${name[1]}</text><rect x="60" y="70" width="8" height="150" rx="4" fill="#fff" opacity=".35"/></svg>`;

export const DEFS = [
  {
    id: "mare-glow-serum-ad", w: H, h: V, poster: 6.5, style: "ad",
    shots: [[45160, 0.5, 3], [50426, 3, 3], [51185, 6, 3], [33201, 6, 3.2]],
    caps: [[0.3, 2.8, "Tired skin by 3pm?", "k"], [3.2, 5.8, "Meet Glow Serum.", "t"], [6.2, 8.8, "Vitamin C. Three drops.", "t"], [9.2, 11.8, "Skin that looks rested.", "t"]],
    end: { t: 12.2, dur: 14, bg: "#f3e6da", html: `<div class="ec ad">${bottle("#e9b38f", "#c97a4f", ["MARÉ", "GLOW SERUM"], 170)}<div><div class="eb">MARÉ</div><div class="et">Glow Serum</div><div class="eu">Shop now · mare-skin.example</div></div></div>` },
  },
  {
    id: "casa-lumen-travel-promo", w: H, h: V, poster: 1.5, style: "travel",
    shots: [[2890, 0, 3.2], [4047, 1, 2.6], [6837, 2, 2.6], [2597, 1, 2.4], [34613, 0.5, 2.4]],
    caps: [[0.4, 3.0, "Casa Lumen", "big"], [3.4, 5.6, "Fourteen rooms by the water", "t"], [6.0, 8.2, "Slow mornings. Long swims.", "t"], [8.6, 10.6, "Old-town evenings", "t"]],
    end: { t: 13.0, dur: 15, bg: "#1f2a2b", html: `<div class="ec tr"><div class="eb">Casa <i>Lumen</i></div><div class="eu">Boutique hotel · Book direct for the best rate</div></div>` },
  },
  {
    id: "harbor-estates-property-film", w: H, h: V, poster: 4, style: "estate",
    shots: [[24945, 2, 3], [47286, 3, 3], [4045, 2, 2.6], [4029, 4, 2.4], [4488, 3, 2.4]],
    caps: [[0.4, 2.8, "The Garden Villa · Harbourside", "k"], [3.2, 5.8, "4 bed · 3 bath · 0.4 acres", "t"], [6.2, 8.4, "Pool terrace and gardens", "t"], [8.8, 13, "Light-filled rooms throughout", "t"]],
    end: { t: 13.2, dur: 15, bg: "#132036", html: `<div class="ec es"><div class="eb">Harbor <b>Estates</b></div><div class="et">$845,000</div><div class="eu">Book a viewing · harbor-estates.example</div></div>` },
  },
  {
    id: "ember-oak-promo", w: H, h: V, poster: 3.8, style: "food",
    shots: [[47555, 4, 2.4], [15875, 0, 2.4], [13261, 4, 2.4], [32457, 2, 2.4], [4043, 3, 2.4], [39535, 3, 2.4]],
    caps: [[0.3, 2.3, "Cooked over live fire", "big"], [2.7, 4.7, "A kitchen that never rushes", "t"], [5.1, 7.1, "Seasonal plates", "t"], [7.5, 9.5, "Wood smoke & natural wine", "t"], [9.9, 12, "Tables from 5pm", "t"]],
    end: { t: 14.1, dur: 16, bg: "#141110", html: `<div class="ec fo"><div class="eb">Ember <span>&amp;</span> Oak</div><div class="eu">Book a table · Old Town</div></div>` },
  },
  {
    id: "fieldnote-coffee-reel", w: V, h: H, poster: 4.2, style: "reel",
    shots: [[3572, 2, 2], [3576, 2, 2], [810, 6, 2.6], [41859, 3, 2], [223, 2, 2]],
    caps: [[0.2, 2, "how we pull the perfect flat white ☕", "r"], [2.1, 4, "1. tamp it firm", "r"], [4.1, 6.5, "2. silky microfoam", "r"], [6.6, 8.5, "3. pour slow", "r"], [8.6, 10.5, "new autumn menu is live", "r"]],
    end: { t: 10.6, dur: 12, bg: "#e9d9c4", html: `<div class="ec cf"><div class="eb">FIELDNOTE</div><div class="eu">coffee roasters · open 7–5</div></div>` },
  },
  {
    id: "tidewater-ugc-ad", w: V, h: H, poster: 2.5, style: "ugc", handle: "@tidewater.kayak",
    shots: [[23196, 3, 3.4], [23935, 4, 3.4], [1903, 2, 2.2], [7899, 2, 2.2]],
    caps: [[0.3, 3.3, "POV: you finally booked the sea caves tour", "u"], [3.5, 6.9, "all the gear's included + the guides are amazing", "u"], [7.0, 9.6, "booked it in like a minute. go. 🛶", "u"]],
    end: { t: 11.2, dur: 13, bg: "#0e2a33", html: `<div class="ec tw"><div class="eb">TIDEWATER<span>.</span></div><div class="et">Sea-kayak tours from $45</div><div class="eu">Book online in 60 seconds</div></div>` },
  },
  {
    id: "lumen-drop-ugc", w: V, h: H, poster: 4.5, style: "ugc", handle: "@lumendrop",
    shots: [[50422, 2, 3.6], [50406, 2, 3.6], [51185, 8, 3.4], [45160, 1, 2.2], [50426, 8, 2.4]],
    caps: [[0.3, 3.6, "my skin used to look SO tired by 3pm", "u"], [3.8, 7.2, "then I started using this 👀", "u"], [7.4, 10.8, "3 drops, morning + night. that's it", "u"], [11.0, 15.0, "2 weeks later? honestly glowing ✨", "u"]],
    end: { t: 15.0, dur: 17, bg: "#2a1a16", html: `<div class="ec ld">${bottle("#ffb98a", "#e0743f", ["LUMEN", "DROP SERUM"], 190)}<div class="eb">Lumen Drop</div><div class="eu">Shop the serum · link in bio</div></div>` },
  },
];

const css = (f) => `html,body{width:${f.w}px;height:${f.h}px;overflow:hidden;background:#000}
.st{position:relative;width:${f.w}px;height:${f.h}px;overflow:hidden;font-family:"Bricolage Grotesque",sans-serif;color:#fff}
.sh{position:absolute;inset:0;opacity:0}.sh video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.vg{position:absolute;inset:0;background:${f.w > f.h ? "linear-gradient(0deg,rgba(0,0,0,.55),transparent 45%)" : "linear-gradient(0deg,rgba(0,0,0,.45),transparent 35%,transparent 70%,rgba(0,0,0,.25))"}}
.cap{position:absolute;opacity:0}
.cap.k,.cap.t{left:64px;bottom:64px;font:500 40px/1.1 Fraunces,serif;letter-spacing:-.01em;text-shadow:0 2px 20px rgba(0,0,0,.5)}
.cap.k{font:600 20px "Space Grotesk";letter-spacing:.2em;text-transform:uppercase;bottom:72px}
.cap.big{left:0;right:0;top:42%;text-align:center;font:400 96px/1 Fraunces;text-shadow:0 4px 30px rgba(0,0,0,.4)}
.cap.r{left:40px;right:40px;top:180px;text-align:center;font:800 46px/1.12 "Bricolage Grotesque"}.cap.r span{background:#fff;color:#2a1d12;padding:4px 14px;border-radius:10px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.cap.u{left:44px;right:44px;top:56%;text-align:center;font:800 44px/1.18 "Bricolage Grotesque";-webkit-text-stroke:2px #000;paint-order:stroke fill;text-shadow:0 4px 0 #000}.cap.u b{color:#ffe14d}
.ui{position:absolute;right:22px;bottom:200px;display:flex;flex-direction:column;gap:26px;align-items:center;font:600 15px "DM Sans";text-shadow:0 1px 6px rgba(0,0,0,.6)}.ui i{font-style:normal;font-size:38px;display:block;text-align:center}
.hd{position:absolute;left:24px;bottom:56px;right:110px;font:500 19px/1.4 "DM Sans";text-shadow:0 1px 6px rgba(0,0,0,.7)}.hd b{display:block;font-size:21px}
.pb{position:absolute;left:0;bottom:0;height:4px;background:rgba(255,255,255,.85)}
.end{position:absolute;inset:0;opacity:0;display:flex;align-items:center;justify-content:center;background:${f.end.bg}}
.ec{display:flex;align-items:center;gap:40px;text-align:left}.ec .eb{font:400 64px/1 Fraunces;letter-spacing:.04em}.ec .et{font:500 34px Fraunces;margin-top:10px}.ec .eu{font:500 18px "Space Grotesk";letter-spacing:.14em;text-transform:uppercase;opacity:.75;margin-top:18px}
.ec.ad{color:#2a2522}.ec.tr,.ec.es,.ec.fo{flex-direction:column;text-align:center;gap:0}.ec.tr i{color:#f3c9a6}.ec.es b{color:#c9a45c;font-weight:400}.ec.fo span{color:#e0692e}.ec.fo .eb{font-family:"DM Serif Display";font-size:84px}
.ec.cf{flex-direction:column;color:#2a1d12;gap:0;text-align:center}.ec.cf .eb{font:800 58px Syne;letter-spacing:.04em}
.ec.tw,.ec.ld{flex-direction:column;text-align:center;gap:0}.ec.tw .eb{font:800 60px Syne}.ec.tw span{color:#ff8a3d}.ec.tw .et{font-family:"Space Grotesk";font-size:30px}
.ec.ld .eb{margin-top:24px}.ec.ld .eu{color:#ffcfae}
.grain{position:absolute;inset:0;background:${GRAIN};opacity:.08;mix-blend-mode:overlay}`;

function film(f) {
  let t = 0;
  const shots = f.shots.map(([v, ss, d], k) => { const a = t; t += d; return { k, v, ss, d, a, b: t }; });
  const ugc = f.style === "ugc" || f.style === "reel";
  const capHtml = (c, i) => {
    const [, , text, cls] = c;
    const inner = cls === "r" ? `<span>${text}</span>` : cls === "u" ? text.split(" ").map((w) => `<span class="w">${w}</span>`).join(" ") : text;
    return `<div class="cap ${cls}" id="c${i}">${inner}</div>`;
  };
  const body = `<div class="st">${shots.map((s) => `<div class="sh" id="s${s.k}"><video id="v${s.k}" src="file://${FF}/${f.id}_${s.k}.mp4" muted preload="auto"></video></div>`).join("")}<div class="vg"></div>
${f.caps.map(capHtml).join("")}
${f.style === "ugc" ? `<div class="ui" id="ui"><div><i>♡</i></div><div><i>💬</i></div><div><i>↗</i></div></div><div class="hd" id="hd"><b>${f.handle}</b>sample ad · fictional brand</div>` : ""}
<div class="end" id="end">${f.end.html}</div>${ugc ? `<div class="pb" id="pb"></div>` : ""}<div class="grain"></div></div>`;
  const script = `const cl=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-x,3),$=id=>document.getElementById(id);
const S=${JSON.stringify(shots)},C=${JSON.stringify(f.caps)},E=${f.end.t},D=${f.end.dur},UGC=${ugc};
const seekV=async(v,t)=>{if(v.readyState<2)await new Promise(r=>{v.addEventListener("loadeddata",r,{once:true});v.load();});return new Promise(r=>{if(Math.abs(v.currentTime-t)<.001&&v.readyState>=2)return r();const fn=()=>{v.removeEventListener("seeked",fn);r();};v.addEventListener("seeked",fn);v.currentTime=t;});};
window.seek=async t=>{const jobs=[];
 for(const s of S){const op=cl(Math.min((t-s.a+.25)/.25,(s.b+.25-t)/.25));const el=$("s"+s.k);el.style.opacity=s.k===0?cl((s.b+.25-t)/.25):(s.k===S.length-1&&t>s.b?1:op);
  if(op>0||(s.k===S.length-1&&t>s.b)){const v=$("v"+s.k);jobs.push(seekV(v,Math.max(0,Math.min((v.duration||9)-.05,t-s.a+.25))));const u=cl((t-s.a)/s.d);v.style.transform="scale("+(1.06+.06*(s.k%2?u:1-u))+")";}}
 C.forEach((c,i)=>{const el=$("c"+i);const l=t-c[0];const q=cl(Math.min(l/.3,(c[1]-t)/.25));el.style.opacity=q;
  if(c[3]==="u"){[...el.querySelectorAll(".w")].forEach((w,k)=>{const p=cl((l-k*.09)/.12);w.style.opacity=p>0?1:0;w.style.display="inline-block";w.style.transform="scale("+(p<1?.6+.5*Math.sin(p*Math.PI/2):1)+")";});}
  else el.style.transform="translateY("+(1-eo(cl(l/.5)))*18+"px)";});
 const e=cl((t-E)/.4);$("end").style.opacity=e;$("end").style.transform="scale("+(1.04-.04*eo(e))+")";
 if($("ui")){$("ui").style.opacity=1-e;$("hd").style.opacity=1-e;}if($("pb"))$("pb").style.width=(t/D*100)+"%";
 await Promise.all(jobs);};`;
  return { id: f.id, w: f.w, h: f.h, dur: f.end.dur, poster: f.poster, crf: 23, html: doc({ head: fonts("fraunces", "dm-sans", "space-grotesk", "bricolage-grotesque", "syne", "dm-serif-display"), css: css(f), body }).replace("</body>", `<script>${script}</script></body>`) };
}

export const FILMS = DEFS.map(film);

if (process.argv[2] === "prep") {
  fs.mkdirSync(FF, { recursive: true });
  for (const f of DEFS) {
    if (process.argv[3] && process.argv[3] !== f.id) continue;
    f.shots.forEach(([v, ss, d], k) => {
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", String(ss), "-t", String(d + 0.8), "-i", path.join(RAW, `${v}.mp4`),
        "-vf", `scale=${f.w}:${f.h}:force_original_aspect_ratio=increase,crop=${f.w}:${f.h},fps=25`, "-c:v", "libx264", "-g", "1", "-crf", "20", "-preset", "veryfast", "-an", path.join(FF, `${f.id}_${k}.mp4`)]);
    });
    console.log("prepped", f.id);
  }
}
