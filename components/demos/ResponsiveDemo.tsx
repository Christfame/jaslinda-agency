"use client";
import { useState } from "react";
import DemoFrame from "./DemoFrame";

const SIZES = { Desktop: 1000, Tablet: 640, Phone: 340 } as const;

/** A concept site that reflows live between breakpoints — mobile-first in practice. */
export default function ResponsiveDemo({ id }: { id?: string }) {
  const [d, setD] = useState<keyof typeof SIZES>("Desktop");
  const w = SIZES[d];
  const narrow = w < 500, mid = w < 800;
  return (
    <DemoFrame id={id} title="Responsive preview" note="Concept site · resize between breakpoints">
      <div className="mb-5 flex gap-2">{(Object.keys(SIZES) as (keyof typeof SIZES)[]).map((k) => <button key={k} onClick={() => setD(k)} aria-pressed={d === k} className={`rounded-full border px-4 py-2 text-sm ${d === k ? "border-white bg-white text-black" : "border-white/20"}`}>{k}</button>)}</div>
      <div className="grid place-items-center overflow-hidden rounded-xl bg-black/30 p-4">
        <div className="overflow-hidden rounded-lg bg-[#F4EFE8] text-[#1E2A2A] transition-[width] duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ width: `min(${w}px, 100%)` }}>
          <div className="flex items-center justify-between px-5 py-3 text-sm">
            <span className="font-extrabold">Halden<span className="text-[#2E7D6B]">.</span></span>
            {narrow ? <span aria-hidden>☰</span> : <span className="flex gap-4 opacity-70"><span>Treatments</span><span>Team</span><span>Prices</span><span className="rounded-full bg-[#2E7D6B] px-3 text-white">Book</span></span>}
          </div>
          <div className={`grid gap-5 px-5 py-6 ${mid ? "grid-cols-1" : "grid-cols-2"}`}>
            <div className="flex flex-col justify-center gap-3">
              <h4 className={`leading-[0.95] ${narrow ? "text-4xl" : "text-5xl"}`} style={{ fontFamily: "Georgia, serif" }}>Calm, careful dentistry.</h4>
              <p className="text-sm opacity-70">Clear treatment information, honest price guidance and online booking.</p>
              <span className="w-fit rounded-full bg-[#2E7D6B] px-5 py-2.5 text-sm font-semibold text-white">Book an appointment</span>
            </div>
            <div className={`rounded-xl bg-[linear-gradient(160deg,#2E7D6B,#DCE6E1)] ${mid ? "aspect-[16/9]" : "aspect-[4/5]"}`} />
          </div>
          <div className={`grid gap-3 px-5 pb-6 ${narrow ? "grid-cols-1" : "grid-cols-3"}`}>
            {["Check-ups", "Whitening", "Implants"].map((t) => <div key={t} className="rounded-lg bg-[#DCE6E1] p-4 text-sm font-semibold">{t}<span className="mt-1 block text-xs font-normal opacity-60">What to expect →</span></div>)}
          </div>
        </div>
      </div>
      <p className="mono mt-3 text-[0.6rem] opacity-50">Viewport: {w}px · {narrow ? "single column, collapsed nav" : mid ? "stacked hero" : "two-column hero"}</p>
    </DemoFrame>
  );
}
