"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { asset } from "@/lib/base";

/*
 * Jas — the site's AI voice guide.
 *
 * What it is: a scripted guide. It greets visitors (after the welcome film on the home page),
 * offers the main things people come for, understands short typed or spoken requests by
 * matching keywords, answers in a pre-recorded AI voice (Kokoro, the same voice as the
 * welcome film) and takes the visitor to the right page.
 * What it is not: a free-form chatbot. A true conversational agent needs a server and an
 * LLM API key (see README → "AI voice guide"), which a static GitHub Pages site cannot hold.
 */

type Intent = { id: string; chip: string; href: string; reply: string; words: string[] };

const INTENTS: Intent[] = [
  { id: "web", chip: "A website", href: "/services/web-design-technology", reply: "Great choice. Our web design and technology team builds websites, landing pages and web apps. Let me take you there.", words: ["website", "web site", "site", "landing", "web app", "wordpress", "webflow", "squarespace", "wix", "redesign", "developer", "web design", "page"] },
  { id: "store", chip: "An online store", href: "/services/ecommerce", reply: "Lovely. Our e-commerce team builds and grows online stores, on Shopify, WooCommerce and more. Taking you there now.", words: ["store", "shop", "shopify", "ecommerce", "e-commerce", "woocommerce", "sell", "product", "amazon", "etsy"] },
  { id: "video", chip: "Video & reels", href: "/services/video-production", reply: "Brilliant. Our video team edits promos, ads, reels and YouTube content. Let me show you.", words: ["video", "reel", "youtube", "tiktok", "edit", "film", "promo", "animation", "podcast", "ugc", "shorts"] },
  { id: "ai", chip: "AI & automation", href: "/services/ai-automation", reply: "Nice. Our A.I. and automation team builds chat assistants, workflows and A.I. content. Here you go.", words: ["ai", "automation", "automate", "chatbot", "bot", "workflow", "zapier", "make.com", "agent", "gpt", "artificial"] },
  { id: "brand", chip: "Logo & branding", href: "/services/creative-design-branding", reply: "Wonderful. Our design and branding team creates logos, brand identities and visuals. Taking you there.", words: ["logo", "brand", "branding", "design", "graphic", "flyer", "identity", "poster", "packaging", "canva"] },
  { id: "marketing", chip: "Marketing & social", href: "/services/digital-marketing", reply: "Great. Our marketing team handles social media, ads and email campaigns. Let me take you there.", words: ["marketing", "social", "instagram", "facebook", "ads", "advert", "email", "newsletter", "campaign", "followers", "growth", "leads"] },
  { id: "seo", chip: "SEO & Google ranking", href: "/services/seo-strategy", reply: "Good thinking. Our S.E.O. team helps people find you on search. Here it is.", words: ["seo", "google", "rank", "ranking", "search", "keywords", "traffic", "strategy", "research"] },
  { id: "book", chip: "A book", href: "/services/publishing-writing", reply: "How exciting! Our publishing team helps with writing, editing, formatting and book covers. Let me show you.", words: ["book", "write", "writing", "writer", "ghostwrit", "publish", "kdp", "ebook", "cover", "editing", "copy", "blog", "author"] },
  { id: "travel", chip: "Travel & hospitality", href: "/services/travel-hospitality", reply: "Perfect. Our travel and hospitality team works on listings, O.T.A. channels and guest messaging. Taking you there.", words: ["travel", "hotel", "airbnb", "booking", "vrbo", "ota", "tour", "hospitality", "rental", "guest", "resort"] },
  { id: "va", chip: "A virtual assistant", href: "/services/virtual-assistance", reply: "Sure. Our virtual assistants help with inbox, admin, scheduling and customer support. Here you go.", words: ["assistant", "va", "admin", "inbox", "schedul", "calendar", "data entry", "support", "customer service", "bookkeep"] },
  { id: "work", chip: "See your work", href: "/work", reply: "Here's our work. Real client websites are marked as client projects, and our samples are clearly labelled.", words: ["work", "portfolio", "example", "sample", "projects", "clients", "case stud", "show me"] },
  { id: "contact", chip: "Start a project", href: "/contact", reply: "Let's get started! I'll open the project form, so you can tell us what you need.", words: ["start", "quote", "price", "cost", "contact", "hire", "talk", "call", "email you", "get in touch", "budget"] },
  { id: "services", chip: "All services", href: "/services", reply: "Here are all ten departments and every service we offer.", words: ["services", "everything", "what do you do", "all", "list", "departments"] },
];
const HELLO = "Hello, and welcome to Jaslinda Agency! I'm Jas, your AI guide. What would you like us to help you with today? Are you looking for a new website, a video, marketing, or something else? Just pick an option, or tell me.";
const UNKNOWN = "Sorry, I didn't quite catch that. Try one of the options, or say something like: I need a website.";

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

type Msg = { who: "jas" | "you"; text: string };
type SR = { lang: string; interimResults: boolean; start: () => void; stop: () => void; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };

export default function VoiceGuide() {
  const router = useRouter();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [blocked, setBlocked] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [micOK, setMicOK] = useState(false);
  const [level, setLevel] = useState(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const raf = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const greeted = useRef(false);
  const rec = useRef<SR | null>(null);

  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }); }, [msgs]);
  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
    setMicOK(!!(w.SpeechRecognition || w.webkitSpeechRecognition));
    try { if (localStorage.getItem("jas-voice") === "off") setVoiceOn(false); } catch {}
  }, []);

  const stop = useCallback(() => {
    if (audio.current) { audio.current.pause(); audio.current.onended = null; }
    cancelAnimationFrame(raf.current); setSpeaking(false); setLevel(0);
  }, []);

  /** Plays a pre-recorded line; resolves when it ends (or straight away if muted/blocked). */
  const say = useCallback((key: string) => new Promise<void>((done) => {
    stop();
    if (!voiceOn) { done(); return; }
    const a = audio.current ?? new Audio();
    audio.current = a;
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
      else setLevel(0.3 + Math.random() * 0.5);
      raf.current = requestAnimationFrame(tick);
    };
    a.onended = () => { cancelAnimationFrame(raf.current); setSpeaking(false); setLevel(0); done(); };
    a.play().then(() => { setBlocked(null); setSpeaking(true); tick(); }).catch(() => { setBlocked(key); done(); });
  }), [voiceOn, stop]);

  const greet = useCallback(() => {
    setOpen(true);
    if (greeted.current) return;
    greeted.current = true;
    try { sessionStorage.setItem("jas-greeted", "1"); } catch {}
    setMsgs([{ who: "jas", text: HELLO }]);
    void say("hello");
  }, [say]);

  // Pop up after the welcome film finishes (home page), or after a short while elsewhere. Once per visit.
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("jas-greeted") === "1"; } catch {}
    if (seen) { greeted.current = true; setMsgs([{ who: "jas", text: "Welcome back! What can I help you find?" }]); return; }
    const home = path === "/" || path === "";
    const fire = () => { if (!greeted.current) greet(); };
    const onScroll = () => { if (home && window.scrollY > window.innerHeight * 0.9) fire(); };
    window.addEventListener("jaslinda:film-done", fire);
    window.addEventListener("scroll", onScroll, { passive: true });
    const t = window.setTimeout(fire, home ? 55000 : 15000);
    return () => { window.removeEventListener("jaslinda:film-done", fire); window.removeEventListener("scroll", onScroll); clearTimeout(t); };
  }, [path, greet]);

  async function choose(it: Intent | null, said?: string) {
    if (said) setMsgs((m) => [...m, { who: "you", text: said }]);
    if (!it) { setMsgs((m) => [...m, { who: "jas", text: UNKNOWN }]); void say("unknown"); return; }
    setMsgs((m) => [...m, ...(said ? [] : [{ who: "you" as const, text: it.chip }]), { who: "jas", text: it.reply.replace(/A\.I\./g, "AI").replace(/S\.E\.O\./g, "SEO").replace(/O\.T\.A\./g, "OTA") }]);
    const go = () => { router.push(it.href); setMsgs((m) => [...m, { who: "jas", text: "Anything else I can help you find?" }]); };
    const t0 = Date.now();
    await say(it.id);
    // Navigate as the line finishes; if the voice is off or blocked, give time to read.
    window.setTimeout(go, Math.max(0, 1400 - (Date.now() - t0)));
  }

  function listen() {
    const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
    const C = w.SpeechRecognition || w.webkitSpeechRecognition; if (!C) return;
    if (listening) { rec.current?.stop(); return; }
    stop();
    const r = new C(); r.lang = "en-US"; r.interimResults = false; rec.current = r;
    r.onresult = (e) => { const said = e.results[0][0].transcript; void choose(match(said), said); };
    r.onend = () => setListening(false); r.onerror = () => setListening(false);
    setListening(true); r.start();
  }

  const toggleVoice = () => { const v = !voiceOn; setVoiceOn(v); if (!v) stop(); try { localStorage.setItem("jas-voice", v ? "on" : "off"); } catch {} };

  return (
    <>
      {/* Launcher */}
      <button type="button" onClick={() => (open ? (setOpen(false), stop()) : greet())} aria-expanded={open} aria-label={open ? "Close the AI guide" : "Open Jas, the AI guide"} data-cursor="Ask Jas"
        className={`jas-launch fixed bottom-5 left-5 z-[75] flex items-center gap-3 rounded-full bg-ink/90 py-1.5 pl-1.5 pr-4 text-paper shadow-[0_20px_50px_-15px_rgba(0,0,0,.7)] backdrop-blur transition-all duration-500 ${open ? "pointer-events-none translate-y-4 opacity-0" : ""}`}>
        <Avatar size={46} level={0} speaking={false} />
        <span className="text-left leading-tight"><span className="block text-sm font-semibold">Ask Jas</span><span className="mono block text-[0.55rem] opacity-60">AI guide · voice</span></span>
      </button>

      {/* Panel */}
      <div role="dialog" aria-label="Jas, the AI guide" aria-hidden={!open}
        className={`fixed bottom-4 left-4 z-[80] flex max-h-[min(640px,calc(100svh-6rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#0d0c0a]/95 text-paper shadow-[0_40px_100px_-20px_rgba(0,0,0,.8)] backdrop-blur-xl transition-[opacity,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
        <div className="relative flex items-center gap-4 overflow-hidden px-5 pb-4 pt-5">
          <div aria-hidden className="pointer-events-none absolute -left-10 -top-16 h-48 w-48 rounded-full bg-[#7CF2C4]/20 blur-3xl" />
          <Avatar size={92} level={level} speaking={speaking} />
          <div className="relative min-w-0 flex-1">
            <p className="text-lg font-semibold leading-tight">Jas</p>
            <p className="mono text-[0.58rem] text-[#7CF2C4]">{listening ? "Listening…" : speaking ? "Speaking…" : "AI guide · Jaslinda Agency"}</p>
          </div>
          <button type="button" onClick={toggleVoice} className="relative grid h-9 w-9 place-items-center rounded-full border border-white/15 text-sm" aria-label={voiceOn ? "Turn Jas's voice off" : "Turn Jas's voice on"} title={voiceOn ? "Voice on" : "Voice off"}>
            <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M2 6h3l4-3v10l-4-3H2z" />{voiceOn ? <path d="M11.5 5.5a3.5 3.5 0 010 5M13 3.5a6 6 0 010 9" /> : <path d="M11 6l4 4M15 6l-4 4" />}</svg>
          </button>
          <button type="button" onClick={() => { setOpen(false); stop(); }} className="relative grid h-9 w-9 place-items-center rounded-full border border-white/15" aria-label="Close the AI guide">✕</button>
        </div>

        <div ref={box} className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-5 pb-3" aria-live="polite">
          {msgs.map((m, i) => (
            <p key={i} className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[0.9rem] leading-snug ${m.who === "jas" ? "self-start rounded-tl-md bg-white/[.08]" : "self-end rounded-tr-md bg-[#7CF2C4] text-ink"}`}>{m.text}</p>
          ))}
          {blocked && voiceOn && (
            <button type="button" onClick={() => { const k = blocked; setBlocked(null); void say(k); }} className="self-start rounded-full border border-[#7CF2C4]/60 px-3 py-1.5 text-xs text-[#7CF2C4]">🔊 Tap to hear Jas</button>
          )}
        </div>

        <div className="border-t border-white/10 px-4 pb-4 pt-3">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {INTENTS.map((it) => (
              <button key={it.id} type="button" onClick={() => void choose(it)}
                className={`rounded-full border px-3 py-1.5 text-[0.78rem] transition-colors hover:border-[#7CF2C4] hover:text-[#7CF2C4] ${it.id === "contact" ? "border-vermilion bg-vermilion text-paper hover:bg-transparent" : "border-white/20"}`}>{it.chip}</button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); const t = text.trim(); if (!t) return; setText(""); void choose(match(t), t); }} className="flex gap-2">
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Tell Jas what you need…" aria-label="Tell Jas what you need"
              className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-paper placeholder:text-paper/40 focus:border-[#7CF2C4] focus:outline-none" />
            {micOK && (
              <button type="button" onClick={listen} aria-label={listening ? "Stop listening" : "Speak to Jas"} title="Speak to Jas"
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${listening ? "animate-pulse bg-vermilion" : "border border-white/20"}`}>
                <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><rect x="5.5" y="1.5" width="5" height="8.5" rx="2.5" /><path d="M3 7.5a5 5 0 0010 0M8 12.5v2.5" /></svg>
              </button>
            )}
            <button type="submit" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#7CF2C4] font-bold text-ink" aria-label="Send">↑</button>
          </form>
          <p className="mt-2.5 text-[0.62rem] leading-snug text-paper/45">Jas is a scripted AI guide: it matches what you say to our services and speaks with an AI voice. Nothing is stored.{micOK ? " The mic uses your browser's speech recognition." : ""}</p>
        </div>
      </div>
      <style>{`
        @keyframes jasSpin{to{transform:rotate(360deg)}}
        @keyframes jasBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
        @keyframes jasFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}}
        .jas-launch{animation:jasFloat 4s ease-in-out infinite}
      `}</style>
    </>
  );
}

/** Illustrated (not photographic) avatar inside a glowing AI ring; the mouth follows the voice level. */
function Avatar({ size, level, speaking }: { size: number; level: number; speaking: boolean }) {
  const mouth = 1.2 + level * 7;
  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }} aria-hidden>
      <span className="absolute inset-0 rounded-full" style={{ background: "conic-gradient(from 0deg,#7CF2C4,#5B8CFF,#F2471B,#FFC86B,#7CF2C4)", animation: `jasSpin ${speaking ? 2.2 : 6}s linear infinite`, filter: `blur(${speaking ? 6 : 3}px)`, opacity: speaking ? 0.95 : 0.7, transform: `scale(${1 + level * 0.08})` }} />
      <span className="absolute rounded-full" style={{ inset: size * 0.06, background: "conic-gradient(from 90deg,#7CF2C4,#5B8CFF,#F2471B,#FFC86B,#7CF2C4)", animation: `jasSpin ${speaking ? 3 : 9}s linear infinite reverse` }} />
      <svg viewBox="0 0 120 120" className="relative rounded-full" style={{ width: size * 0.84, height: size * 0.84, background: "radial-gradient(circle at 50% 35%,#2b3b46,#121820)" }}>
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
