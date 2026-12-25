"use client";

import { useMemo, useState } from "react";
import type { SampleSpec } from "@/lib/samples";

type Option = { label: string; detail: string; output: string };

/**
 * Finished-feeling, code-rendered sample for flagship services.
 * The visitor can choose a scenario, step through the work, and see the
 * exact artefact they would receive. Everything is simulated in-browser;
 * brands are invented and no data is sent anywhere.
 */
export default function FlagshipSample({ spec }: { spec: SampleSpec }) {
  const options = (spec.options as Option[]) ?? [];
  const steps = (spec.steps as string[]) ?? [];
  const receives = (spec.receives as string[]) ?? [];
  const [selected, setSelected] = useState(0);
  const [done, setDone] = useState(0);
  const option = options[selected] ?? options[0];
  const progress = steps.length ? Math.round((done / steps.length) * 100) : 0;
  const complete = done >= steps.length && steps.length > 0;
  const p = spec.p;

  const status = useMemo(() => {
    if (complete) return "Sample deliverable ready";
    if (done > 0) return `Step ${done + 1} of ${steps.length}`;
    return "Choose a scenario, then step through it";
  }, [complete, done, steps.length]);

  return (
    <div className="overflow-hidden rounded-[20px] border border-navy/10 bg-white text-left text-navy shadow-[0_30px_60px_-40px_rgba(10,28,56,.45)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 bg-mist px-5 py-4 sm:px-7">
        <div>
          <p className="mono flex items-center gap-2 text-blue"><span aria-hidden className="h-2 w-2 shrink-0 rounded-full ring-1 ring-navy/15" style={{ background: p.ac }} />{String(spec.mode ?? "Interactive sample")}</p>
          <h3 className="display-serif mt-1.5 text-2xl leading-tight sm:text-[1.75rem]">{spec.brand}</h3>
        </div>
        <span className={`mono rounded-full px-3 py-1.5 ring-1 ${complete ? "bg-lime text-navy ring-navy/15" : "bg-navy text-mist ring-navy/20"}`} aria-live="polite">
          {status}
        </span>
      </div>

      <div className="grid gap-0 lg:grid-cols-12">
        <section className="p-5 sm:p-7 lg:col-span-7" aria-label="Sample scenario">
          <p className="text-base leading-relaxed text-navy/80 sm:text-lg">{String(spec.scenario ?? spec.caption)}</p>

          {options.length > 0 && (
            <div className="mt-6">
              <p className="mono mb-3 text-slate">Try a scenario</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Sample scenarios">
                {options.map((o, i) => (
                  <button
                    key={o.label}
                    type="button"
                    aria-pressed={i === selected}
                    onClick={() => { setSelected(i); setDone(0); }}
                    className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-all hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                      i === selected
                        ? "border-navy bg-navy text-mist shadow-[0_14px_28px_-16px_rgba(10,28,56,.6)]"
                        : "border-navy/20 bg-white text-navy hover:border-blue"
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {option && (
            <div className="mt-6 rounded-2xl bg-mist p-5">
              <p className="mono text-blue">What happens</p>
              <p className="mt-2 leading-relaxed text-navy/85">{option.detail}</p>
              <p className="mono mt-5 text-blue">Sample output</p>
              <p className="mt-2 whitespace-pre-line rounded-xl border border-navy/10 bg-white p-4 font-medium leading-relaxed text-navy">{option.output}</p>
            </div>
          )}

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold">Work through the deliverable</span>
              <span aria-hidden className="mono text-blue">{progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-mist ring-1 ring-navy/10" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Sample progress">
              <div className="h-full rounded-full bg-blue transition-all duration-500 motion-reduce:transition-none" style={{ width: `${progress}%` }} />
            </div>
            <ol className="mt-4 grid gap-2">
              {steps.map((step, i) => {
                const state = i < done ? "done" : i === done ? "current" : "next";
                return (
                  <li key={step} className={`flex items-start gap-3 rounded-xl border px-4 py-3 ${state === "current" ? "border-blue bg-mist/70" : "border-navy/10"} ${state === "next" ? "opacity-60" : ""}`}>
                    <span aria-hidden className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${state === "done" ? "bg-lime text-navy ring-1 ring-navy/15" : state === "current" ? "bg-blue text-white" : "bg-mist text-slate ring-1 ring-navy/10"}`}>
                      {state === "done" ? "✓" : i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                );
              })}
            </ol>
            <div className="mt-5 flex flex-wrap gap-3">
              {!complete ? (
                <button type="button" onClick={() => setDone((d) => Math.min(steps.length, d + 1))} className="min-h-11 rounded-full bg-navy px-5 py-2.5 font-semibold text-mist shadow-[0_16px_32px_-18px_rgba(10,28,56,.55)] transition-all hover:-translate-y-0.5 hover:bg-lime hover:text-navy motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  {done === 0 ? "Start the sample" : "Complete this step"} →
                </button>
              ) : (
                <button type="button" onClick={() => setDone(0)} className="min-h-11 rounded-full bg-navy px-5 py-2.5 font-semibold text-mist shadow-[0_16px_32px_-18px_rgba(10,28,56,.55)] transition-colors hover:bg-lime hover:text-navy motion-reduce:transition-none">
                  Replay sample
                </button>
              )}
              {done > 0 && !complete && (
                <button type="button" onClick={() => setDone(0)} className="min-h-11 rounded-full border border-navy/25 bg-white px-5 py-2.5 font-semibold text-navy transition-colors hover:border-blue motion-reduce:transition-none">
                  Reset
                </button>
              )}
            </div>
          </div>
        </section>

        <aside className="border-t border-navy/10 bg-mist/60 p-5 sm:p-7 lg:col-span-5 lg:border-l lg:border-t-0" aria-label="What the client receives">
          <p className="mono text-blue">What you receive</p>
          <ul className="mt-4 grid gap-3">
            {receives.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed">
                <span aria-hidden className="bullet-diamond text-blue" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 rounded-2xl border border-navy/10 bg-white p-4 text-sm leading-relaxed text-navy/85">
            <strong>Honest label:</strong> this is a finished sample made to show the deliverable. The brand, people and figures are invented; it is not client work and nothing you tap is sent anywhere.
          </div>
        </aside>
      </div>
    </div>
  );
}
