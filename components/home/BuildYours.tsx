"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type BuildYoursDepartment = {
  slug: string;
  shortName: string;
  label?: string;
  accent: string;
  count: number;
};

/**
 * "Start with what you need": pick the departments a project needs and the
 * enquiry form opens with exactly those departments pre-selected (repeated
 * `service` params, which EnquiryForm already reads). Nothing is priced or
 * promised here — scope is agreed in writing after the enquiry.
 * (File/component name kept from an earlier iteration; presentation is new.)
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
    <div className="overflow-hidden rounded-[14px] border border-ink/10 bg-paper-2 shadow-[0_36px_72px_-44px_rgba(23,18,14,.45)]">
      <span aria-hidden className="spectrum-bar block h-2 w-full" />
      <div className="p-6 sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="eyebrow">One brief, every department</p>
          <h2 data-split className="display mt-5 text-[clamp(2.4rem,4.4vw,3.75rem)] leading-[1.0]">
            Start with <span className="accent-word">what you need.</span>
          </h2>
          <p data-reveal="fade" className="mt-5 max-w-md leading-relaxed text-ink/65">
            Most projects need more than one discipline. Choose the departments yours needs — a website here, automation there, content to fill it — and we will open your enquiry with them already attached to one brief.
          </p>

          <p aria-live="polite" className="mt-6 flex items-baseline gap-3">
            <span className="display text-5xl leading-none text-vermilion-deep">{chosen.length}</span>
            <span className="max-w-[20ch] text-sm font-medium leading-snug text-ink/70">
              selected — one brief, one studio
            </span>
          </p>
          <p aria-live="polite" className="mt-3 min-h-6 max-w-md text-[15px] leading-relaxed text-ink/65">
            {chosen.length
              ? chosen.map((d) => d.label ?? d.shortName).join(" · ")
              : "Nothing selected yet — choose what you need, or just start a project and tell us in your own words."}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link href={href} className="btn btn-solid">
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
          <p className="mt-5 text-sm text-ink/55">No prices invented here — scope and cost are agreed in writing after your enquiry.</p>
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
                    className={`mono inline-flex items-center gap-2.5 rounded-[8px] border px-4 py-3 transition-all duration-300 motion-reduce:transition-none ${
                      on
                        ? "border-ink bg-ink text-paper shadow-[0_16px_32px_-18px_rgba(23,18,14,.7)]"
                        : "border-ink/25 bg-paper-2 text-ink hover:border-vermilion hover:text-vermilion-deep"
                    }`}
                  >
                    {on ? (
                      <span aria-hidden className="grid h-4 w-4 shrink-0 place-items-center rounded-[4px] bg-vermilion text-paper">
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path d="M4 12.5l5 5L20 6.5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    ) : (
                      <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ background: d.accent }} />
                    )}
                    {d.label ?? d.shortName}
                    <span className={on ? "text-paper/60" : "text-ink/45"}>{d.count}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 rounded-[14px] border border-ink/10 bg-sand p-5 sm:p-6">
            <p className="eyebrow">How it works</p>
            <ol className="mt-4 grid gap-4 text-[15px] leading-relaxed text-ink/75 sm:grid-cols-3">
              <li><span className="display mr-2 text-xl text-vermilion-deep">1</span>Choose what you need — one department or all ten.</li>
              <li><span className="display mr-2 text-xl text-vermilion-deep">2</span>Send the brief; it arrives with your departments attached.</li>
              <li><span className="display mr-2 text-xl text-vermilion-deep">3</span>We reply with scope, priorities and next steps in writing.</li>
            </ol>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
