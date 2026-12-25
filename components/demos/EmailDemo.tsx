"use client";
import { useState } from "react";
import DemoFrame from "./DemoFrame";

/** Responsive email template preview with device and dark-mode toggles. */
export default function EmailDemo({ id }: { id?: string }) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [dark, setDark] = useState(false);
  const bg = dark ? "#1b1612" : "#fffaf2", fg = dark ? "#f3e7d3" : "#2A1D14";
  return (
    <DemoFrame id={id} title="Email template preview" note="Concept template · live text, not images">
      <div className="mb-5 flex flex-wrap gap-2">
        {(["desktop", "mobile"] as const).map((d) => <button key={d} onClick={() => setDevice(d)} aria-pressed={device === d} className={`rounded-full border px-4 py-2 text-sm capitalize ${device === d ? "border-white bg-white text-black" : "border-white/20"}`}>{d}</button>)}
        <button onClick={() => setDark((x) => !x)} aria-pressed={dark} className={`rounded-full border px-4 py-2 text-sm ${dark ? "border-white bg-white text-black" : "border-white/20"}`}>Dark mode</button>
      </div>
      <div className="grid place-items-center rounded-xl bg-[#d9d3c7] p-4 md:p-8">
        <div className="overflow-hidden rounded-lg shadow-2xl transition-[width] duration-700" style={{ width: device === "desktop" ? "min(600px,100%)" : "320px", background: bg, color: fg }}>
          <div className="flex items-center justify-between border-b px-6 py-4" style={{ borderColor: dark ? "#3a2e24" : "#e8dcc6" }}>
            <span className="text-2xl" style={{ fontFamily: "Georgia, serif" }}>Fieldnote</span><span className="text-xs opacity-60">View in browser</span>
          </div>
          <div className="grid aspect-[16/7] place-items-center bg-[linear-gradient(135deg,#B5532B,#D9C6A8)]"><span className="text-3xl italic text-white" style={{ fontFamily: "Georgia, serif" }}>Brew day.</span></div>
          <div className="space-y-4 px-6 py-6">
            <h3 className={`leading-none ${device === "desktop" ? "text-4xl" : "text-3xl"}`} style={{ fontFamily: "Georgia, serif" }}>Your first bag, brewed right</h3>
            <p className="text-sm opacity-75">A 4-minute guide to the pour-over — no special kit required.</p>
            <div className={`grid gap-3 ${device === "desktop" ? "grid-cols-3" : "grid-cols-1"}`}>
              {["Grind medium-fine", "Bloom for 40s", "Pour in slow circles"].map((s, i) => (
                <div key={s} className="rounded-lg p-3 text-sm" style={{ background: dark ? "#2a221b" : "#f3e7d3" }}><span className="mb-1 block font-bold text-[#B5532B]">0{i + 1}</span>{s}</div>
              ))}
            </div>
            <a href="#" onClick={(e) => e.preventDefault()} className="inline-block rounded-full px-6 py-3 text-sm font-semibold" style={{ background: fg, color: bg }}>Shop the starter kit</a>
            <p className="border-t pt-4 text-[0.7rem] opacity-50" style={{ borderColor: dark ? "#3a2e24" : "#e8dcc6" }}>You&apos;re receiving this because you joined Fieldnote. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
