"use client";

import { useEffect, useRef, useState } from "react";
import { registerGsap, prefersReducedMotion } from "@/lib/motion";

/** Sticky six-step process. The big numeral and progress ring follow the step in view. */
export default function Approach({ steps }: { steps: { title: string; body: string }[] }) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap, ScrollTrigger } = registerGsap();
    const items = root.current!.querySelectorAll<HTMLElement>("[data-step]");
    const triggers = Array.from(items).map((el, i) =>
      ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setActive(i) }),
    );
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;
      items.forEach((el) => {
        gsap.fromTo(el.querySelector("[data-step-line]"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "top 40%", scrub: true } });
      });
    }, root);
    return () => { triggers.forEach((t) => t.kill()); ctx.revert(); };
  }, []);

  const pct = (active + 1) / steps.length;
  const stepColours = ["#C9330D", "#2F4BD7", "#B81F52", "#1F6B4A", "#9C2B1E", "#8A5A00"];
  const activeColour = stepColours[active % stepColours.length];
  return (
    <div ref={root} className="grid grid-cols-12 gap-6">
      <div className="col-span-12 md:col-span-5">
        <div className="md:sticky md:top-[18vh]">
          <p className="mono mb-6" style={{ color: activeColour }}>Our approach</p>
          <div className="relative flex items-end gap-6">
            <div className="relative h-[clamp(9rem,20vw,17rem)] overflow-hidden">
              <div className="display flex flex-col text-[clamp(9rem,20vw,17rem)] leading-[1] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ transform: `translateY(-${active * (100 / steps.length)}%)` }}>
                {steps.map((_, i) => <span key={i} className="block h-[clamp(9rem,20vw,17rem)]" style={{ color: stepColours[i % stepColours.length] }}>0{i + 1}</span>)}
              </div>
            </div>
            <svg viewBox="0 0 40 40" className="mb-6 h-16 w-16 -rotate-90" aria-hidden>
              <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="2" />
              <circle cx="20" cy="20" r="17" fill="none" stroke={activeColour} strokeWidth="2.5" strokeDasharray={`${pct * 106.8} 106.8`} style={{ transition: "stroke-dasharray .7s cubic-bezier(.16,1,.3,1), stroke .5s" }} />
            </svg>
          </div>
          <p className="serif-i fs-l mt-2" style={{ color: activeColour }}>{steps[active].title}.</p>
          <p className="mt-6 max-w-sm opacity-70">Six stages, one team. Every discipline works from the same brief, so nothing gets lost between design, build and launch.</p>
        </div>
      </div>
      <ol className="col-span-12 md:col-span-6 md:col-start-7">
        {steps.map((s, i) => (
          <li key={s.title} data-step className={`relative py-10 transition-opacity duration-500 md:py-[12vh] ${i === active ? "opacity-100" : "md:opacity-35"}`}>
            <div className="mb-6 h-[3px] w-full rounded-full bg-current/15"><div data-step-line className="h-[3px] origin-left rounded-full" style={{ background: `linear-gradient(90deg, ${stepColours[i % stepColours.length]}, transparent)` }} /></div>
            <div className="flex items-baseline gap-5">
              <span className="mono" style={{ color: stepColours[i % stepColours.length] }}>0{i + 1}</span>
              <h3 className="display fs-l">{s.title}</h3>
            </div>
            <p className="lede mt-5 max-w-lg opacity-80">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
