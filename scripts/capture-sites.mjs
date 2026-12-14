#!/usr/bin/env node
/**
 * Portfolio intake: visit real client websites, capture desktop + mobile
 * screenshots, and scaffold a "client" project entry for each.
 *
 *   npm i -D playwright && npx playwright install chromium   (first time only)
 *   npm run capture -- https://example.com https://another.com
 *   # or list URLs one per line in scripts/sites.txt and run: npm run capture
 *
 * Output:
 *   public/uploads/work/<slug>-desktop.jpg, <slug>-mobile.jpg, <slug>-full.jpg
 *   content/projects/<slug>.json   (only created if it doesn't exist yet)
 *
 * The scaffold records what the site says about itself (title, meta description,
 * headings) as notes. A person must still write the project description,
 * objective and decisions before setting "featured": true — never invent results.
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const listFile = path.join(root, "scripts", "sites.txt");
const urls = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs.existsSync(listFile) ? fs.readFileSync(listFile, "utf8").split("\n").map((s) => s.trim()).filter((s) => s && !s.startsWith("#")) : [];

if (!urls.length) { console.error("No URLs given. Pass them as arguments or list them in scripts/sites.txt"); process.exit(1); }

const outDir = path.join(root, "public", "uploads", "work");
fs.mkdirSync(outDir, { recursive: true });
const slugify = (u) => new URL(u).hostname.replace(/^www\./, "").replace(/[^a-z0-9]+/gi, "-").replace(/(^-|-$)/g, "").toLowerCase();

const browser = await chromium.launch();
for (const raw of urls) {
  const url = /^https?:\/\//.test(raw) ? raw : `https://${raw}`;
  const slug = slugify(url);
  process.stdout.write(`→ ${url} … `);
  try {
    const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    await desktop.goto(url, { waitUntil: "networkidle", timeout: 60000 }).catch(() => desktop.waitForLoadState("load"));
    await desktop.waitForTimeout(2500);
    // Dismiss common cookie banners so they don't dominate the preview.
    for (const label of ["Accept", "Accept all", "I agree", "Got it", "OK"]) {
      const b = desktop.getByRole("button", { name: label, exact: false }).first();
      if (await b.isVisible().catch(() => false)) { await b.click().catch(() => {}); break; }
    }
    await desktop.screenshot({ path: path.join(outDir, `${slug}-desktop.jpg`), type: "jpeg", quality: 82 });
    await desktop.screenshot({ path: path.join(outDir, `${slug}-full.jpg`), type: "jpeg", quality: 72, fullPage: true }).catch(() => {});
    const info = await desktop.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
      headings: Array.from(document.querySelectorAll("h1, h2")).map((h) => h.textContent?.trim()).filter(Boolean).slice(0, 8),
      generator: document.querySelector('meta[name="generator"]')?.getAttribute("content") ?? "",
      shopify: Boolean(window.Shopify), wp: Boolean(document.querySelector('link[href*="wp-content"]')),
      wix: Boolean(document.querySelector('meta[name="generator"][content*="Wix"]')),
      webflow: document.documentElement.hasAttribute("data-wf-site"),
      squarespace: Boolean(document.querySelector('script[src*="squarespace"]')),
    }));
    await desktop.close();

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await mobile.goto(url, { waitUntil: "networkidle", timeout: 60000 }).catch(() => mobile.waitForLoadState("load"));
    await mobile.waitForTimeout(2000);
    await mobile.screenshot({ path: path.join(outDir, `${slug}-mobile.jpg`), type: "jpeg", quality: 82 });
    await mobile.close();

    const platform = info.shopify ? "Shopify" : info.wp ? "WordPress" : info.wix ? "Wix" : info.webflow ? "Webflow" : info.squarespace ? "Squarespace" : info.generator || "";
    const file = path.join(root, "content", "projects", `${slug}.json`);
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, JSON.stringify({
        slug, title: info.title.split(/[|–—-]/)[0].trim() || slug, subtitle: "Website design & development",
        type: "client", featured: false, order: 0, url,
        departments: ["web-design-technology"], services: ["website-design-and-development"], categories: ["website-design"],
        summary: "TODO — describe the project after reviewing the live site.",
        objective: "TODO", decisions: [], deliverables: [], tools: platform ? [platform] : [], results: [],
        images: [`/uploads/work/${slug}-desktop.jpg`, `/uploads/work/${slug}-mobile.jpg`], video: "",
        art: { kind: "browser", bg: "#0D0C0A", fg: "#EFE9DF", accent: "#F2471B", muted: "#2a2723", headline: info.title.slice(0, 40), sub: new URL(url).hostname },
        _intake: { capturedAt: new Date().toISOString(), title: info.title, metaDescription: info.description, headings: info.headings, detectedPlatform: platform },
      }, null, 2));
    }
    console.log(`ok (${platform || "platform unknown"})`);
  } catch (e) {
    console.log(`failed: ${e.message}`);
  }
}
await browser.close();
