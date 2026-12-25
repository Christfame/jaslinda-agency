"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type BuildYoursDepartment = {
  slug: string;
  shortName: string;
  label?: string;
  count: number;
};

/**
 * "Start with what you need" — a booking-style three-step flow, Jaslinda's
 * own version: 1) pick the departments, 2) budget, timeline and a few
 * details, 3) send the brief from your own email app or WhatsApp, or open
 * the full contact form pre-filled. Honest throughout: there is no direct
 * sending endpoint on this site, so nothing here claims to send for you —
 * the buttons open your app with the summary already written.
 */
export default function BuildYours({
  departments,
  budgets = [],
  timelines = [],
  email = "",
  whatsapp = "",
}: {
  departments: BuildYoursDepartment[];
  budgets?: string[];
  timelines?: string[];
  email?: string;
  whatsapp?: string;
}) {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [name, setName] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [details, setDetails] = useState("");

  const toggle = (slug: string) =>
    setSelected((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]));

  const chosen = useMemo(
    () => departments.filter((d) => selected.includes(d.slug)),
    [departments, selected],
  );

  const summary = useMemo(() => {
    const lines = [
      "Hello Jaslinda Agency, I'd like to start a project.",
      "",
      `Departments: ${chosen.length ? chosen.map((d) => d.label ?? d.shortName).join(", ") : "Not sure yet — please advise"}`,
    ];
    if (budget) lines.push(`Budget: ${budget}`);
    if (timeline) lines.push(`Timeline: ${timeline}`);
    if (name.trim()) lines.push(`Name: ${name.trim()}`);
    if (fromEmail.trim()) lines.push(`Email: ${fromEmail.trim()}`);
    if (details.trim()) lines.push("", "About the project:", details.trim());
    return lines.join("\n");
  }, [chosen, budget, timeline, name, fromEmail, details]);

  const contactHref = useMemo(() => {
    const params = new URLSearchParams();
    chosen.forEach((d) => params.append("service", `${d.shortName} (general)`));
    if (budget) params.set("budget", budget);
    if (timeline) params.set("timeline", timeline);
    if (name.trim()) params.set("name", name.trim());
    if (fromEmail.trim()) params.set("email", fromEmail.trim());
    if (details.trim()) params.set("description", details.trim());
    const qs = params.toString();
    return qs ? `/contact?${qs}` : "/contact";
  }, [chosen, budget, timeline, name, fromEmail, details]);

  const mailto = email
    ? `mailto:${email}?subject=${encodeURIComponent("Project enquiry — Jaslinda Agency")}&body=${encodeURIComponent(summary)}`
    : "";
  const waDigits = whatsapp.replace(/[^\d]/g, "");
  const waHref = waDigits ? `https://wa.me/${waDigits}?text=${encodeURIComponent(summary)}` : "";

  const steps = ["What you need", "Budget & timing", "Send your brief"];

  return (
    <div className="overflow-hidden rounded-[14px] border border-ink/10 bg-paper-2 shadow-[0_36px_72px_-44px_rgba(10,10,10,.45)]">
      <span aria-hidden className="block h-1.5 w-full bg-ink" />
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">One brief, every department</p>
            <h2 data-split className="display mt-5 text-[clamp(2.4rem,4.4vw,3.75rem)] leading-[1.0]">
              Start with <span className="accent-word">what you need.</span>
            </h2>
            <p data-reveal="fade" className="mt-5 max-w-md leading-relaxed text-ink/65">
              Most projects need more than one discipline. Choose the departments yours needs — a website here,
              automation there, content to fill it — add your budget and timing, then send one brief by email or
              WhatsApp. Three short steps, like booking, not a form marathon.
            </p>

            <ol className="mt-8 space-y-2" aria-label="Start a project in three steps">
              {steps.map((label, i) => {
                const n = i + 1;
                const state = n === step ? "current" : n < step ? "done" : "todo";
                return (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => setStep(n)}
                      aria-current={state === "current" ? "step" : undefined}
                      className={`flex w-full items-center gap-3 rounded-[10px] border px-4 py-3 text-left transition-colors duration-300 motion-reduce:transition-none ${
                        state === "current"
                          ? "border-ink bg-ink text-paper"
                          : "border-ink/20 bg-paper text-ink hover:border-ink"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-[6px] text-sm font-bold ${
                          state === "current" ? "bg-paper text-ink" : "bg-ink text-paper"
                        }`}
                      >
                        {state === "done" ? "✓" : n}
                      </span>
                      <span className="font-semibold">{label}</span>
                      {n === 1 && chosen.length > 0 && (
                        <span className={`mono ml-auto ${state === "current" ? "text-paper/70" : "text-ink/50"}`}>
                          {chosen.length} selected
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>

            <p aria-live="polite" className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/65">
              {chosen.length
                ? chosen.map((d) => d.label ?? d.shortName).join(" · ")
                : "Nothing selected yet — choose what you need, or just start and tell us in your own words."}
            </p>
            <p className="mt-4 text-sm text-ink/55">
              No prices invented here — scope and cost are agreed in writing after your enquiry.
              {email && (
                <>
                  {" "}Prefer plain email?{" "}
                  <a href={`mailto:${email}`} className="font-semibold text-ink underline underline-offset-4">
                    {email}
                  </a>
                </>
              )}
              {whatsapp && (
                <>
                  {" "}· Call or WhatsApp{" "}
                  <a href={`tel:${waDigits ? `+${waDigits}` : whatsapp}`} className="font-semibold text-ink underline underline-offset-4">
                    {whatsapp}
                  </a>
                </>
              )}
            </p>
          </div>

          <div className="lg:col-span-7">
            {step === 1 && (
              <div>
                <p className="mono text-ink/60">Step 1 of 3 — choose the departments</p>
                <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Choose the departments your project needs">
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
                              ? "border-ink bg-ink text-paper shadow-[0_16px_32px_-18px_rgba(10,10,10,.7)]"
                              : "border-ink/30 bg-paper text-ink hover:border-ink hover:bg-sand"
                          }`}
                        >
                          {on ? (
                            <span aria-hidden className="grid h-4 w-4 shrink-0 place-items-center rounded-[4px] bg-paper text-ink">
                              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" aria-hidden>
                                <path d="M4 12.5l5 5L20 6.5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </span>
                          ) : (
                            <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-ink" />
                          )}
                          {d.label ?? d.shortName}
                          <span className={on ? "text-paper/60" : "text-ink/45"}>{d.count}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={() => setStep(2)} className="btn btn-solid">
                    Continue <span className="arrow">→</span>
                  </button>
                  {chosen.length > 0 && (
                    <button type="button" onClick={() => setSelected([])} className="btn btn-ghost">
                      Clear
                    </button>
                  )}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <p className="mono text-ink/60">Step 2 of 3 — budget, timing, a few details</p>
                {budgets.length > 0 && (
                  <div className="mt-6" role="radiogroup" aria-label="Estimated budget">
                    <p className="mono mb-3 text-ink/60">Estimated budget</p>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button
                          type="button"
                          key={b}
                          role="radio"
                          aria-checked={budget === b}
                          onClick={() => setBudget(budget === b ? "" : b)}
                          className={`rounded-[8px] border px-3.5 py-2 text-sm transition-colors motion-reduce:transition-none ${
                            budget === b ? "border-ink bg-ink text-paper" : "border-ink/25 bg-paper text-ink hover:border-ink"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {timelines.length > 0 && (
                  <div className="mt-6" role="radiogroup" aria-label="Timeline">
                    <p className="mono mb-3 text-ink/60">Timeline</p>
                    <div className="flex flex-wrap gap-2">
                      {timelines.map((t) => (
                        <button
                          type="button"
                          key={t}
                          role="radio"
                          aria-checked={timeline === t}
                          onClick={() => setTimeline(timeline === t ? "" : t)}
                          className={`rounded-[8px] border px-3.5 py-2 text-sm transition-colors motion-reduce:transition-none ${
                            timeline === t ? "border-ink bg-ink text-paper" : "border-ink/25 bg-paper text-ink hover:border-ink"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mono mb-2 block text-ink/60">Your name</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      placeholder="Your name"
                      className="w-full rounded-[8px] border border-ink/20 bg-paper px-4 py-3 text-ink outline-none placeholder:text-ink/40 focus:border-ink focus:ring-2 focus:ring-ink/20"
                    />
                  </label>
                  <label className="block">
                    <span className="mono mb-2 block text-ink/60">Your email</span>
                    <input
                      value={fromEmail}
                      onChange={(e) => setFromEmail(e.target.value)}
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      className="w-full rounded-[8px] border border-ink/20 bg-paper px-4 py-3 text-ink outline-none placeholder:text-ink/40 focus:border-ink focus:ring-2 focus:ring-ink/20"
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mono mb-2 block text-ink/60">About the project</span>
                    <textarea
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      rows={4}
                      placeholder="What are you building, who is it for, what exists today?"
                      className="w-full resize-y rounded-[8px] border border-ink/20 bg-paper px-4 py-3 text-ink outline-none placeholder:text-ink/40 focus:border-ink focus:ring-2 focus:ring-ink/20"
                    />
                  </label>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={() => setStep(1)} className="btn btn-ghost">
                    ← Back
                  </button>
                  <button type="button" onClick={() => setStep(3)} className="btn btn-solid">
                    Review &amp; send <span className="arrow">→</span>
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <p className="mono text-ink/60">Step 3 of 3 — send it your way</p>
                <div className="mt-5 rounded-[14px] border border-ink/10 bg-sand p-5 sm:p-6">
                  <p className="mono text-ink/60">Your brief</p>
                  <pre className="mt-3 whitespace-pre-wrap font-sans text-[15px] leading-relaxed text-ink/85">{summary}</pre>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink/60">
                  This site has no direct sending endpoint, so your brief sends from your own app — already written,
                  you just press send. We reply to every enquiry personally.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {mailto && (
                    <a href={mailto} className="btn btn-solid">
                      Send by email <span className="arrow">→</span>
                    </a>
                  )}
                  {waHref && (
                    <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-ghost">
                      Send on WhatsApp <span className="arrow">→</span>
                    </a>
                  )}
                  <Link href={contactHref} className="btn btn-ghost">
                    Full contact form
                  </Link>
                  <button type="button" onClick={() => setStep(2)} className="ulink px-2 py-3 font-semibold text-ink">
                    Edit details
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
