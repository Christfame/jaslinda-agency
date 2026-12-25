"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import DeptMedia from "@/components/ui/DeptMedia";

export type TourDepartment = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  tagline: string;
  intro: string;
  count: number;
  top: string[];
};

/**
 * The department tour: Jaslinda's own cinematic scroll. Each of the ten
 * departments is a full-width scene — alternating black and white — with
 * its real department film (deferred, muted, poster-first via DeptMedia),
 * a short bold heading, a long description, its top services and a way in.
 * A numbered progress rail tracks position on desktop; on mobile each
 * scene carries its own "03 / 10" marker. Content is fully visible with
 * no JS and under reduced motion — the observer only moves the rail.
 */
export default function DepartmentTour({ departments }: { departments: TourDepartment[] }) {
  const [active, setActive] = useState(0);
  const sceneRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const i = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(i)) setActive(i);
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    sceneRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (i: number) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sceneRefs.current[i]?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  };

  return (
    <div className="relative">
      {/* Progress rail — desktop only, sticky through the whole tour.
          mix-blend-difference keeps it legible on black and white scenes. */}
      <nav
        aria-label="Department tour progress"
        className="pointer-events-none absolute inset-y-0 right-3 z-20 hidden mix-blend-difference lg:block xl:right-6"
      >
        <div className="sticky top-[38vh] flex flex-col items-center gap-2.5">
          <span className="mono mb-1 text-white" aria-hidden>
            {String(active + 1).padStart(2, "0")}
          </span>
          {departments.map((d, i) => (
            <button
              key={d.slug}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${d.name}`}
              aria-current={i === active ? "true" : undefined}
              className="pointer-events-auto grid h-6 w-6 place-items-center"
            >
              <span
                aria-hidden
                className={`block rounded-full bg-white transition-all duration-500 motion-reduce:transition-none ${
                  i === active ? "h-2.5 w-2.5 opacity-100" : "h-1.5 w-1.5 opacity-40 hover:opacity-80"
                }`}
              />
            </button>
          ))}
          <span className="mono mt-1 text-white/60" aria-hidden>
            {String(departments.length).padStart(2, "0")}
          </span>
        </div>
      </nav>

      {departments.map((d, i) => {
        const dark = i % 2 === 0;
        const flip = i % 2 === 1;
        return (
          <article
            key={d.slug}
            id={`tour-${d.slug}`}
            data-index={i}
            ref={(el) => {
              sceneRefs.current[i] = el;
            }}
            aria-labelledby={`tour-${d.slug}-title`}
            className={`scene relative flex items-center overflow-hidden ${
              dark ? "env-ink ruled" : "bg-paper text-ink"
            }`}
          >
            <div className="wrap relative w-full py-16 sm:py-20 lg:py-24">
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                {/* Visual scene */}
                <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
                  <Link
                    href={`/services/${d.slug}`}
                    data-cursor="Explore"
                    className="group relative block overflow-hidden rounded-[14px] border border-current/15 shadow-[0_40px_80px_-44px_rgba(10,10,10,.65)]"
                    aria-label={`Explore ${d.name} — all ${d.count} services`}
                  >
                    <DeptMedia
                      slug={d.slug}
                      className="aspect-[4/3] w-full transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none sm:aspect-[16/10]"
                    />
                    <span
                      aria-hidden
                      className={`mono absolute bottom-4 left-4 rounded-[6px] px-2.5 py-1.5 ${
                        dark ? "bg-paper text-ink" : "bg-ink text-paper"
                      }`}
                    >
                      {d.number} · {d.count} services
                    </span>
                  </Link>
                </div>

                {/* Copy */}
                <div className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
                  <p className="eyebrow">
                    {String(i + 1).padStart(2, "0")} / {String(departments.length).padStart(2, "0")} — {d.name}
                  </p>
                  <h3
                    id={`tour-${d.slug}-title`}
                    data-split
                    className="display mt-5 text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1.0]"
                  >
                    {d.shortName}
                  </h3>
                  <p className={`mt-4 text-xl font-semibold leading-snug ${dark ? "text-paper" : "text-ink"}`}>
                    {d.tagline}
                  </p>
                  <p
                    data-reveal="fade"
                    className={`mt-4 max-w-xl text-lg leading-relaxed ${dark ? "text-paper/75" : "text-ink/70"}`}
                  >
                    {d.intro}
                  </p>

                  <ul className="mt-7 flex flex-wrap gap-2" aria-label={`Popular ${d.shortName} services`}>
                    {d.top.map((s) => (
                      <li
                        key={s}
                        className={`mono rounded-[8px] border px-3 py-2 leading-relaxed ${
                          dark ? "border-paper/30 text-paper/85" : "border-ink/25 text-ink/75"
                        }`}
                      >
                        {s}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 flex flex-wrap items-center gap-3">
                    <Link href={`/services/${d.slug}`} className="btn btn-solid">
                      Explore {d.shortName} <span className="arrow">→</span>
                    </Link>
                    <Link
                      href={`/contact?department=${d.slug}`}
                      className={`btn btn-ghost ${dark ? "border-paper/40 text-paper" : ""}`}
                    >
                      Talk to us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
