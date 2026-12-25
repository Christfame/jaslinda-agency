"use client";

/**
 * Where the Jas AI service (worker/) is deployed. Defaults to the live
 * Cloudflare Worker (Workers AI, free allowance) so the GitHub Pages build
 * gets the real conversational Jas with no extra configuration.
 * NEXT_PUBLIC_JAS_ENDPOINT overrides it; set it to "off" for scripted mode.
 */
const configured = (process.env.NEXT_PUBLIC_JAS_ENDPOINT || "").replace(/\/$/, "");
export const JAS_ENDPOINT = configured === "off" ? "" : configured || "https://jaslinda-jas.christfame.workers.dev";

export type Lang = { code: string; label: string };
/** Languages offered for speaking and for translating the page. Typing works in any language. */
export const LANGS: Lang[] = [
  { code: "en-US", label: "English (US)" }, { code: "en-GB", label: "English (UK)" }, { code: "en-NG", label: "English (Nigeria)" },
  { code: "en-AU", label: "English (Australia)" }, { code: "en-IN", label: "English (India)" }, { code: "en-ZA", label: "English (South Africa)" },
  { code: "yo-NG", label: "Yorùbá" }, { code: "ig-NG", label: "Igbo" }, { code: "ha-NG", label: "Hausa" }, { code: "sw-KE", label: "Kiswahili" },
  { code: "es-ES", label: "Español (España)" }, { code: "es-MX", label: "Español (Latinoamérica)" }, { code: "fr-FR", label: "Français" },
  { code: "pt-BR", label: "Português (Brasil)" }, { code: "pt-PT", label: "Português (Portugal)" }, { code: "de-DE", label: "Deutsch" },
  { code: "it-IT", label: "Italiano" }, { code: "nl-NL", label: "Nederlands" }, { code: "pl-PL", label: "Polski" }, { code: "ru-RU", label: "Русский" },
  { code: "uk-UA", label: "Українська" }, { code: "tr-TR", label: "Türkçe" }, { code: "ar-SA", label: "العربية" }, { code: "hi-IN", label: "हिन्दी" },
  { code: "zh-CN", label: "中文 (简体)" }, { code: "ja-JP", label: "日本語" }, { code: "ko-KR", label: "한국어" }, { code: "id-ID", label: "Bahasa Indonesia" },
  { code: "vi-VN", label: "Tiếng Việt" }, { code: "tl-PH", label: "Filipino" }, { code: "am-ET", label: "አማርኛ" }, { code: "zu-ZA", label: "isiZulu" },
];
export const base = (code: string) => code.toLowerCase().split("-")[0];
export const langLabel = (code: string) => LANGS.find((l) => l.code === code)?.label ?? LANGS.find((l) => base(l.code) === base(code))?.label ?? code;
/** Normalises a tag from the browser or the AI to one we can listen in. */
export function pickLang(code: string | undefined | null): string {
  if (!code) return "en-US";
  const exact = LANGS.find((l) => l.code.toLowerCase() === code.toLowerCase());
  if (exact) return exact.code;
  return LANGS.find((l) => base(l.code) === base(code))?.code ?? code;
}

/* ── Speaking ─────────────────────────────────────────────── */

let voicesCache: SpeechSynthesisVoice[] = [];
export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return Promise.resolve([]);
  const v = speechSynthesis.getVoices();
  if (v.length) { voicesCache = v; return Promise.resolve(v); }
  return new Promise((res) => {
    const t = setTimeout(() => res(speechSynthesis.getVoices()), 1200);
    speechSynthesis.onvoiceschanged = () => { clearTimeout(t); voicesCache = speechSynthesis.getVoices(); res(voicesCache); };
  });
}
/** Best available voice on this device for a language: same region first, then natural/neural voices. */
export function bestVoice(code: string): SpeechSynthesisVoice | null {
  const all = voicesCache.length ? voicesCache : (typeof window !== "undefined" && "speechSynthesis" in window ? speechSynthesis.getVoices() : []);
  const want = code.toLowerCase().replace("_", "-");
  const same = all.filter((v) => base(v.lang.replace("_", "-")) === base(want));
  if (!same.length) return null;
  const score = (v: SpeechSynthesisVoice) =>
    (v.lang.toLowerCase().replace("_", "-") === want ? 4 : 0) +
    (/natural|neural|online|premium|enhanced/i.test(v.name) ? 3 : 0) +
    (/google/i.test(v.name) ? 2 : 0) +
    (/female|samantha|serena|sonia|libby|aria|jenny|ava|zira|paulina|helena|amelie|ezinne|abeo|yaa/i.test(v.name) ? 1 : 0);
  return same.sort((a, b) => score(b) - score(a))[0];
}
/** Speaks text in the browser's voice for that language. Resolves false if no voice exists for it. */
export function speakText(text: string, code: string, onLevel: (n: number) => void): Promise<boolean> {
  return new Promise((done) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return done(false);
    const voice = bestVoice(code);
    if (!voice) return done(false);
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice; u.lang = voice.lang; u.rate = 1; u.pitch = 1.05;
    let raf = 0, t0 = 0, kick = 0;
    const tick = (t: number) => { if (!t0) t0 = t; const k = Math.max(0, kick - (t - t0) / 900); onLevel(Math.min(1, 0.25 + 0.35 * Math.abs(Math.sin(t / 90)) + k)); raf = requestAnimationFrame(tick); };
    u.onstart = () => { raf = requestAnimationFrame(tick); };
    u.onboundary = () => { kick = 0.4; t0 = 0; };
    const end = (ok: boolean) => { cancelAnimationFrame(raf); onLevel(0); done(ok); };
    u.onend = () => end(true); u.onerror = () => end(true);
    speechSynthesis.speak(u);
  });
}

/* ── Listening ────────────────────────────────────────────── */

export type Rec = {
  lang: string; interimResults: boolean; continuous: boolean; maxAlternatives: number;
  start: () => void; stop: () => void; abort: () => void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onend: (() => void) | null; onerror: ((e: { error: string }) => void) | null;
};
export function makeRecognizer(): Rec | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  const C = w.SpeechRecognition || w.webkitSpeechRecognition;
  return C ? new C() : null;
}

/* ── Translating the page ─────────────────────────────────── */

const originals = new WeakMap<Text, string>();
const touched = new Set<Text>();
const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "PRE", "SVG", "TEXTAREA", "INPUT", "SELECT", "OPTION"]);

function textNodes(): Text[] {
  const out: Text[] = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const p = n.parentElement;
      if (!p || SKIP.has(p.tagName) || p.closest("[data-no-translate],svg")) return NodeFilter.FILTER_REJECT;
      const t = (originals.get(n as Text) ?? n.nodeValue ?? "").trim();
      return t.length > 1 && /\p{L}/u.test(t) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  while (walker.nextNode()) out.push(walker.currentNode as Text);
  return out;
}

type Cache = Record<string, string>;
const cacheKey = (lang: string) => `jas-tr:${lang}`;
function readCache(lang: string): Cache { try { return JSON.parse(localStorage.getItem(cacheKey(lang)) || "{}"); } catch { return {}; } }
function writeCache(lang: string, c: Cache) {
  try { localStorage.setItem(cacheKey(lang), JSON.stringify(c)); }
  catch { try { localStorage.removeItem(cacheKey(lang)); } catch {} }
}

type ChromeTranslator = { translate: (s: string) => Promise<string> };
async function browserTranslator(lang: string): Promise<ChromeTranslator | null> {
  const T = (globalThis as unknown as { Translator?: { availability: (o: object) => Promise<string>; create: (o: object) => Promise<ChromeTranslator> } }).Translator;
  if (!T) return null;
  try {
    const o = { sourceLanguage: "en", targetLanguage: base(lang) };
    if ((await T.availability(o)) === "unavailable") return null;
    return await T.create(o);
  } catch { return null; }
}

/** Can this visitor's page be translated (AI service, or the browser's built-in translator)? */
export async function canTranslate(lang: string) { return !!JAS_ENDPOINT || !!(await browserTranslator(lang)); }

/** Translates the visible page into `lang`. Returns false if no translator is available. */
export async function translatePage(lang: string, onProgress?: (done: number, total: number) => void): Promise<boolean> {
  if (base(lang) === "en") { restorePage(); return true; }
  const nodes = textNodes();
  for (const n of nodes) if (!originals.has(n)) originals.set(n, n.nodeValue ?? "");
  const cache = readCache(lang);
  const unique = Array.from(new Set(nodes.map((n) => originals.get(n)!.trim()))).filter((s) => !(s in cache));
  const apply = () => {
    for (const n of nodes) {
      const o = originals.get(n)!; const tr = cache[o.trim()];
      if (tr) { const lead = o.match(/^\s*/)![0], trail = o.match(/\s*$/)![0]; n.nodeValue = lead + tr + trail; touched.add(n); }
    }
  };
  apply();
  if (!unique.length) return true;
  const total = unique.length; let doneN = 0;
  if (JAS_ENDPOINT) {
    const chunks: string[][] = [];
    for (let i = 0; i < unique.length; i += 40) chunks.push(unique.slice(i, i + 40));
    let ok = true;
    for (let i = 0; i < chunks.length; i += 3) {
      await Promise.all(chunks.slice(i, i + 3).map(async (c) => {
        try {
          const r = await fetch(`${JAS_ENDPOINT}/translate`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lang, texts: c }) });
          const j = await r.json(); if (!r.ok || !Array.isArray(j.texts)) throw new Error(j.error);
          c.forEach((s, k) => { cache[s] = j.texts[k]; });
        } catch { ok = false; }
        doneN += c.length; onProgress?.(doneN, total);
      }));
      apply();
    }
    writeCache(lang, cache); document.documentElement.lang = lang;
    return ok;
  }
  const t = await browserTranslator(lang);
  if (!t) return false;
  for (const s of unique) { try { cache[s] = await t.translate(s); } catch {} doneN++; if (doneN % 25 === 0) { apply(); onProgress?.(doneN, total); } }
  apply(); writeCache(lang, cache); document.documentElement.lang = lang;
  return true;
}

export function restorePage() {
  for (const n of touched) { const o = originals.get(n); if (o != null && n.isConnected) n.nodeValue = o; }
  touched.clear(); document.documentElement.lang = "en";
}

/** Translates a few short strings (greeting, buttons) through the same cache. */
export async function translateStrings(lang: string, texts: string[]): Promise<string[]> {
  if (base(lang) === "en") return texts;
  const cache = readCache(lang);
  const missing = texts.filter((s) => !(s in cache));
  if (missing.length) {
    if (JAS_ENDPOINT) {
      const r = await fetch(`${JAS_ENDPOINT}/translate`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lang, texts: missing }) });
      const j = await r.json(); if (r.ok && Array.isArray(j.texts)) missing.forEach((s, k) => { cache[s] = j.texts[k]; });
    } else {
      const t = await browserTranslator(lang); if (t) for (const s of missing) { try { cache[s] = await t.translate(s); } catch {} }
    }
    writeCache(lang, cache);
  }
  return texts.map((s) => cache[s] ?? s);
}
