"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Numbered process: a sticky serif heading on the left, white step cards on
 * the right. The card nearest the middle of the viewport is active (lime
 * dot, full opacity); the rest sit back. IntersectionObserver only — no
 * scroll-jacking, and nothing moves for reduced-motion visitors.
 */
export default function Approach({ steps }: { steps: { title: string; body: string }[] }) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = root.current?.querySelectorAll<HTMLElement>("[data-step]");
    if (!items || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className="grid grid-cols-12 gap-x-6 gap-y-12">
      <div className="col-span-12 md:col-span-5">
        <div className="md:sticky md:top-[calc(var(--header-h)+3rem)]">
          <p className="eyebrow flex items-center gap-2.5 text-navy/70">
            <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
            06 / 08 · Our approach
          </p>
          <h2 data-split className="display-serif mt-6 text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.0]">
            Six stages, <span className="accent-word">one brief.</span>
          </h2>
          <p data-reveal="fade" className="mt-6 max-w-sm leading-relaxed text-navy/65">
            Every discipline works from the same brief, so nothing gets lost between design, build and launch — and you always know which stage your project is in.
          </p>
          <div className="mt-10 flex items-end gap-5" aria-hidden>
            <span className="display-serif text-[clamp(4.5rem,8vw,7rem)] leading-[0.9] text-blue">
              {String(active + 1).padStart(2, "0")}
            </span>
            <span className="serif-i pb-2 text-2xl text-navy/70">{steps[active]?.title}.</span>
          </div>
          <div className="mt-6 flex gap-2" aria-hidden>
            {steps.map((s, i) => (
              <span
                key={s.title}
                className={`h-2 rounded-full transition-all duration-500 motion-reduce:transition-none ${
                  i === active ? "w-8 bg-lime ring-1 ring-navy/20" : "w-2 bg-navy/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <ol className="col-span-12 flex flex-col gap-5 md:col-span-6 md:col-start-7" data-stagger>
        {steps.map((s, i) => {
          const isActive = i === active;
          return (
            <li
              key={s.title}
              data-step={i}
              className={`rounded-[24px] border bg-white p-6 shadow-[0_24px_48px_-36px_rgba(10,28,56,.4)] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none sm:p-8 ${
                isActive ? "border-blue/40 opacity-100" : "border-navy/10 md:opacity-55"
              } ${i % 2 === 1 ? "md:ml-10" : "md:mr-10"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="display-serif text-5xl leading-none text-blue">{String(i + 1).padStart(2, "0")}</span>
                <span
                  aria-hidden
                  className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-500 motion-reduce:transition-none ${
                    isActive ? "bg-lime ring-4 ring-lime/30" : "bg-navy/15"
                  }`}
                />
              </div>
              <h3 className="display-serif mt-5 text-3xl leading-tight">{s.title}</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-navy/65">{s.body}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
