"use client";
import { useState } from "react";
import DemoFrame from "./DemoFrame";

const STAGES = ["Topic", "Research", "Script", "Voice", "Edit", "Thumbnail", "Publish"];

/** Shows how one topic flows through a channel production pipeline. */
export default function ChannelDemo({ id }: { id?: string }) {
  const [topic, setTopic] = useState("why Mars lost its atmosphere");
  const [stage, setStage] = useState(0);
  const words = topic.replace(/^(why|how|what|the)\s+/i, "").split(/\s+/).filter((w) => w.length > 2);
  const thumb = words.slice(0, 3).join(" ").toUpperCase();
  const titles = [
    `Why ${cap(topic.replace(/^why\s+/i, ""))}`,
    `The Real Reason ${cap(topic.replace(/^why\s+/i, ""))}`,
    `${cap(words[0] ?? "This")}: The Story Nobody Tells`,
  ];
  return (
    <DemoFrame id={id} title="Channel pipeline" note="Demonstration · every script is fact-checked by a person">
      <label className="block"><span className="mono text-[0.62rem] opacity-60">Video topic</span>
        <input value={topic} onChange={(e) => setTopic(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-transparent px-4 py-3 text-lg outline-none focus:border-[#7CF2C4]" />
      </label>
      <ol className="mt-5 flex flex-wrap gap-2">
        {STAGES.map((s, i) => (
          <li key={s}><button onClick={() => setStage(i)} className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${i <= stage ? "border-[#7CF2C4] bg-[#7CF2C4] text-black" : "border-white/20"}`}>{i + 1}. {s}</button></li>
        ))}
      </ol>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="relative aspect-video overflow-hidden rounded-xl border-l-[6px] border-[#7CF2C4] bg-[#0b0e24]">
          <div className="absolute -right-[10%] top-[8%] aspect-square w-[60%] rounded-full bg-[radial-gradient(circle_at_30%_30%,#e2774a,#000)]" />
          <p className="display absolute left-[6%] top-[12%] max-w-[60%] text-[clamp(1.4rem,3vw,2.4rem)] uppercase leading-[0.9]">{thumb || "YOUR TOPIC"}</p>
          <span className="mono absolute bottom-2 right-2 bg-black/80 px-1 text-[0.6rem]">12:04</span>
        </div>
        <div className="space-y-3 text-sm">
          <p className="mono text-[0.62rem] text-[#7CF2C4]">Title options</p>
          <ul className="space-y-1">{titles.map((t) => <li key={t} className="rounded-lg bg-white/5 px-3 py-2">{t}</li>)}</ul>
          <p className="mono pt-2 text-[0.62rem] text-[#7CF2C4]">Outline</p>
          <ol className="list-decimal space-y-1 pl-5 opacity-80"><li>Cold open: the question in 15 seconds</li><li>Context: what we know</li><li>The evidence, chapter by chapter</li><li>What it means — and what&apos;s still unknown</li><li>One clear call to action</li></ol>
        </div>
      </div>
    </DemoFrame>
  );
}
function cap(s: string) { return s.replace(/\b\w/g, (c) => c.toUpperCase()); }
