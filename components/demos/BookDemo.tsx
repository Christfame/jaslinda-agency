"use client";
import { useState } from "react";
import DemoFrame from "./DemoFrame";

const TRIMS = { "5 × 8 in": 5 / 8, "5.5 × 8.5 in": 5.5 / 8.5, "6 × 9 in": 6 / 9 } as const;
const FONTS = { "Instrument Serif": "var(--font-instrument), Georgia, serif", Georgia: "Georgia, serif", "Book Antiqua": "'Book Antiqua', Palatino, serif" } as const;
const TEXT = "The road ran white between the pans, and the wind carried salt in it the way other winds carry rain. Mara had walked it every morning since she was nine, counting the posts, counting the gulls, counting nothing at all once the counting stopped being a game. That morning there were eleven gulls and one stranger, and the stranger was sitting on her post.";

/** Live book interior: trim, typeface, size/leading and chapter-opening styles. */
export default function BookDemo({ id }: { id?: string }) {
  const [trim, setTrim] = useState<keyof typeof TRIMS>("5.5 × 8.5 in");
  const [font, setFont] = useState<keyof typeof FONTS>("Instrument Serif");
  const [size, setSize] = useState(11.5);
  const [lead, setLead] = useState(1.32);
  const [dropCap, setDropCap] = useState(true);
  const ratio = TRIMS[trim];
  const page = (opener: boolean, n: number) => (
    <div className="relative flex-1 bg-[#fbf6ec] text-[#2a2018] shadow-inner" style={{ aspectRatio: String(ratio), padding: "11% 11% 12% 13%", fontFamily: FONTS[font], fontSize: `${size * 0.105}cqw`, lineHeight: lead, containerType: "inline-size" }}>
      {!opener && <p className="mono mb-[6%] text-center text-[0.55em] tracking-[0.3em] opacity-60">THE SALT ROAD</p>}
      {opener && <div className="mb-[8%] mt-[18%] text-center"><p className="mono text-[0.55em] tracking-[0.3em]">CHAPTER ONE</p><p className="mt-[2%] text-[1.6em] leading-tight">The Long Flats</p></div>}
      <p className="hyphens-auto text-justify" lang="en">
        {opener && dropCap ? <><span className="float-left mr-[0.08em] mt-[0.08em] text-[3.4em] leading-[0.8] text-[#9C2B1E]">T</span><span className="uppercase tracking-wider">he road ran white</span>{TEXT.slice(16)}</> : TEXT}
      </p>
      {!opener && <p className="mt-[0.6em] indent-[1.5em] text-justify">{TEXT.slice(0, 180)}</p>}
      <span className="absolute bottom-[5%] left-1/2 -translate-x-1/2 text-[0.6em]">{n}</span>
    </div>
  );
  return (
    <DemoFrame id={id} title="Book interior formatter" note="Sample text is original · output mirrors KDP print settings">
      <div className="mb-6 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-5">
        <label className="flex flex-col gap-1"><span className="mono text-[0.6rem] opacity-60">Trim size</span><select value={trim} onChange={(e) => setTrim(e.target.value as keyof typeof TRIMS)} className="rounded-lg border border-white/15 bg-transparent px-3 py-2">{Object.keys(TRIMS).map((t) => <option key={t} className="text-black">{t}</option>)}</select></label>
        <label className="flex flex-col gap-1"><span className="mono text-[0.6rem] opacity-60">Typeface</span><select value={font} onChange={(e) => setFont(e.target.value as keyof typeof FONTS)} className="rounded-lg border border-white/15 bg-transparent px-3 py-2">{Object.keys(FONTS).map((t) => <option key={t} className="text-black">{t}</option>)}</select></label>
        <label className="flex flex-col gap-1"><span className="mono text-[0.6rem] opacity-60">Size · {size}pt</span><input type="range" min={10} max={13} step={0.5} value={size} onChange={(e) => setSize(+e.target.value)} className="accent-[#9C2B1E]" /></label>
        <label className="flex flex-col gap-1"><span className="mono text-[0.6rem] opacity-60">Leading · {lead.toFixed(2)}</span><input type="range" min={1.15} max={1.6} step={0.01} value={lead} onChange={(e) => setLead(+e.target.value)} className="accent-[#9C2B1E]" /></label>
        <label className="flex items-center gap-2 self-end pb-2"><input type="checkbox" checked={dropCap} onChange={(e) => setDropCap(e.target.checked)} className="accent-[#9C2B1E]" /> Drop cap opener</label>
      </div>
      <div className="mx-auto flex max-w-3xl gap-[2px] rounded bg-black/40 p-[2px]">{page(false, 14)}{page(true, 15)}</div>
    </DemoFrame>
  );
}
