// Homepage showreel built from screenshots of real client websites.
import { doc, fonts, GRAIN } from "./kit.mjs";
const W = "/home/user/jaslinda-agency/public/uploads/work";
const SITES = [
  ["eurocycleadventures-com", "Euro Cycle Adventures", "Squarespace", 5283],
  ["faithptwellness-com", "Faith Physical Therapy & Wellness", "Website", 6417],
  ["nicelandscapes-ca", "Nice Landscapes", "Wix", 5395],
  ["sarnova-website-fd5a90-webflow-io", "Sarnova Interior Design", "Webflow", 6819],
  ["biomafootwear-com", "Bioma Footwear Solutions", "Website", 5598],
  ["ridejubeez-com", "Jubeez Transportation", "Wix", 5310],
  ["thewayweusedtomove-com", "The Way We Used To Move", "Landing page", 3577],
];
const SEG = 4.2;
const PRE = `<script>const cl=x=>Math.max(0,Math.min(1,x)),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,eo=x=>1-Math.pow(1-x,3);</script>`;
function reel(id, w, h, win, ph) {
  const css = `html,body{width:${w}px;height:${h}px;overflow:hidden;background:#0d0c0a}
.st{position:relative;width:${w}px;height:${h}px;overflow:hidden;background:radial-gradient(${w}px ${h}px at 70% 40%,#25201a,#0d0c0a)}
.s{position:absolute;inset:0;opacity:0}
.bw{position:absolute;left:${win.x}px;top:${win.y}px;width:${win.w}px;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 40px 100px -30px rgba(0,0,0,.8);transform-origin:50% 50%}
.bar{height:${win.bar}px;background:#ece7df;display:flex;align-items:center;gap:8px;padding:0 16px}.bar i{width:11px;height:11px;border-radius:50%;background:#d7d0c5}
.url{margin-left:14px;flex:1;height:${win.bar - 16}px;border-radius:7px;background:#fff;font:500 ${Math.round(win.bar * .36)}px "JetBrains Mono",monospace;color:#6b655c;display:flex;align-items:center;padding:0 12px}
.vp{height:${win.h}px;overflow:hidden;position:relative}.vp img{position:absolute;left:0;top:0;width:100%}
.ph{position:absolute;left:${ph.x}px;top:${ph.y}px;width:${ph.w}px;border-radius:${ph.w * .14}px;background:#111;padding:${ph.w * .035}px;box-shadow:0 30px 60px -20px rgba(0,0,0,.8)}
.ph div{border-radius:${ph.w * .11}px;overflow:hidden;aspect-ratio:1170/1992}.ph img{width:100%;display:block}
.grain{position:absolute;inset:0;background:${GRAIN};opacity:.18;mix-blend-mode:overlay}`;
  const body = SITES.map(([slug, name], i) => `<div class="s" id="s${i}"><div class="bw" id="b${i}"><div class="bar"><i></i><i></i><i></i><div class="url">${slug.includes("webflow") ? "sarnova-website.webflow.io" : slug.replace(/-(com|ca)$/, ".$1")}</div></div><div class="vp"><img id="im${i}" src="file://${W}/${slug}-full.jpg"></div></div>
${ph ? `<div class="ph" id="p${i}"><div><img src="file://${W}/${slug}-mobile.jpg"></div></div>` : ""}</div>`).join("") + `<div class="grain"></div>`;
  const script = `const S=${JSON.stringify(SITES.map((x) => x[3]))},SEG=${SEG},N=S.length,VW=${win.w},VH=${win.h};
window.seek=t=>{for(let i=0;i<N;i++){const a=i*SEG,l=(t-a)/SEG;const vis=cl(Math.min((t-a+.5)/.5,(a+SEG+.5-t)/.5));
const el=document.getElementById("s"+i);el.style.opacity=(i===0&&t<SEG)?cl((a+SEG+.5-t)/.5):(i===N-1&&t>a)?cl((t-a+.5)/.5):vis;
const fullH=S[i]*VW/1440,maxY=Math.min(fullH-VH,VH*2.6);const y=eio(cl((l-.12)/.8))*maxY;document.getElementById("im"+i).style.transform="translateY("+(-y)+"px)";
document.getElementById("b"+i).style.transform="translateY("+((1-eo(cl(l*3+.5)))*40)+"px) scale("+(1.0+cl(l)*.03)+")";
const p=document.getElementById("p"+i);if(p)p.style.transform="translateY("+((1-eo(cl(l*2.5+.3)))*80-cl(l)*20)+"px)";}};`;
  return { id, w, h, dur: SITES.length * SEG, poster: .9 * SEG, crf: 26, html: doc({ head: fonts() + PRE, css, body: `<div class="st">${body}</div><script>${script}</script>` }) };
}
export const FILMS = [
  reel("showreel", 1600, 900, { x: 640, y: 56, w: 800, h: 420, bar: 36 }, { x: 1360, y: 170, w: 200 }),
  reel("showreel-mobile", 720, 1280, { x: 70, y: 96, w: 560, h: 290, bar: 30 }, { x: 520, y: 170, w: 140 }),
];
