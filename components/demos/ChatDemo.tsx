"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import DemoFrame from "./DemoFrame";

export type KB = { name: string; summary: string; href: string; dept: string }[];
type Msg = { from: "bot" | "you"; text: string; links?: { label: string; href: string }[] };

const STOP = new Set("i a an the to for of and or my we our you your me need want help with can do is are on in it that this some get make like looking would build create".split(" "));

/**
 * A working, self-contained assistant demo: it retrieves from the agency's real
 * service catalogue with keyword scoring. No AI model is connected — the same UI
 * can be pointed at an LLM endpoint for a production chatbot.
 */
export default function ChatDemo({ kb, id }: { kb: KB; id?: string }) {
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi — I'm a demo assistant trained on Jaslinda's service catalogue. Tell me what you're trying to do, e.g. “I need a Shopify store” or “help with my Airbnb listing”." }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }); }, [msgs, typing]);

  function answer(q: string): Msg {
    const t = q.toLowerCase();
    if (/^(hi|hello|hey|good (morning|afternoon|evening))\b/.test(t)) return { from: "bot", text: "Hello! What kind of project are you thinking about?" };
    if (/(price|cost|how much|budget|quote|rate)/.test(t)) return { from: "bot", text: "Every project is scoped and quoted individually, because needs vary a lot. Share a few details through the enquiry form and the team will come back with options.", links: [{ label: "Start an enquiry", href: "/contact" }] };
    if (/(how long|timeline|turnaround|deadline|when)/.test(t)) return { from: "bot", text: "Timelines depend on scope — a landing page and a full e-commerce build are very different. Mention your deadline in the enquiry and we'll tell you honestly what's realistic." };
    if (/(contact|email|phone|call|talk|human|person|whatsapp)/.test(t)) return { from: "bot", text: "I'll hand you to a person. The enquiry form goes straight to the team.", links: [{ label: "Contact the team", href: "/contact" }] };
    const words = t.replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w));
    const scored = kb.map((s) => {
      const hay = `${s.name} ${s.summary} ${s.dept}`.toLowerCase();
      const name = s.name.toLowerCase();
      const score = words.reduce((a, w) => a + (name.includes(w) ? 3 : 0) + (hay.includes(w) ? 1 : 0) + (w.length > 4 && hay.includes(w.slice(0, -1)) ? 0.5 : 0), 0);
      return { s, score };
    }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
    if (!scored.length) return { from: "bot", text: "I couldn't match that to a specific service — but the team handles a lot of cross-disciplinary work. Want to describe it to a person?", links: [{ label: "Ask the team", href: "/contact" }] };
    return {
      from: "bot",
      text: scored.length === 1 ? `That sounds like ${scored[0].s.name.toLowerCase()} — ${scored[0].s.summary.charAt(0).toLowerCase() + scored[0].s.summary.slice(1)}` : `Here are the closest matches from our ${kb.length} services:`,
      links: scored.map(({ s }) => ({ label: `${s.name} · ${s.dept}`, href: s.href })),
    };
  }

  function send(e?: React.FormEvent) {
    e?.preventDefault();
    const q = input.trim();
    if (!q || typing) return;
    setMsgs((m) => [...m, { from: "you", text: q }]);
    setInput(""); setTyping(true);
    window.setTimeout(() => { setMsgs((m) => [...m, answer(q)]); setTyping(false); }, 650 + Math.random() * 500);
  }

  return (
    <DemoFrame id={id} title="Assistant demo" note="Runs in your browser · retrieval over our real catalogue · no AI model connected">
      <div ref={box} className="h-[380px] space-y-3 overflow-y-auto pr-1" data-lenis-prevent aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.from === "you" ? "justify-end" : ""}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${m.from === "you" ? "rounded-br-sm bg-[#7CF2C4] text-[#0A0F1C]" : "rounded-bl-sm bg-white/8"}`}>
              <p>{m.text}</p>
              {m.links && <div className="mt-3 flex flex-col gap-2">{m.links.map((l) => <Link key={l.href} href={l.href} className="rounded-lg border border-white/15 px-3 py-2 text-sm hover:border-[#7CF2C4]">{l.label} →</Link>)}</div>}
            </div>
          </div>
        ))}
        {typing && <div className="flex gap-1 px-2" aria-label="Assistant is typing">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-white/50" style={{ animationDelay: `${i * 120}ms` }} />)}</div>}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["I need a new website", "AI UGC ads for my product", "Help formatting my book", "Can you manage my inbox?"].map((s) => (
          <button key={s} onClick={() => setInput(s)} className="rounded-full border border-white/15 px-3 py-1.5 text-xs hover:border-[#7CF2C4]">{s}</button>
        ))}
      </div>
      <form onSubmit={send} className="mt-4 flex gap-2">
        <label htmlFor="chat-in" className="sr-only">Message</label>
        <input id="chat-in" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Describe what you need…" className="flex-1 rounded-full border border-white/15 bg-transparent px-5 py-3 outline-none focus:border-[#7CF2C4]" />
        <button className="rounded-full bg-[#7CF2C4] px-6 font-semibold text-[#0A0F1C]">Send</button>
      </form>
    </DemoFrame>
  );
}
