"use client";
import { useEffect, useMemo, useState } from "react";
import DemoFrame from "./DemoFrame";

/** Template-driven AI UGC planning tool: hooks, beats and a live caption preview. */
export default function UGCDemo({ id }: { id?: string }) {
  const [product, setProduct] = useState("Lumen Drop vitamin C serum");
  const [audience, setAudience] = useState("busy professionals in their 30s");
  const [benefit, setBenefit] = useState("brighter-looking skin by mid-afternoon");
  const [angle, setAngle] = useState(0);
  const [beat, setBeat] = useState(0);

  const hooks = useMemo(() => [
    { k: "Problem-first", line: `My skin looked tired by 3pm. Every day.` },
    { k: "Curiosity", line: `The one step I stopped skipping…` },
    { k: "Demo-first", line: `Watch what this does in 10 seconds.` },
  ], []);
  const beats = useMemo(() => [
    { t: "0–3s · Hook", c: hooks[angle].line },
    { t: "3–8s · Problem", c: `As one of the ${audience}, I don't have time for a 10-step routine.` },
    { t: "8–14s · Product", c: `So I tried ${product}. One step, after cleansing.` },
    { t: "14–19s · Benefit", c: `What I noticed: ${benefit}.` },
    { t: "19–22s · CTA", c: `Link's below if you want to try it.` },
  ], [angle, audience, product, benefit, hooks]);

  useEffect(() => { const t = setInterval(() => setBeat((b) => (b + 1) % 5), 2200); return () => clearInterval(t); }, []);

  return (
    <DemoFrame id={id} title="AI UGC planner" note="Template-based demo · production uses AI presenters disclosed as AI">
      <div className="grid gap-8 lg:grid-cols-[1fr_260px]">
        <div className="space-y-4">
          {([["Product", product, setProduct], ["Audience", audience, setAudience], ["Key benefit (honest, verifiable)", benefit, setBenefit]] as const).map(([l, v, set]) => (
            <label key={l} className="block"><span className="mono text-[0.62rem] opacity-60">{l}</span>
              <input value={v} onChange={(e) => set(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-transparent px-4 py-3 outline-none focus:border-[#FF8A3D]" />
            </label>
          ))}
          <div role="radiogroup" aria-label="Hook angle" className="flex flex-wrap gap-2">
            {hooks.map((h, i) => (
              <button key={h.k} role="radio" aria-checked={angle === i} onClick={() => setAngle(i)} className={`rounded-full border px-4 py-2 text-sm ${angle === i ? "border-[#FF8A3D] bg-[#FF8A3D] text-black" : "border-white/20"}`}>{h.k}</button>
            ))}
          </div>
          <ol className="divide-y divide-white/10 rounded-xl border border-white/10">
            {beats.map((b, i) => (
              <li key={b.t} className={`flex gap-4 p-3 text-sm transition-colors ${i === beat ? "bg-[#FF8A3D]/12" : ""}`}>
                <span className="mono w-28 shrink-0 text-[0.62rem] text-[#FF8A3D]">{b.t}</span><span>{b.c}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-auto w-[220px]">
          <div className="relative aspect-[9/19] overflow-hidden rounded-[30px] border-[6px] border-black bg-[radial-gradient(120%_70%_at_50%_30%,#6b3a2a,#1a0e0b)]">
            <svg viewBox="0 0 40 80" className="absolute inset-0 h-full w-full" aria-hidden><circle cx="20" cy="30" r="8" fill="#d9a184" /><path d="M4 80 Q 6 46 20 44 Q 34 46 36 80 Z" fill="#FF8A3D" /></svg>
            <span className="mono absolute right-2 top-3 rounded-full bg-black/60 px-2 py-0.5 text-[0.5rem]">AI-generated</span>
            <div className="absolute inset-x-3 bottom-14 text-center" aria-live="polite">
              <span key={beat + beats[beat].c} className="inline bg-white px-1 text-[0.9rem] font-black leading-tight text-black [box-decoration-break:clone]" style={{ animation: "floaty .4s ease-out" }}>{beats[beat].c}</span>
            </div>
            <div className="absolute inset-x-3 bottom-4 h-1 rounded bg-white/30"><div className="h-1 rounded bg-white transition-all duration-500" style={{ width: `${((beat + 1) / 5) * 100}%` }} /></div>
          </div>
          <p className="mono mt-3 text-center text-[0.6rem] opacity-60">9:16 preview · 0:22</p>
        </div>
      </div>
    </DemoFrame>
  );
}
