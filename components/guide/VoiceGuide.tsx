"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { asset } from "@/lib/base";
import {
  JAS_ENDPOINT, LANGS, base, bestVoice, canTranslate, langLabel, loadVoices, makeRecognizer, pickLang,
  restorePage, speakText, translatePage, translateStrings, type Rec,
} from "./jas-lib";

/*
 * Jas — the site's AI assistant.
 *
 * AI mode (default → the deployed Cloudflare Worker in /worker, Workers AI):
 * Jas holds a real multi-turn conversation with session memory (visitor
 * profile + full history), runs a consultation, answers from the site's own
 * content, replies in the visitor's language, translates the page, opens
 * pages, and pre-fills the project form.
 * Scripted mode: keyword matching, only if the endpoint is unreachable or
 * NEXT_PUBLIC_JAS_ENDPOINT=off.
 */

type Intent = { id: string; chip: string; href: string; reply: string; words: string[] };

const INTENTS: Intent[] = [
  { id: "web", chip: "A website", href: "/services/web-design-technology", reply: "Great choice. Our web design and technology team builds websites, landing pages and web apps. Let me take you there.", words: ["website", "web site", "site", "landing", "web app", "wordpress", "webflow", "squarespace", "wix", "redesign", "developer", "web design", "page"] },
  { id: "store", chip: "An online store", href: "/services/ecommerce", reply: "Lovely. Our e-commerce team builds and grows online stores, on Shopify, WooCommerce and more. Taking you there now.", words: ["store", "shop", "shopify", "ecommerce", "e-commerce", "woocommerce", "sell", "product", "amazon", "etsy"] },
  { id: "video", chip: "Video & reels", href: "/services/video-production", reply: "Brilliant. Our video team edits promos, ads, reels and YouTube content. Let me show you.", words: ["video", "reel", "youtube", "tiktok", "edit", "film", "promo", "animation", "podcast", "ugc", "shorts"] },
  { id: "ai", chip: "AI & automation", href: "/services/ai-automation", reply: "Nice. Our A.I. and automation team builds chat assistants, workflows and A.I. content. Here you go.", words: ["ai", "automation", "automate", "chatbot", "bot", "workflow", "zapier", "make.com", "agent", "gpt", "artificial"] },
  { id: "brand", chip: "Logo & branding", href: "/services/creative-design-branding", reply: "Wonderful. Our design and branding team creates logos, brand identities and visuals. Taking you there.", words: ["logo", "brand", "branding", "design", "graphic", "flyer", "identity", "poster", "packaging", "canva"] },
  { id: "marketing", chip: "Marketing & social", href: "/services/digital-marketing", reply: "Great. Our marketing team handles social media, ads and email campaigns. Let me take you there.", words: ["marketing", "social", "instagram", "facebook", "ads", "advert", "email", "newsletter", "campaign", "followers", "growth", "leads", "customers", "sales", "clients", "visibility", "promote"] },
  { id: "seo", chip: "SEO & Google ranking", href: "/services/seo-strategy", reply: "Good thinking. Our S.E.O. team helps people find you on search. Here it is.", words: ["seo", "google", "rank", "ranking", "search", "keywords", "traffic", "strategy", "research"] },
  { id: "book", chip: "A book", href: "/services/publishing-writing", reply: "How exciting! Our publishing team helps with writing, editing, formatting and book covers. Let me show you.", words: ["book", "write", "writing", "writer", "ghostwrit", "publish", "kdp", "ebook", "cover", "editing", "copy", "blog", "author"] },
  { id: "travel", chip: "Travel & hospitality", href: "/services/travel-hospitality", reply: "Perfect. Our travel and hospitality team works on listings, O.T.A. channels and guest messaging. Taking you there.", words: ["travel", "hotel", "airbnb", "booking", "vrbo", "ota", "tour", "hospitality", "rental", "guest", "resort"] },
  { id: "va", chip: "A virtual assistant", href: "/services/virtual-assistance", reply: "Sure. Our virtual assistants help with inbox, admin, scheduling and customer support. Here you go.", words: ["assistant", "va", "admin", "inbox", "schedul", "calendar", "data entry", "support", "customer service", "bookkeep", "overwhelmed", "busy", "emails"] },
  { id: "work", chip: "See your work", href: "/work", reply: "Here's our work. Real client websites are marked as client projects, and our samples are clearly labelled.", words: ["work", "portfolio", "example", "sample", "projects", "clients", "case stud", "show me"] },
  { id: "contact", chip: "Start a project", href: "/contact", reply: "Let's get started! I'll open the project form, so you can tell us what you need.", words: ["start", "quote", "price", "cost", "contact", "hire", "talk", "call", "email you", "get in touch", "budget"] },
  { id: "services", chip: "All services", href: "/services", reply: "Here are all ten departments and every service we offer.", words: ["services", "everything", "what do you do", "all", "list", "departments"] },
];

const HELLO = "Hello, and welcome to Jaslinda Agency! I'm Jas, your AI assistant. What would you like us to help you with today? Tell me about your business, or a problem you're trying to solve.";
const HELLO_SCRIPTED = "Hello, and welcome to Jaslinda Agency! I'm Jas, your AI guide. What would you like us to help you with today? Are you looking for a new website, a video, marketing, or something else? Just pick an option, or tell me.";
const UNKNOWN = "Sorry, I didn't quite catch that. Try one of the options, or say something like: I need a website.";
const STARTERS = ["I need a website", "My business needs more customers", "I want to write a book", "Automate my admin", "Get a quote"];

type Msg = { who: "jas" | "you" | "note"; text: string };
type Turn = { role: "user" | "assistant"; content: string };
type Enquiry = { name: string; email: string; services: string[]; description: string; budget: string; timeline: string };
/** What Jas remembers about this visitor during the session (business, need,
 *  budget, timeline, name, email) — updated by the worker every turn and sent
 *  back with the history, so Jas never makes the visitor repeat themselves. */
type Profile = { name: string; email: string; business: string; need: string; services: string[]; budget: string; timeline: string; notes: string };
type AIReply = { reply: string; language: string; navigate: string | null; suggestions: string[]; translate_page: boolean; enquiry: Enquiry | null; profile?: Profile; error?: string };

const AI = !!JAS_ENDPOINT;

function match(text: string): Intent | null {
  const t = ` ${text.toLowerCase().replace(/[^a-z0-9.\- ]/g, " ")} `;
  let best: Intent | null = null, score = 0;
  for (const it of INTENTS) {
    let s = 0;
    for (const w of it.words) if (w.length <= 3 ? new RegExp(`\\b${w}\\b`).test(t) : t.includes(w)) s += w.length > 4 ? 2 : 1;
    if (s > score) { score = s; best = it; }
  }
  return best;
}


export default function VoiceGuide() {
  const router = useRouter();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [chips, setChips] = useState<string[]>(AI ? STARTERS : INTENTS.map((i) => i.chip));
  const [thinking, setThinking] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false); // Voice is opt-in only.
  const [dismissed, setDismissed] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [handsFree, setHandsFree] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [text, setText] = useState("");
  const [interim, setInterim] = useState("");
  const [listening, setListening] = useState(false);
  const [micOK, setMicOK] = useState(false);
  const [level, setLevel] = useState(0);
  const [lang, setLang] = useState("en-US");
  const [pageLang, setPageLang] = useState("en");
  const [trBusy, setTrBusy] = useState<string | null>(null);
  const [showLangs, setShowLangs] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const raf = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const greeted = useRef(false);
  const rec = useRef<Rec | null>(null);
  const viaVoice = useRef(false);
  const langRef = useRef(lang); langRef.current = lang;
  const noVoiceTold = useRef(new Set<string>());
  const sendRef = useRef<(s: string) => Promise<void>>(async () => {});

  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }); }, [msgs, thinking, interim]);

  // Restore settings and the conversation (so it survives page reloads within the visit).
  useEffect(() => {
    void loadVoices();
    setMicOK(!!makeRecognizer());
    try {
      if (localStorage.getItem("jas-voice") === "on") setVoiceOn(true);
      const dismissedAt = Number(localStorage.getItem("jas-dismissed-at") || 0);
      if (dismissedAt && Date.now() - dismissedAt < 30 * 24 * 60 * 60 * 1000) setDismissed(true);
      const saved = localStorage.getItem("jas-lang");
      setLang(pickLang(saved || navigator.language));
      const conv = JSON.parse(sessionStorage.getItem("jas-conv") || "null");
      if (conv?.msgs?.length) { setMsgs(conv.msgs); setTurns(conv.turns ?? []); if (conv.profile) setProfile(conv.profile); greeted.current = true; }
    } catch {}
  }, []);
  useEffect(() => { try { sessionStorage.setItem("jas-conv", JSON.stringify({ msgs: msgs.slice(-40), turns: turns.slice(-30), profile })); } catch {} }, [msgs, turns, profile]);

  /* ── Page translation ───────────────────────────────────── */
  const runTranslate = useCallback(async (target: string) => {
    if (base(target) === "en") { restorePage(); setPageLang("en"); try { localStorage.setItem("jas-page-lang", "en"); } catch {} return; }
    if (!(await canTranslate(target))) {
      setMsgs((m) => [...m, { who: "note", text: `Translating the page into ${langLabel(target)} needs the AI service, which isn't connected yet. Your browser's own "Translate" option works in the meantime.` }]);
      return;
    }
    setTrBusy(langLabel(target));
    const ok = await translatePage(target);
    setTrBusy(null);
    if (ok) { setPageLang(target); try { localStorage.setItem("jas-page-lang", target); } catch {} }
  }, []);
  // Visitors whose browser (or earlier choice) is another language get the site in it automatically.
  useEffect(() => {
    let want = "en";
    try { want = localStorage.getItem("jas-page-lang") || (base(navigator.language) !== "en" && AI ? pickLang(navigator.language) : "en"); } catch {}
    if (base(want) === "en") return;
    const t = window.setTimeout(() => void runTranslate(want), 700);
    return () => clearTimeout(t);
  }, [path, runTranslate]);

  /* ── Voice out ──────────────────────────────────────────── */
  const stop = useCallback(() => {
    if (audio.current) { audio.current.pause(); audio.current.onended = null; }
    if (typeof window !== "undefined" && "speechSynthesis" in window) speechSynthesis.cancel();
    cancelAnimationFrame(raf.current); setSpeaking(false); setLevel(0);
  }, []);

  /** Plays one of the pre-recorded Kokoro lines (English greeting and scripted replies). */
  const playClip = useCallback((key: string) => new Promise<void>((done) => {
    const a = audio.current ?? new Audio(); audio.current = a;
    a.src = asset(`/media/guide/${key}.mp3`);
    try {
      const W = window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
      if (!analyser.current && (W.AudioContext || W.webkitAudioContext)) {
        const ctx = new (W.AudioContext || W.webkitAudioContext)!();
        const src = ctx.createMediaElementSource(a); const an = ctx.createAnalyser(); an.fftSize = 512;
        src.connect(an); an.connect(ctx.destination); analyser.current = an;
      }
      void (analyser.current?.context as AudioContext | undefined)?.resume?.();
    } catch {}
    const buf = new Uint8Array(256);
    const tick = () => {
      const an = analyser.current;
      if (an) { an.getByteTimeDomainData(buf); let s = 0; for (const v of buf) s += Math.abs(v - 128); setLevel(Math.min(1, s / buf.length / 18)); }
      raf.current = requestAnimationFrame(tick);
    };
    a.onended = () => { cancelAnimationFrame(raf.current); setSpeaking(false); setLevel(0); done(); };
    a.play().then(() => { setBlocked(false); setSpeaking(true); tick(); }).catch(() => { setBlocked(true); done(); });
  }), []);

  /** Says a reply out loud: the recorded clip when there is one, otherwise the device's voice for that language. */
  const say = useCallback(async (reply: string, code: string, clip?: string) => {
    stop();
    if (!voiceOn) return;
    if (clip && base(code) === "en") { await playClip(clip); return; }
    setSpeaking(true);
    const ok = await speakText(reply, code, setLevel);
    setSpeaking(false);
    if (!ok && !noVoiceTold.current.has(base(code))) {
      noVoiceTold.current.add(base(code));
      setMsgs((m) => [...m, { who: "note", text: `This device has no ${langLabel(code)} voice installed, so I'll reply in text.` }]);
    }
  }, [voiceOn, stop, playClip]);

  /* ── Voice in ───────────────────────────────────────────── */
  const listen = useCallback(() => {
    if (listening) { rec.current?.stop(); return; }
    const r = makeRecognizer(); if (!r) return;
    stop();
    r.lang = langRef.current; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    rec.current = r;
    let finalText = "";
    r.onresult = (e) => {
      let live = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) finalText += res[0].transcript; else live += res[0].transcript;
      }
      setInterim(finalText + live);
    };
    r.onerror = (e) => {
      setListening(false); setInterim("");
      if (e.error === "not-allowed" || e.error === "service-not-allowed") setMsgs((m) => [...m, { who: "note", text: "I can't hear you: microphone access is blocked. Allow the mic for this site, or type instead." }]);
      else if (e.error === "language-not-supported") setMsgs((m) => [...m, { who: "note", text: `Your browser can't listen in ${langLabel(langRef.current)} yet. Please type. I understand it written.` }]);
      else if (e.error === "network") setMsgs((m) => [...m, { who: "note", text: "Speech recognition needs an internet connection in this browser. Please type instead." }]);
    };
    r.onend = () => {
      setListening(false); setInterim("");
      const said = finalText.trim();
      if (said) { viaVoice.current = true; void sendRef.current(said); }
    };
    setListening(true);
    try { r.start(); } catch { setListening(false); }
  }, [listening, stop]);

  /* ── Conversation ───────────────────────────────────────── */
  const greet = useCallback(async () => {
    setOpen(true);
    if (greeted.current) return;
    greeted.current = true;
    try { sessionStorage.setItem("jas-greeted", "1"); } catch {}
    const hello = AI ? HELLO : HELLO_SCRIPTED;
    const code = langRef.current;
    if (AI && base(code) !== "en") {
      try {
        const [h, ...c] = await translateStrings(code, [hello, ...STARTERS]);
        setMsgs([{ who: "jas", text: h }]); setChips(c); void say(h, code);
        return;
      } catch {}
    }
    setMsgs([{ who: "jas", text: hello }]);
    void say(hello, "en-US", AI ? "hello-ai" : "hello");
  }, [say]);

  // Jas never auto-opens. The launcher is the only invitation; opening it is
  // always a deliberate visitor action, and closing it is remembered below.

  function go(href: string) { router.push(href); }

  function contactUrl(e: Enquiry) {
    const q = new URLSearchParams();
    e.services.forEach((s) => q.append("service", s));
    for (const k of ["name", "email", "description", "budget", "timeline"] as const) if (e[k]) q.set(k, e[k]);
    return `/contact?${q.toString()}`;
  }

  async function send(said: string) {
    const voice = viaVoice.current; viaVoice.current = false;
    setMsgs((m) => [...m, { who: "you", text: said }]);
    setChips([]);
    if (!AI) { scripted(match(said), true); return; }
    const history: Turn[] = [...turns, { role: "user", content: said }];
    setTurns(history); setThinking(true);
    let r: AIReply;
    try {
      const res = await fetch(`${JAS_ENDPOINT}/chat`, { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history, page: path, lang: langRef.current, profile }) });
      r = await res.json();
      if (!res.ok) throw new Error(r.error || `Error ${res.status}`);
    } catch (err) {
      // Endpoint unreachable (offline, quota, outage): fall back to the
      // scripted guide for this message rather than dead-ending the visitor.
      setThinking(false);
      setMsgs((m) => [...m, { who: "note", text: "My AI brain is unreachable just now, so I'm in simple guide mode for this reply. Your conversation so far is saved here." }]);
      void scripted(match(said), true);
      return;
    }
    setThinking(false);
    if (r.profile) setProfile(r.profile);
    setTurns((t) => [...t, { role: "assistant", content: r.reply }]);
    setMsgs((m) => [...m, { who: "jas", text: r.reply }]);
    setChips(r.suggestions?.slice(0, 4) ?? []);
    const code = pickLang(r.language || langRef.current);
    if (base(code) !== base(langRef.current)) { setLang(code); try { localStorage.setItem("jas-lang", code); } catch {} }
    if (r.translate_page && base(code) !== "en" && base(pageLang) !== base(code)) void runTranslate(code);
    const dest = r.enquiry ? contactUrl(r.enquiry) : r.navigate;
    await say(r.reply, code);
    if (dest && dest !== path) go(dest);
    if (voice && handsFree && !dest) window.setTimeout(listen, 250);
  }

  sendRef.current = send;

  async function scripted(it: Intent | null, typed: boolean) {
    if (!it) { setMsgs((m) => [...m, { who: "jas", text: UNKNOWN }]); setChips(INTENTS.map((i) => i.chip)); void say(UNKNOWN, "en-US", "unknown"); return; }
    if (!typed) setMsgs((m) => [...m, { who: "you", text: it.chip }]);
    const reply = it.reply.replace(/A\.I\./g, "AI").replace(/S\.E\.O\./g, "SEO").replace(/O\.T\.A\./g, "OTA");
    setMsgs((m) => [...m, { who: "jas", text: reply }]);
    const t0 = Date.now();
    await say(reply, "en-US", it.id);
    window.setTimeout(() => { go(it.href); setMsgs((m) => [...m, { who: "jas", text: "Anything else I can help you find?" }]); setChips(INTENTS.map((i) => i.chip)); }, Math.max(0, 1400 - (Date.now() - t0)));
  }

  const tap = (c: string) => {
    if (!AI) { const it = INTENTS.find((i) => i.chip === c); void scripted(it ?? match(c), false); return; }
    void send(c);
  };

  const chooseLang = (code: string) => {
    setLang(code); setShowLangs(false);
    try { localStorage.setItem("jas-lang", code); } catch {}
    void runTranslate(code);
    if (bestVoice(code) == null && voiceOn && !noVoiceTold.current.has(base(code))) {
      noVoiceTold.current.add(base(code));
      setMsgs((m) => [...m, { who: "note", text: `Note: this device has no ${langLabel(code)} voice, so I'll answer in text. You can still speak or type to me.` }]);
    }
  };

  const toggleVoice = () => { const v = !voiceOn; setVoiceOn(v); if (!v) stop(); try { localStorage.setItem("jas-voice", v ? "on" : "off"); } catch {} };
  const reset = () => { stop(); setTurns([]); setProfile(null); setMsgs([{ who: "jas", text: AI ? HELLO : HELLO_SCRIPTED }]); setChips(AI ? STARTERS : INTENTS.map((i) => i.chip)); };
  const close = () => {
    setOpen(false); stop(); setDismissed(true);
    try { localStorage.setItem("jas-dismissed-at", String(Date.now())); } catch {}
  };
  // On phones, shrink the launcher while scrolling so it never sits over cards/text.
  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      if (window.innerWidth >= 768) return;
      setScrolling(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setScrolling(false), 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); window.clearTimeout(timer); };
  }, []);

  return (
    <>
      {/* Launcher */}
      <button type="button" data-no-translate onClick={() => void greet()} aria-expanded={open} aria-label="Talk to Jas, the AI assistant"
        className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[75] flex min-h-11 items-center gap-2 rounded-[10px] border border-paper/15 bg-ink/95 py-1.5 pl-1.5 pr-3 text-paper shadow-[0_20px_50px_-15px_rgba(0,0,0,.7)] backdrop-blur transition-all duration-300 sm:right-5 ${open ? "pointer-events-none translate-y-4 opacity-0" : ""} ${scrolling && !open ? "scale-90 opacity-70" : ""}`}>
        <Avatar size={38} level={0} speaking={false} />
        {!dismissed && <span className="text-left leading-tight"><span className="block text-sm font-semibold">Ask Jas</span><span className="mono block text-[0.55rem] opacity-60">AI assistant · text first</span></span>}
        {dismissed && <span className="sr-only">Ask Jas</span>}
      </button>

      {trBusy && (
        <div data-no-translate className="fixed left-1/2 top-20 z-[85] -translate-x-1/2 rounded-[8px] bg-ink/95 px-4 py-2 text-xs text-paper shadow-lg backdrop-blur">Translating the page into {trBusy}…</div>
      )}
      {!trBusy && base(pageLang) !== "en" && (
        <button type="button" data-no-translate onClick={() => void runTranslate("en")} className="fixed bottom-5 left-1/2 z-[74] -translate-x-1/2 rounded-[8px] bg-ink/95 px-4 py-2 text-xs text-paper shadow-lg backdrop-blur">
          🌐 {langLabel(pageLang)} · AI translation · <u>Show English</u>
        </button>
      )}

      {/* Panel */}
      <div role="dialog" aria-label="Jas, the AI assistant" aria-hidden={!open} data-no-translate
        className={`fixed bottom-4 right-4 z-[80] flex max-h-[min(680px,calc(100svh-2rem))] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[14px] border border-paper/10 border-t-4 border-t-vermilion bg-[#17120E]/97 text-paper shadow-[0_40px_100px_-20px_rgba(0,0,0,.8)] backdrop-blur-xl transition-[opacity,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
        <div className="relative flex items-center gap-3 overflow-hidden px-5 pb-3 pt-5">
          <div aria-hidden className="pointer-events-none absolute -left-10 -top-16 h-48 w-48 rounded-full bg-[#F2471B]/20 blur-3xl" />
          <Avatar size={84} level={level} speaking={speaking || listening} />
          <div className="relative min-w-0 flex-1">
            <p className="text-lg font-semibold leading-tight">Jas</p>
            <p className="mono text-[0.58rem] text-[#E9A93D]">{listening ? "Listening…" : thinking ? "Thinking…" : speaking ? "Speaking…" : AI ? "AI assistant · any language" : "AI guide · Jaslinda Agency"}</p>
            <button type="button" onClick={() => setShowLangs((s) => !s)} className="mono mt-1.5 rounded-[7px] border border-paper/15 px-2.5 py-1 text-[0.55rem] hover:border-[#E9A93D]" aria-expanded={showLangs}>🌐 {langLabel(lang)} ▾</button>
          </div>
          <div className="relative flex flex-col gap-1.5">
            <button type="button" onClick={close} className="grid h-8 w-8 place-items-center rounded-[8px] border border-paper/15" aria-label="Close Jas">✕</button>
            <button type="button" onClick={toggleVoice} className="grid h-8 w-8 place-items-center rounded-[8px] border border-paper/15" aria-label={voiceOn ? "Turn Jas's voice off" : "Turn Jas's voice on"} title={voiceOn ? "Voice on" : "Voice off"}>
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M2 6h3l4-3v10l-4-3H2z" />{voiceOn ? <path d="M11.5 5.5a3.5 3.5 0 010 5M13 3.5a6 6 0 010 9" /> : <path d="M11 6l4 4M15 6l-4 4" />}</svg>
            </button>
          </div>
        </div>

        {showLangs && (
          <div className="mx-4 mb-2 max-h-48 overflow-y-auto rounded-[10px] border border-paper/10 bg-white/[.04] p-2">
            <p className="px-2 pb-1.5 text-[0.65rem] text-paper/55">Language I listen and reply in. The page is translated too.</p>
            <div className="flex flex-wrap gap-1">
              {LANGS.map((l) => <button key={l.code} type="button" onClick={() => chooseLang(l.code)} className={`rounded-[7px] px-2.5 py-1 text-[0.72rem] ${l.code === lang ? "bg-vermilion text-paper" : "border border-white/15 hover:border-[#E9A93D]"}`}>{l.label}</button>)}
            </div>
          </div>
        )}

        <div ref={box} className="flex min-h-[120px] flex-1 flex-col gap-2 overflow-y-auto px-5 pb-3" aria-live="polite">
          {msgs.map((m, i) => (
            m.who === "note"
              ? <p key={i} className="self-center rounded-xl bg-white/[.04] px-3 py-1.5 text-center text-[0.7rem] leading-snug text-paper/60">{m.text}</p>
              : <p key={i} className={`max-w-[88%] whitespace-pre-line rounded-[10px] px-3.5 py-2.5 text-[0.9rem] leading-snug ${m.who === "jas" ? "self-start rounded-tl-[3px] bg-white/[.08]" : "self-end rounded-tr-[3px] bg-vermilion text-paper"}`}>{m.text}</p>
          ))}
          {interim && <p className="max-w-[88%] self-end rounded-2xl rounded-tr-[3px] border border-dashed border-[#E9A93D]/60 px-3.5 py-2.5 text-[0.9rem] italic text-paper/80">{interim}</p>}
          {thinking && <p className="self-start rounded-2xl rounded-tl-[3px] bg-white/[.08] px-4 py-2.5 tracking-[.3em] text-paper/60"><span className="animate-pulse">•••</span></p>}
          {blocked && voiceOn && (
            <button type="button" onClick={() => { setBlocked(false); void say(msgs[0]?.text ?? HELLO, "en-US", AI ? "hello-ai" : "hello"); }} className="self-start rounded-[8px] border border-[#E9A93D]/60 px-3 py-1.5 text-xs text-[#E9A93D]">🔊 Tap to hear Jas</button>
          )}
        </div>

        <div className="border-t border-white/10 px-4 pb-4 pt-3">
          {chips.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-1.5">
              {chips.map((c) => (
                <button key={c} type="button" onClick={() => tap(c)} disabled={thinking}
                  className={`rounded-[8px] border px-3 py-1.5 text-left text-[0.78rem] transition-colors hover:border-[#E9A93D] hover:text-[#E9A93D] disabled:opacity-40 ${/quote|start a project/i.test(c) ? "border-vermilion bg-vermilion text-paper hover:bg-transparent" : "border-white/20"}`}>{c}</button>
              ))}
            </div>
          )}
          <form onSubmit={(e) => { e.preventDefault(); const t = text.trim(); if (!t || thinking) return; setText(""); void send(t); }} className="flex gap-2">
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={AI ? "Type in any language…" : "Tell Jas what you need…"} aria-label="Message Jas"
              className="min-w-0 flex-1 rounded-[9px] border border-paper/15 bg-white/5 px-4 py-2.5 text-sm text-paper placeholder:text-paper/40 focus:border-[#E9A93D] focus:outline-none" />
            {micOK && (
              <button type="button" onClick={listen} aria-label={listening ? "Stop listening" : `Speak to Jas (${langLabel(lang)})`} title={`Speak (${langLabel(lang)})`}
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-[9px] ${listening ? "animate-pulse bg-vermilion" : "border border-white/20"}`}>
                <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><rect x="5.5" y="1.5" width="5" height="8.5" rx="2.5" /><path d="M3 7.5a5 5 0 0010 0M8 12.5v2.5" /></svg>
              </button>
            )}
            <button type="submit" disabled={thinking} className="grid h-10 w-10 shrink-0 place-items-center rounded-[9px] bg-[#E9A93D] font-bold text-ink disabled:opacity-40" aria-label="Send">↑</button>
          </form>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.62rem] text-paper/45">
            {micOK && AI && <label className="flex cursor-pointer items-center gap-1.5"><input type="checkbox" checked={handsFree} onChange={(e) => setHandsFree(e.target.checked)} className="accent-[#E9A93D]" /> Hands-free conversation</label>}
            <button type="button" onClick={reset} className="underline">New conversation</button>
          </div>
          <p className="mt-1.5 text-[0.6rem] leading-snug text-paper/40">
            {AI
              ? "Jas is an AI assistant and can make mistakes; the team confirms prices and details. Messages are processed by our AI provider and not stored by this site. Speech recognition is done by your browser."
              : "Jas is a scripted AI guide: it matches what you say to our services. Voice only plays if you turn it on. Nothing is stored. The mic uses your browser's speech recognition."}
          </p>
        </div>
      </div>
      <style>{`
        @keyframes jasSpin{to{transform:rotate(360deg)}}
        @keyframes jasBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
        @keyframes jasFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}}
      `}</style>
    </>
  );
}

/** Illustrated (not photographic) avatar inside a glowing AI ring; the mouth follows the voice level. */
function Avatar({ size, level, speaking }: { size: number; level: number; speaking: boolean }) {
  const mouth = 1.2 + level * 7;
  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }} aria-hidden>
      <span className="absolute inset-0 rounded-full" style={{ background: "conic-gradient(from 0deg,#E9A93D,#E23B6B,#F2471B,#E9A93D,#E9A93D)", animation: `jasSpin ${speaking ? 2.2 : 6}s linear infinite`, filter: `blur(${speaking ? 6 : 3}px)`, opacity: speaking ? 0.95 : 0.7, transform: `scale(${1 + level * 0.08})` }} />
      <span className="absolute rounded-full" style={{ inset: size * 0.06, background: "conic-gradient(from 90deg,#E9A93D,#E23B6B,#F2471B,#E9A93D,#E9A93D)", animation: `jasSpin ${speaking ? 3 : 9}s linear infinite reverse` }} />
      <svg viewBox="0 0 120 120" className="relative rounded-full" style={{ width: size * 0.84, height: size * 0.84, background: "radial-gradient(circle at 50% 35%,#2A2018,#17120E)" }}>
        <defs>
          <linearGradient id="jasSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B9775A" /><stop offset="1" stopColor="#9A5E45" /></linearGradient>
          <clipPath id="jasClip"><circle cx="60" cy="60" r="60" /></clipPath>
        </defs>
        <g clipPath="url(#jasClip)">
          <path d="M18 120c4-24 20-34 42-34s38 10 42 34z" fill="#F2471B" />
          <path d="M48 86h24l-2 10c-3 3-17 3-20 0z" fill="#8E553E" />
          <path d="M30 62c-4-30 10-46 30-46s35 14 31 44c-2 12-1 22 4 30-12 2-20-4-22-10H46c-2 6-10 12-22 10 5-8 7-18 6-28z" fill="#2A1A14" />
          <ellipse cx="60" cy="58" rx="21" ry="25" fill="url(#jasSkin)" />
          <path d="M38 52c4-16 14-22 24-22 9 0 17 5 21 15-9-2-19-7-24-13-4 9-12 16-21 20z" fill="#2A1A14" />
          <g style={{ transformOrigin: "60px 56px", animation: "jasBlink 5s infinite" }}>
            <ellipse cx="51" cy="57" rx="2.6" ry="3" fill="#1a1210" /><ellipse cx="69" cy="57" rx="2.6" ry="3" fill="#1a1210" />
            <circle cx="52" cy="56" r=".9" fill="#fff" /><circle cx="70" cy="56" r=".9" fill="#fff" />
          </g>
          <path d="M46 50q5-3 10 0M64 50q5-3 10 0" stroke="#2A1A14" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M60 60q-2 5 0 7" stroke="#80493A" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <ellipse cx="60" cy="73" rx={5.5 + level * 1.5} ry={mouth} fill="#5a2320" />
          {mouth < 2.5 && <path d="M54 72.5q6 4 12 0" stroke="#5a2320" strokeWidth="1.6" fill="none" strokeLinecap="round" />}
          <circle cx="46" cy="66" r="3.5" fill="#E07A62" opacity=".25" /><circle cx="74" cy="66" r="3.5" fill="#E07A62" opacity=".25" />
        </g>
      </svg>
    </span>
  );
}
