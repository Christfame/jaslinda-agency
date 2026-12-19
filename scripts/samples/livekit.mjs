// Shared pieces for the live (clickable) sample websites in public/samples/live/<id>/.
import fs from "node:fs";
import path from "node:path";
import { ROOT, GRAIN } from "./kit.mjs";

export const LIVE = process.env.LIVE_OUT || path.join(ROOT, "../../public/samples/live");
const FS = path.join(ROOT, "node_modules/@fontsource");

/** Copies the latin woff2 files of each family into LIVE/fonts and returns @font-face CSS. */
export function fontCSS(...fams) {
  const dst = path.join(LIVE, "fonts"); fs.mkdirSync(dst, { recursive: true });
  let css = "";
  for (const f of fams) {
    for (const n of fs.readdirSync(path.join(FS, f)).filter((x) => /^\d{3}(-italic)?\.css$/.test(x))) {
      const src = fs.readFileSync(path.join(FS, f, n), "utf8");
      for (const block of src.split("@font-face").slice(1)) {
        const m = block.match(/\/\*\s*([a-z0-9-]+-latin-\d{3}-(normal|italic))\s*\*\//) || [];
        const file = (block.match(/url\(\.\/files\/([^)]+\.woff2)\)/) || [])[1];
        if (!file || !/-latin-\d{3}-(normal|italic)\.woff2$/.test(file)) continue;
        fs.copyFileSync(path.join(FS, f, "files", file), path.join(dst, file));
        css += "@font-face" + block.replace(/src:[^;]+;/, `src: url(../fonts/${file}) format('woff2');`).replace(/\/\*[^*]*\*\//g, "").split("}")[0] + "}\n";
      }
    }
  }
  return css;
}

export const img = (id) => `../media/p${id}.jpg`;
export const vid = (id) => `../media/v${id}.mp4`;
export const video = (id, cls = "", extra = "") => `<video class="${cls}" src="${vid(id)}" poster="${img(id)}" autoplay muted loop playsinline ${extra}></video>`;

const RUNTIME = `
// Shared sample-site behaviour: menus, tabs, accordions, modals and demo forms.
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-open]"); if (t) { e.preventDefault(); document.getElementById(t.dataset.open)?.classList.add("open"); document.body.style.overflow = "hidden"; }
  const c = e.target.closest("[data-close]") || (e.target.classList?.contains("modal") ? e.target : null); if (c) { e.preventDefault(); c.closest(".modal")?.classList.remove("open"); document.body.style.overflow = ""; }
  const tab = e.target.closest("[data-tab]"); if (tab) { const g = tab.dataset.group; document.querySelectorAll('[data-group="'+g+'"]').forEach((x) => x.classList.toggle("on", x === tab)); document.querySelectorAll('[data-pane="'+g+'"]').forEach((p) => p.hidden = p.dataset.key !== tab.dataset.tab); }
  const acc = e.target.closest("[data-acc]"); if (acc) acc.parentElement.classList.toggle("open");
  const mm = e.target.closest("[data-menu]"); if (mm) document.body.classList.toggle("menu-open");
  const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute("href").length > 1) { const el = document.querySelector(a.getAttribute("href")); if (el) { e.preventDefault(); el.scrollIntoView({ behavior: "smooth" }); document.body.classList.remove("menu-open"); } }
  if (e.target.closest('a[href="#"]')) e.preventDefault();
});
document.addEventListener("submit", (e) => {
  const f = e.target.closest("form[data-demo]"); if (!f) return; e.preventDefault();
  const ok = f.querySelector(".ok") || document.getElementById(f.dataset.demo); if (ok) { ok.hidden = false; ok.classList.add("show"); }
  const ref = "SMP-" + Math.random().toString(36).slice(2, 7).toUpperCase(); f.querySelectorAll("[data-ref]").forEach((x) => x.textContent = ref);
  f.querySelectorAll("[data-hide-on-ok]").forEach((x) => x.hidden = true);
});
const io = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && x.target.classList.add("in")), { threshold: .12 });
document.querySelectorAll(".rv").forEach((x) => io.observe(x));
`;

const BASE = `*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased}img,video{display:block;max-width:100%}a{color:inherit;text-decoration:none}button,input,select,textarea{font:inherit;color:inherit}button{cursor:pointer;border:0;background:none}
.modal{position:fixed;inset:0;z-index:50;background:rgba(10,10,12,.6);display:none;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(4px)}.modal.open{display:flex}
.rv{opacity:0;transform:translateY(24px);transition:opacity .8s ease,transform .8s ease}.rv.in{opacity:1;transform:none}
.smp{position:fixed;left:14px;bottom:14px;z-index:60;background:rgba(17,17,17,.9);color:#fff;font:600 11px/1.2 system-ui,sans-serif;letter-spacing:.06em;padding:9px 12px;border-radius:999px;display:flex;gap:8px;align-items:center;box-shadow:0 8px 24px -8px rgba(0,0,0,.5)}.smp i{width:7px;height:7px;border-radius:50%;background:#ff5a1f}
[hidden]{display:none!important}@media(max-width:600px){.smp{font-size:9px;padding:7px 10px;left:8px;bottom:8px}}
@media (prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}html{scroll-behavior:auto}}`;

/** Writes LIVE/<id>/index.html. */
export function writeSite({ id, title, fonts = [], css, body, script = "" }) {
  const dir = path.join(LIVE, id); fs.mkdirSync(dir, { recursive: true });
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${title} — sample website by Jaslinda Agency</title><style>${fontCSS(...fonts)}${BASE}${css}</style></head><body>${body}
<div class="smp"><i></i>SAMPLE SITE · FICTIONAL BRAND · BY JASLINDA AGENCY</div>
<script>${RUNTIME}${script}</script></body></html>`;
  fs.writeFileSync(path.join(dir, "index.html"), html);
  return path.join(dir, "index.html");
}
export { GRAIN };

/** Publishes an existing generated concept page as a live page: local fonts, sample badge and shared runtime. */
export function portSite(id, html) {
  const fams = [...new Set([...html.matchAll(/@fontsource\/([a-z0-9-]+)\//g)].map((m) => m[1]))];
  html = html.replace(/<link rel="stylesheet" href="file:[^>]+>/g, "")
    .replace("<head>", '<head><meta name="robots" content="noindex">')
    .replace(/<title>([^<]*)<\/title>/, (m, t) => `<title>${t || id} — sample website by Jaslinda Agency</title>`)
    .replace("<style>", `<style>${fontCSS(...fams)}${BASE}html,body{overflow-x:clip}`)
    .replace("</body>", `<div class="smp"><i></i>SAMPLE SITE · FICTIONAL BRAND · BY JASLINDA AGENCY</div><script>${RUNTIME}</script></body>`);
  const dir = path.join(LIVE, id); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
}
