"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Numbered process: full-width heading row (title left, intro + live stage
 * counter right), then all six steps in a grid — no dead half, and no sticky
 * column (which cannot stick inside an overflow-hidden section anyway).
 * The card nearest the middle of the viewport is active (lime dot, blue
 * border). IntersectionObserver only — no scroll-jacking, and nothing moves
 * for reduced-motion visitors.
 */
export default function Approach({ steps }: { steps: { title: string; body: string }[] }) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = root.current?.querySelectorAll<HTMLElement>("[data-step]");
    if (!items || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        // Steps now sit in rows, so several can cross the band at once;
        // the earliest of them is the current stage.
        const hits = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => Number((entry.target as HTMLElement).dataset.step));
        if (hits.length) setActive(Math.min(...hits));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root}>
      <div className="grid grid-cols-12 items-end gap-x-6 gap-y-8">
        <div className="col-span-12 lg:col-span-7">
          <p className="eyebrow flex items-center gap-2.5 text-navy/70">
            <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
            06 / 08 · Our approach
          </p>
          <h2 data-split className="display-serif mt-5 text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.0]">
            Six stages, <span className="accent-word">one brief.</span>
          </h2>
        </div>
        <div className="col-span-12 lg:col-span-5">
          <p data-reveal="fade" className="max-w-md leading-relaxed text-navy/65">
            Every discipline works from the same brief, so nothing gets lost between design, build and launch — and you always know which stage your project is in.
          </p>
          <div className="mt-5 flex items-end gap-5" aria-hidden>
            <span className="display-serif text-6xl leading-[0.9] text-blue">
              {String(active + 1).padStart(2, "0")}
            </span>
            <span className="serif-i pb-1 text-2xl text-navy/70">{steps[active]?.title}.</span>
            <span className="mb-2 ml-auto flex gap-2">
              {steps.map((s, i) => (
                <span
                  key={s.title}
                  className={`h-2 rounded-full transition-all duration-500 motion-reduce:transition-none ${
                    i === active ? "w-8 bg-lime ring-1 ring-navy/20" : "w-2 bg-navy/20"
                  }`}
                />
              ))}
            </span>
          </div>
        </div>
      </div>

      <ol className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-10" data-stagger>
        {steps.map((s, i) => {
          const isActive = i === active;
          return (
            <li
              key={s.title}
              data-step={i}
              className={`rounded-[24px] border bg-white p-6 shadow-[0_24px_48px_-36px_rgba(10,28,56,.4)] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none ${
                isActive ? "border-blue/50 shadow-[0_28px_56px_-32px_rgba(36,81,230,.45)]" : "border-navy/10"
              } ${i % 3 === 1 ? "lg:translate-y-6" : ""}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="display-serif text-4xl leading-none text-blue">{String(i + 1).padStart(2, "0")}</span>
                <span
                  aria-hidden
                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-500 motion-reduce:transition-none ${
                    isActive ? "bg-lime ring-4 ring-lime/30" : "bg-navy/15"
                  }`}
                />
              </div>
              <h3 className="display-serif mt-4 text-[1.7rem] leading-tight">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy/65">{s.body}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
