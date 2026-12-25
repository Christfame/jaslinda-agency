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
    <div className="overflow-hidden rounded-[20px] text-left shadow-[0_30px_80px_-40px_rgba(0,0,0,.55)]" style={{ background: p.bg, color: p.fg }}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-7" style={{ borderColor: `${p.fg}22` }}>
        <div>
          <p className="mono" style={{ color: p.ac }}>{String(spec.mode ?? "Interactive sample")}</p>
          <h3 className="mt-1 text-xl font-bold leading-tight sm:text-2xl">{spec.brand}</h3>
        </div>
        <span className="mono rounded-full px-3 py-1.5" style={{ background: complete ? p.ac : p.mu, color: complete ? p.bg : p.fg }} aria-live="polite">
          {status}
        </span>
      </div>

      <div className="grid gap-0 lg:grid-cols-12">
        <section className="p-5 sm:p-7 lg:col-span-7" aria-label="Sample scenario">
          <p className="text-base leading-relaxed opacity-80 sm:text-lg">{String(spec.scenario ?? spec.caption)}</p>

          {options.length > 0 && (
            <div className="mt-6">
              <p className="mono mb-3 opacity-60">Try a scenario</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Sample scenarios">
                {options.map((o, i) => (
                  <button
                    key={o.label}
                    type="button"
                    aria-pressed={i === selected}
                    onClick={() => { setSelected(i); setDone(0); }}
                    className="min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2"
                    style={{
                      borderColor: i === selected ? p.ac : `${p.fg}33`,
                      background: i === selected ? p.ac : "transparent",
                      color: i === selected ? p.bg : p.fg,
                      outlineColor: p.ac,
                    }}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {option && (
            <div className="mt-6 rounded-2xl p-5" style={{ background: p.mu }}>
              <p className="mono" style={{ color: p.ac }}>What happens</p>
              <p className="mt-2 leading-relaxed">{option.detail}</p>
              <p className="mono mt-5" style={{ color: p.ac }}>Sample output</p>
              <p className="mt-2 whitespace-pre-line rounded-xl bg-white/55 p-4 font-medium leading-relaxed text-[#17130f]">{option.output}</p>
            </div>
          )}

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold">Work through the deliverable</span>
              <span aria-hidden>{progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full" style={{ background: `${p.fg}22` }} role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Sample progress">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: p.ac }} />
            </div>
            <ol className="mt-4 grid gap-2">
              {steps.map((step, i) => {
                const state = i < done ? "done" : i === done ? "current" : "next";
                return (
                  <li key={step} className="flex items-start gap-3 rounded-xl border px-4 py-3" style={{ borderColor: state === "current" ? p.ac : `${p.fg}1f`, opacity: state === "next" ? 0.62 : 1 }}>
                    <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold" style={{ background: state === "done" ? p.ac : p.mu, color: state === "done" ? p.bg : p.fg }}>
                      {state === "done" ? "✓" : i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                );
              })}
            </ol>
            <div className="mt-5 flex flex-wrap gap-3">
              {!complete ? (
                <button type="button" onClick={() => setDone((d) => Math.min(steps.length, d + 1))} className="min-h-11 rounded-full px-5 py-2.5 font-bold transition-transform hover:-translate-y-0.5" style={{ background: p.fg, color: p.bg }}>
                  {done === 0 ? "Start the sample" : "Complete this step"} →
                </button>
              ) : (
                <button type="button" onClick={() => setDone(0)} className="min-h-11 rounded-full px-5 py-2.5 font-bold" style={{ background: p.fg, color: p.bg }}>
                  Replay sample
                </button>
              )}
              {done > 0 && !complete && (
                <button type="button" onClick={() => setDone(0)} className="min-h-11 rounded-full border px-5 py-2.5 font-semibold" style={{ borderColor: `${p.fg}44` }}>
                  Reset
                </button>
              )}
            </div>
          </div>
        </section>

        <aside className="border-t p-5 sm:p-7 lg:col-span-5 lg:border-l lg:border-t-0" style={{ borderColor: `${p.fg}22`, background: `${p.mu}66` }} aria-label="What the client receives">
          <p className="mono" style={{ color: p.ac }}>What you receive</p>
          <ul className="mt-4 grid gap-3">
            {receives.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed">
                <span aria-hidden className="bullet-diamond" style={{ color: p.ac }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 rounded-2xl bg-white/50 p-4 text-sm leading-relaxed text-[#17130f]">
            <strong>Honest label:</strong> this is a finished sample made to show the deliverable. The brand, people and figures are invented; it is not client work and nothing you tap is sent anywhere.
          </div>
        </aside>
      </div>
    </div>
  );
}
