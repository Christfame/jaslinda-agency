// Shared helpers for the sample generator: fonts, seeded noise and SVG illustrations.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.dirname(fileURLToPath(import.meta.url));
const FS = path.join(ROOT, "node_modules/@fontsource");

/** <link> tags for the given font families (all weights and italics available). */
export function fonts(...fams) {
  return fams.map((f) => {
    const dir = path.join(FS, f);
    return fs.readdirSync(dir).filter((n) => /^\d{3}(-italic)?\.css$/.test(n))
      .map((n) => `<link rel="stylesheet" href="file://${dir}/${n}">`).join("");
  }).join("");
}

/** Film grain overlay as a data-URI background. */
export const GRAIN = `url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>')}")`;

export function rng(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** Smooth 1-D noise in [-1, 1]. */
export function noise1(seed) {
  const r = rng(seed); const pts = Array.from({ length: 64 }, () => r() * 2 - 1);
  return (x) => { const i = Math.floor(x), f = x - i, a = pts[((i % 64) + 64) % 64], b = pts[(((i + 1) % 64) + 64) % 64]; const t = f * f * (3 - 2 * f); return a + (b - a) * t; };
}

/** A filled ridge path across width w at baseline y with amplitude amp. */
export function ridge(w, h, y, amp, seed, freq = 3, oct = 3) {
  const n = noise1(seed); let d = `M0 ${h} L0 ${y}`;
  for (let x = 0; x <= w; x += w / 120) {
    let v = 0, a = 1, f = freq / w;
    for (let o = 0; o < oct; o++) { v += n(x * f + o * 17.3) * a; a *= 0.45; f *= 2.3; }
    d += ` L${x.toFixed(1)} ${(y - v * amp).toFixed(1)}`;
  }
  return d + ` L${w} ${h} Z`;
}

/** Layered landscape: sky gradient, sun, hills, optional water. */
export function landscape({ w = 1600, h = 900, sky = ["#f6d7b0", "#f3efe6"], sun = null, layers = [], water = null, id = "l", extra = "" }) {
  const hills = layers.map((L, i) => `<path d="${ridge(w, h, L.y, L.amp, L.seed ?? i * 7 + 3, L.freq ?? 3, L.oct ?? 3)}" fill="${L.c}"${L.o ? ` opacity="${L.o}"` : ""}/>`).join("");
  const s = sun ? `<circle cx="${sun.x}" cy="${sun.y}" r="${sun.r}" fill="${sun.c}"${sun.o ? ` opacity="${sun.o}"` : ""}/>` : "";
  const wtr = water ? `<rect x="0" y="${water.y}" width="${w}" height="${h - water.y}" fill="url(#${id}w)"/>` +
    Array.from({ length: 14 }, (_, i) => `<rect x="${(i * 337) % w}" y="${water.y + 12 + i * ((h - water.y) / 15)}" width="${80 + (i * 53) % 220}" height="2" rx="1" fill="#fff" opacity="${0.12 + (i % 3) * 0.06}"/>`).join("") : "";
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%">
<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
${water ? `<linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${water.c[0]}"/><stop offset="1" stop-color="${water.c[1]}"/></linearGradient>` : ""}</defs>
<rect width="${w}" height="${h}" fill="url(#${id}s)"/>${s}${hills}${wtr}${extra}</svg>`;
}

/** Simple round tree. */
export const tree = (x, y, s = 1, c = "#3e5a3a", t = "#5b4636") =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-10" width="8" height="40" fill="${t}"/><ellipse cx="0" cy="-40" rx="34" ry="44" fill="${c}"/><ellipse cx="-12" cy="-52" rx="14" ry="18" fill="#fff" opacity=".08"/></g>`;
/** Cypress tree. */
export const cypress = (x, y, s = 1, c = "#2f4a33") =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -150 C 22 -100 24 -40 16 0 L -16 0 C -24 -40 -22 -100 0 -150Z" fill="${c}"/><rect x="-3" y="0" width="6" height="12" fill="#4b3a2c"/></g>`;
/** Palm tree. */
export const palm = (x, y, s = 1, c = "#2f5a45") =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C 6 -60 14 -110 26 -160" stroke="#6b5440" stroke-width="9" fill="none" stroke-linecap="round"/>${[-150, -110, -60, -20, 20, 60].map((a) => `<path d="M26 -160 q ${Math.cos(a * Math.PI / 180) * 60} ${Math.sin(a * Math.PI / 180) * 40 - 20} ${Math.cos(a * Math.PI / 180) * 110} ${Math.sin(a * Math.PI / 180) * 60 + 20}" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/>`).join("")}</g>`;

/** A modern house elevation (for estates, villas, architects). */
export function house({ x = 0, y = 0, s = 1, wall = "#efe8dc", wall2 = "#d9cfbf", glass = "#ffd79a", trim = "#2b2a27", night = false, pool = true }) {
  const g = night ? glass : "#9fb7c4";
  return `<g transform="translate(${x} ${y}) scale(${s})">
<rect x="-10" y="250" width="760" height="14" fill="${trim}" opacity=".25"/>
<rect x="40" y="90" width="380" height="160" fill="${wall}"/><rect x="40" y="90" width="380" height="14" fill="${trim}"/>
<rect x="70" y="125" width="150" height="100" fill="${g}"/><rect x="236" y="125" width="150" height="100" fill="${g}"/>
${night ? `<rect x="70" y="125" width="316" height="100" fill="url(#hg)" opacity=".7"/>` : `<path d="M70 125 L140 125 L90 225 L70 225Z" fill="#fff" opacity=".35"/><path d="M236 125 L300 125 L256 225 L236 225Z" fill="#fff" opacity=".35"/>`}
<rect x="380" y="20" width="300" height="230" fill="${wall2}"/><rect x="370" y="10" width="330" height="16" fill="${trim}"/>
<rect x="410" y="60" width="240" height="70" fill="${g}"/><rect x="410" y="150" width="110" height="100" fill="${g}"/><rect x="540" y="150" width="110" height="70" fill="${g}"/>
<rect x="410" y="94" width="240" height="3" fill="${trim}" opacity=".5"/>
<rect x="0" y="250" width="740" height="10" fill="${trim}" opacity=".6"/>
${pool ? `<rect x="80" y="268" width="300" height="30" rx="3" fill="${night ? "#2fb6c9" : "#7fd0dc"}"/><rect x="80" y="268" width="300" height="6" fill="#fff" opacity=".4"/>` : ""}
<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3d2"/><stop offset="1" stop-color="#ffb35c"/></linearGradient></defs></g>`;
}

/** Mediterranean villa with arches. */
export function villa({ x = 0, y = 0, s = 1, wall = "#f3e9da", shade = "#e2d2bc", roof = "#c0623d", win = "#5f8794" }) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
<rect x="0" y="60" width="520" height="220" fill="${wall}"/><rect x="380" y="0" width="200" height="280" fill="${shade}"/>
<path d="M-12 64 L260 10 L532 64Z" fill="${roof}"/><path d="M370 6 L480 -30 L592 6Z" fill="${roof}"/>
${[50, 290].map((ax) => `<rect x="${ax - 22}" y="186" width="22" height="62" fill="#5f8a6a"/><rect x="${ax}" y="186" width="44" height="62" fill="${win}"/><rect x="${ax + 44}" y="186" width="22" height="62" fill="#5f8a6a"/>`).join("")}
<path d="M170 280 L170 200 a40 40 0 0 1 80 0 L250 280Z" fill="#7a4a32"/><rect x="208" y="200" width="4" height="80" fill="#5a3422"/>
${[60, 170, 280].map((ax) => `<rect x="${ax - 16}" y="98" width="16" height="54" fill="#5f8a6a"/><rect x="${ax}" y="98" width="40" height="54" fill="${win}"/><rect x="${ax + 40}" y="98" width="16" height="54" fill="#5f8a6a"/>`).join("")}
<rect x="430" y="56" width="44" height="60" fill="${win}"/><rect x="494" y="56" width="44" height="60" fill="${win}"/>
<rect x="420" y="170" width="120" height="90" fill="${win}"/><rect x="410" y="258" width="140" height="8" fill="#d8c7ae"/>
<path d="M0 200 q 40 -40 90 -10 q 40 -30 70 10" fill="#7a9a5a" opacity=".9"/></g>`;
}

/** Kayak with paddler, side view. */
export const kayak = (x, y, s = 1, c = "#e8612c") => `<g transform="translate(${x} ${y}) scale(${s})">
<path d="M-120 0 Q 0 26 120 0 Q 0 12 -120 0Z" fill="${c}"/><ellipse cx="0" cy="-2" rx="22" ry="5" fill="#1d2b33"/>
<rect x="-8" y="-40" width="16" height="36" rx="8" fill="#1d2b33"/><circle cx="0" cy="-50" r="10" fill="#e9b58f"/><path d="M-11 -54 a11 9 0 0 1 22 0Z" fill="#f2c94c"/>
<line x1="-60" y1="10" x2="60" y2="-56" stroke="#1d2b33" stroke-width="4"/><path d="M-60 10 l-14 10 l6 -16Z" fill="#1d2b33"/><path d="M60 -56 l14 -10 l-6 16Z" fill="#1d2b33"/></g>`;

/** Sea cliffs + water scene. */
export function coast({ w = 1600, h = 900, id = "c", sky = ["#bfe0ec", "#f7efe1"], sea = ["#2f8fa8", "#155b74"], kayaks = true, left = true }) {
  const cliffs = (left ? `<path d="M0 ${h * 0.42} C 120 ${h * 0.4} 200 ${h * 0.36} 300 ${h * 0.38} L 360 ${h * 0.62} L0 ${h * 0.64}Z" fill="#c9a77f"/><path d="M0 ${h * 0.46} C 140 ${h * 0.45} 220 ${h * 0.42} 290 ${h * 0.44} L 330 ${h * 0.62} L0 ${h * 0.64}Z" fill="#a98560"/>` : "") + `
<path d="M${w} ${h * 0.36} C ${w - 160} ${h * 0.34} ${w - 320} ${h * 0.38} ${w - 420} ${h * 0.42} L ${w - 480} ${h * 0.62} L ${w} ${h * 0.64}Z" fill="#c9a77f"/><path d="M${w} ${h * 0.42} C ${w - 160} ${h * 0.42} ${w - 290} ${h * 0.44} ${w - 380} ${h * 0.48} L ${w - 420} ${h * 0.62} L ${w} ${h * 0.64}Z" fill="#9c7a57"/>
<path d="M${w - 300} ${h * 0.62} a 60 70 0 0 1 120 0Z" fill="#14485c" opacity=".55"/>`;
  return landscape({ w, h, id, sky, sun: { x: w * 0.62, y: h * 0.28, r: 70, c: "#fff6dc", o: 0.9 },
    layers: [{ y: h * 0.5, amp: 30, c: "#9cc3c9", seed: 4, o: 0.7 }], water: { y: h * 0.6, c: sea },
    extra: cliffs + (kayaks ? kayak(w * 0.42, h * 0.74, 1.3) + kayak(w * 0.58, h * 0.8, 1.1, "#f2c94c") : "") });
}

/** Top-down plated dish. */
export function plate({ cx = 0, cy = 0, r = 160, base = "#f4efe6", food = ["#c8553d", "#e9a23b", "#6b8f4e"], seed = 3 }) {
  const R = rng(seed); let blobs = "";
  for (let i = 0; i < 9; i++) {
    const a = R() * Math.PI * 2, d = R() * r * 0.36, br = r * (0.17 + R() * 0.14), c = food[i % food.length];
    blobs += `<ellipse cx="${cx + Math.cos(a) * d}" cy="${cy + Math.sin(a) * d}" rx="${br}" ry="${br * (0.7 + R() * 0.3)}" transform="rotate(${R() * 180} ${cx + Math.cos(a) * d} ${cy + Math.sin(a) * d})" fill="${c}"/>`;
  }
  for (let i = 0; i < 14; i++) { const a = R() * Math.PI * 2, d = R() * r * 0.45; blobs += `<ellipse cx="${cx + Math.cos(a) * d}" cy="${cy + Math.sin(a) * d}" rx="${r * 0.04}" ry="${r * 0.018}" transform="rotate(${R() * 180} ${cx + Math.cos(a) * d} ${cy + Math.sin(a) * d})" fill="#3f6b2f"/>`; }
  return `<g><circle cx="${cx + r * 0.06}" cy="${cy + r * 0.08}" r="${r}" fill="#000" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${base}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.78}" fill="none" stroke="#000" stroke-opacity=".06" stroke-width="2"/>${blobs}</g>`;
}

/** Cosmetic bottle (dropper) with label. */
export function bottle({ x = 0, y = 0, s = 1, glass = "#d9895b", cap = "#2a2522", label = "#f5efe6", text = "GLOW", sub = "SERUM", id = "b" }) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><defs><linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="${glass}" stop-opacity=".95"/><stop offset=".35" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="${glass}"/><stop offset="1" stop-color="${glass}" stop-opacity=".75"/></linearGradient></defs>
<ellipse cx="0" cy="250" rx="120" ry="16" fill="#000" opacity=".18"/>
<rect x="-26" y="-150" width="52" height="70" rx="10" fill="${cap}"/><rect x="-36" y="-86" width="72" height="34" rx="6" fill="${cap}"/>
<path d="M-90 -40 Q -90 -60 -60 -60 L 60 -60 Q 90 -60 90 -40 L 90 220 Q 90 250 60 250 L -60 250 Q -90 250 -90 220Z" fill="url(#${id}g)"/>
<rect x="-70" y="40" width="140" height="120" rx="4" fill="${label}"/><text x="0" y="96" text-anchor="middle" font-family="Fraunces" font-weight="600" font-size="34" fill="#2a2522">${text}</text><text x="0" y="128" text-anchor="middle" font-family="DM Sans" font-size="13" letter-spacing="4" fill="#2a2522">${sub}</text>
<rect x="-80" y="-50" width="14" height="290" rx="7" fill="#fff" opacity=".25"/></g>`;
}

/** Jar (cream). */
export const jar = ({ x = 0, y = 0, s = 1, body = "#efe4d6", lid = "#c87f56", text = "MARÉ" }) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="120" rx="120" ry="14" fill="#000" opacity=".15"/><rect x="-100" y="-40" width="200" height="40" rx="8" fill="${lid}"/><rect x="-104" y="0" width="208" height="120" rx="14" fill="${body}"/><text x="0" y="70" text-anchor="middle" font-family="Fraunces" font-size="30" font-weight="600" fill="#2a2522">${text}</text><rect x="-90" y="10" width="12" height="100" rx="6" fill="#fff" opacity=".5"/></g>`;

/** Abstract architecture: stacked concrete volumes with cast shadows. */
export function archForm({ w = 800, h = 600, base = "#d8d4cc", dark = "#8f8a82", light = "#efece6", seed = 2, sky = "#e9e6df" }) {
  const R = rng(seed); let g = `<rect width="${w}" height="${h}" fill="${sky}"/>`;
  const gy = h * 0.82; g += `<rect y="${gy}" width="${w}" height="${h - gy}" fill="${base}"/>`;
  let x = w * 0.08;
  for (let i = 0; i < 4; i++) {
    const bw = w * (0.18 + R() * 0.18), bh = h * (0.25 + R() * 0.4), y = gy - bh;
    g += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="${i % 2 ? light : base}"/><rect x="${x + bw}" y="${y + 20}" width="${bw * 0.18}" height="${bh - 20}" fill="${dark}" opacity=".55"/>`;
    if (R() > 0.4) g += `<rect x="${x + bw * 0.15}" y="${y + bh * 0.25}" width="${bw * 0.7}" height="${bh * 0.12}" fill="#2b2a27" opacity=".85"/>`;
    if (R() > 0.5) g += `<rect x="${x + bw * 0.6}" y="${y + bh * 0.55}" width="${bw * 0.25}" height="${bh * 0.45}" fill="#2b2a27" opacity=".8"/>`;
    x += bw * (0.75 + R() * 0.35);
  }
  g += `<path d="M0 ${gy} L ${w} ${gy - 30} L ${w} ${gy} Z" fill="#000" opacity=".06"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%">${g}</svg>`;
}

/** Wrap an SVG fragment in a full svg element. */
export const svg = (w, h, inner, extra = "") => `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%" ${extra}>${inner}</svg>`;

/** Base document shell. */
export function doc({ title = "", head = "", body = "", css = "" }) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>${head}
<style>*{box-sizing:border-box;margin:0;padding:0}html{-webkit-font-smoothing:antialiased}img,svg{display:block}a{color:inherit;text-decoration:none}${css}</style></head><body>${body}</body></html>`;
}
