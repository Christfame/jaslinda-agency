"use client";
import { useState } from "react";
import DemoFrame from "./DemoFrame";

const BEFORE = { title: "Nice apartment in city center, great location!!", desc: "Beautiful apartment, very cozy and amazing. Close to everything. Perfect for couples, families, friends. Contact me for more info.", photos: ["Bathroom", "Hallway", "Bedroom", "View", "Kitchen", "Living room"] };
const AFTER = {
  title: "Sunlit loft above the old tram line · balcony + desk",
  desc: "The space — A bright top-floor loft with a west-facing balcony and a proper desk by the window.\nSleeping — One bedroom with a queen bed and blackout blinds.\nGetting around — Tram stop 2 minutes away; old town 12 minutes on foot.\nGood to know — Third floor, no lift. The street is lively until about 11pm on Fridays.",
  photos: ["View", "Living room", "Bedroom", "Bathroom", "Kitchen", "Hallway"],
};
const NOTES = ["Title leads with the most distinctive feature, not adjectives", "Photo order follows a guest's walk-through, hero view first", "Description split into scannable sections", "Honest notes (stairs, noise) prevent disappointed reviews"];

/** Before/after listing optimisation for a fictional property. */
export default function ListingDemo({ id }: { id?: string }) {
  const [after, setAfter] = useState(true);
  const L = after ? AFTER : BEFORE;
  return (
    <DemoFrame id={id} title="Listing optimisation · before / after" note="Fictional property · no booking outcomes implied" dark={false}>
      <div className="mb-5 inline-flex border border-black/15 bg-neutral-100 p-1" role="tablist">
        {["Before", "After"].map((l, i) => <button key={l} role="tab" aria-selected={after === !!i} onClick={() => setAfter(!!i)} className={`px-5 py-2 text-sm font-semibold transition-colors ${after === !!i ? "bg-black text-white" : "text-black/70 hover:bg-neutral-200 hover:text-black"}`}>{l}</button>)}
      </div>
      <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="grid grid-cols-3 gap-1 overflow-hidden rounded-xl">
            {L.photos.map((p, i) => (
              <div key={p + i} className={`relative grid place-items-center text-xs font-semibold text-white ${i === 0 ? "col-span-2 row-span-2 aspect-auto" : "aspect-square"}`}
                style={{ background: after ? ["#e0663a", "#c89a6a", "#a7836a", "#8f9c94", "#b5a58c", "#8a7b6c"][i] : "#9e978b" }}>
                <span className="absolute left-2 top-2 rounded bg-black/40 px-1.5">{i + 1}</span>{p}
              </div>
            ))}
          </div>
          <h3 className="mt-4 text-xl font-bold leading-tight">{L.title}</h3>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed opacity-80">{L.desc}</p>
        </div>
        <ul className="space-y-3">
          {NOTES.map((n, i) => (
            <li key={n} className={`rounded-xl border p-4 text-sm transition-all duration-500 ${after ? "border-black bg-neutral-100" : "border-black/10 opacity-40"}`}>
              <span className="mono text-[0.6rem] text-black">Change 0{i + 1}</span><p className="mt-1">{n}</p>
            </li>
          ))}
        </ul>
      </div>
    </DemoFrame>
  );
}
