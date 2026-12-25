"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import JBlock from "@/components/ui/JBlock";

export type BuildYoursDepartment = {
  slug: string;
  shortName: string;
  label?: string;
  accent: string;
  count: number;
};

/**
 * "Build yours" configurator: pick the departments a project needs and the
 * enquiry form opens with exactly those parts pre-selected (repeated
 * `service` params, which EnquiryForm already reads). Nothing is priced or
 * promised here — scope is agreed in writing after the enquiry.
 */
export default function BuildYours({ departments }: { departments: BuildYoursDepartment[] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (slug: string) =>
    setSelected((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]));

  const chosen = useMemo(
    () => departments.filter((d) => selected.includes(d.slug)),
    [departments, selected],
  );
  const href = chosen.length
    ? `/contact?${chosen.map((d) => `service=${encodeURIComponent(`${d.shortName} (general)`)}`).join("&")}`
    : "/contact";

  return (
    <div className="rounded-[28px] border border-navy/10 bg-white p-6 shadow-[0_36px_72px_-44px_rgba(10,28,56,.45)] sm:p-10 lg:p-12">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="flex items-start justify-between gap-6">
            <p className="eyebrow flex items-center gap-2.5 text-navy/70">
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
              04 / 08 · Build yours
            </p>
            <div aria-hidden className="h-16 w-16 shrink-0 -rotate-6 lg:h-20 lg:w-20">
              <JBlock className="h-full w-full" />
            </div>
          </div>
          <h2 data-split className="display-serif mt-6 text-[clamp(2.4rem,4.4vw,3.75rem)] leading-[1.0]">
            Build yours, <span className="accent-word">part by part.</span>
          </h2>
          <p data-reveal="fade" className="mt-5 max-w-md leading-relaxed text-navy/65">
            Most projects need more than one discipline. Tap the parts yours needs — a website here, automation there, content to fill it — and we will open your enquiry with those departments already attached to one brief.
          </p>

          <p aria-live="polite" className="mt-8 flex items-baseline gap-3">
            <span className="display-serif text-6xl leading-none text-blue">{chosen.length}</span>
            <span className="max-w-[16ch] text-sm font-medium leading-snug text-navy/70">
              {chosen.length === 1 ? "part wired to one studio" : "parts wired to one studio"}
            </span>
          </p>
          <p aria-live="polite" className="mt-3 min-h-6 max-w-md text-[15px] leading-relaxed text-navy/65">
            {chosen.length
              ? chosen.map((d) => d.label ?? d.shortName).join(" · ")
              : "Nothing selected yet — pick the parts you need, or just start a project and tell us in your own words."}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={href} className="btn btn-solid">
              <span aria-hidden className="btn-dot" />
              {chosen.length ? "Send this brief" : "Start a project"} <span className="arrow">→</span>
            </Link>
            {chosen.length > 0 && (
              <button
                type="button"
                onClick={() => setSelected([])}
                className="btn btn-ghost"
              >
                Clear
              </button>
            )}
          </div>
          <p className="mt-5 text-sm text-navy/55">No prices invented here — scope and cost are agreed in writing after your enquiry.</p>
        </div>

        <div className="lg:col-span-7">
          <ul className="flex flex-wrap gap-2.5" aria-label="Choose the departments your project needs">
            {departments.map((d) => {
              const on = selected.includes(d.slug);
              return (
                <li key={d.slug}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(d.slug)}
                    className={`mono inline-flex items-center gap-2.5 rounded-full border px-4 py-3 transition-all duration-300 motion-reduce:transition-none ${
                      on
                        ? "border-navy bg-navy text-white shadow-[0_16px_32px_-18px_rgba(10,28,56,.7)]"
                        : "border-navy/25 bg-white text-navy hover:border-blue hover:text-blue"
                    }`}
                  >
                    {on ? (
                      <span aria-hidden className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-lime text-navy">
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path d="M4 12.5l5 5L20 6.5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    ) : (
                      <span aria-hidden className="h-2 w-2 shrink-0 rounded-full" style={{ background: d.accent }} />
                    )}
                    {d.label ?? d.shortName}
                    <span className={on ? "text-lime" : "text-navy/45"}>{d.count}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 rounded-[20px] bg-mist p-5 sm:p-6">
            <p className="eyebrow text-navy/60">How it works</p>
            <ol className="mt-4 grid gap-4 text-[15px] leading-relaxed text-navy/75 sm:grid-cols-3">
              <li><span className="display-serif mr-2 text-xl text-blue">1</span>Pick the parts — one department or all ten.</li>
              <li><span className="display-serif mr-2 text-xl text-blue">2</span>Send the brief; it arrives with your parts attached.</li>
              <li><span className="display-serif mr-2 text-xl text-blue">3</span>We reply with scope, priorities and next steps in writing.</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
