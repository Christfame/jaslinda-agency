"use client";
import { useRef, useState } from "react";
import DemoFrame from "./DemoFrame";

type Status = "idle" | "running" | "done" | "waiting" | "skipped";
const STEPS = ["Form received", "AI classification", "Data extraction", "Human approval", "Reply drafted", "Booking link sent"];

const CLASSES: [string, RegExp][] = [
  ["Web Design & Technology", /(website|site|landing|wordpress|webflow|shopify theme|redesign|web app)/],
  ["AI & Automation", /(automat|chatbot|ai |agent|zapier|make\.com|n8n|workflow|crm)/],
  ["Video & Media", /(video|youtube|tiktok|reel|edit|animation|podcast)/],
  ["Design & Brand", /(logo|brand|identity|packaging|flyer|deck)/],
  ["E-commerce", /(store|shop|e-?commerce|product|etsy|amazon)/],
  ["Publishing & Writing", /(book|manuscript|kdp|edit|ghostwrit|copy)/],
  ["Travel & Hospitality", /(airbnb|listing|rental|hotel|tour|travel|guest)/],
  ["Marketing & Growth", /(social|ads|email|newsletter|marketing|instagram)/],
];

/** Simulates a real lead-to-booking automation, step by step, with a human approval gate. */
export default function WorkflowDemo({ id }: { id?: string }) {
  const [status, setStatus] = useState<Status[]>(STEPS.map(() => "idle"));
  const [log, setLog] = useState<string[]>([]);
  const [msg, setMsg] = useState("Hi, we run a small boutique hotel and need a new website with online booking, ideally live in 6 weeks. Budget around $6,000.");
  const [name, setName] = useState("Alex");
  const [draft, setDraft] = useState("");
  const resume = useRef<() => void>(() => {});
  const [waiting, setWaiting] = useState(false);
  const busy = status.some((s) => s === "running" || s === "waiting");

  const set = (i: number, s: Status) => setStatus((arr) => arr.map((x, j) => (j === i ? s : x)));
  const add = (l: string) => setLog((x) => [...x, `${new Date().toLocaleTimeString([], { hour12: false })}  ${l}`]);
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

  async function run() {
    setStatus(STEPS.map(() => "idle")); setLog([]); setDraft("");
    const t = msg.toLowerCase();
    set(0, "running"); add(`webhook ← form submission from ${name || "visitor"}`); await wait(700); set(0, "done");
    set(1, "running"); add("classifier: reading message…"); await wait(1000);
    const hits = CLASSES.filter(([, re]) => re.test(t)).map(([n]) => n);
    const category = hits[0] ?? "General enquiry";
    const urgency = /(asap|urgent|this week|immediately)/.test(t) ? "high" : /(week|month)/.test(t) ? "medium" : "low";
    add(`classifier → department: ${category}${hits.length > 1 ? ` (+${hits.length - 1} related)` : ""} · urgency: ${urgency}`); set(1, "done");
    set(2, "running"); await wait(800);
    const budgetM = t.match(/\$\s?([\d,.]+)\s?(k)?/); const budget = budgetM ? Number(budgetM[1].replace(/,/g, "")) * (budgetM[2] ? 1000 : 1) : null;
    const timeM = t.match(/(\d+)\s*(day|week|month)s?/);
    add(`extract → budget: ${budget ? `$${budget.toLocaleString()}` : "not stated"} · timeline: ${timeM ? timeM[0] : "not stated"}`);
    add(`crm → contact upserted, deal created in “${category}” pipeline`); set(2, "done");
    if (budget && budget >= 5000) {
      set(3, "waiting"); setWaiting(true); add("gate → high-value lead: waiting for a team member to approve the reply");
      await new Promise<void>((r) => { resume.current = r; });
      setWaiting(false); add("gate ✓ approved by team member"); set(3, "done");
    } else { set(3, "skipped"); add("gate → below approval threshold, continuing automatically"); }
    set(4, "running"); await wait(900);
    const reply = `Hi ${name || "there"},\n\nThanks for getting in touch about ${category === "General enquiry" ? "your project" : category.toLowerCase()}. ${timeM ? `A ${timeM[0]} timeline is something we can look at together. ` : ""}The quickest next step is a 20-minute call so we can understand the details properly.\n\n— Jaslinda Agency`;
    setDraft(reply); add("ai → reply drafted (tone: warm, concise)"); set(4, "done");
    set(5, "running"); await wait(700); add("email → reply + booking link sent · slack → #new-leads notified"); set(5, "done");
  }

  const colour: Record<Status, string> = { idle: "border-white/15 opacity-50", running: "border-[#7CF2C4] shadow-[0_0_30px_-6px_#7CF2C4]", done: "border-[#7CF2C4] bg-[#7CF2C4]/10", waiting: "border-amber-300 bg-amber-300/10 animate-pulse", skipped: "border-white/15 opacity-40 line-through" };

  return (
    <DemoFrame id={id} title="Automation demo · lead to booking" note="Simulated run · nothing is sent anywhere">
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="flex flex-col gap-3 lg:col-span-2">
          <label className="mono text-[0.62rem] opacity-60" htmlFor="wf-name">Name</label>
          <input id="wf-name" value={name} onChange={(e) => setName(e.target.value)} className="rounded-xl border border-white/15 bg-transparent px-4 py-3 outline-none focus:border-[#7CF2C4]" />
          <label className="mono text-[0.62rem] opacity-60" htmlFor="wf-msg">Enquiry message</label>
          <textarea id="wf-msg" value={msg} onChange={(e) => setMsg(e.target.value)} rows={6} className="rounded-xl border border-white/15 bg-transparent px-4 py-3 outline-none focus:border-[#7CF2C4]" />
          <button disabled={busy} onClick={run} className="rounded-full bg-[#7CF2C4] px-6 py-3 font-semibold text-[#0A0F1C] disabled:opacity-40">{busy ? "Running…" : "Submit & run workflow"}</button>
          <p className="text-xs opacity-50">Try changing the budget below $5,000 to skip the approval gate, or mention “Airbnb”, “logo” or “book”.</p>
        </div>
        <div className="lg:col-span-3">
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s} className={`rounded-xl border p-3 transition-all duration-500 ${colour[status[i]]}`}>
                <span className="mono text-[0.6rem] opacity-60">0{i + 1} · {status[i]}</span>
                <p className="mt-1 text-sm font-semibold">{s}</p>
              </li>
            ))}
          </ol>
          {waiting && (
            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-amber-300/50 bg-amber-300/10 p-3">
              <span className="text-sm">A high-value lead is waiting for human approval.</span>
              <button onClick={() => resume.current()} className="rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-black">Approve</button>
            </div>
          )}
          <pre className="mono mt-3 h-40 overflow-y-auto whitespace-pre-wrap rounded-xl bg-black/40 p-3 text-[0.68rem] normal-case leading-relaxed tracking-normal text-[#7CF2C4]" data-lenis-prevent aria-live="polite">{log.join("\n") || "› waiting for a submission…"}</pre>
          {draft && <div className="mt-3 whitespace-pre-wrap rounded-xl border border-white/10 p-4 text-sm opacity-90">{draft}</div>}
        </div>
      </div>
    </DemoFrame>
  );
}
