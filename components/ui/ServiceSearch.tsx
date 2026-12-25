"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type Item = { name: string; summary: string; href: string; dept: string; deptLabel: string; deptNumber: string; accent: string };
type Dept = { slug: string; label: string; number: string; accent?: string };

/* Legacy department accents remapped onto the current palette. */
const accentOf = (a: string) =>
  a.toUpperCase() === "#F2471B" ? "#2451E6" : a.toUpperCase() === "#C6F432" ? "#C8E64A" : a;

/**
 * Instant search across every service in every department. Every result
 * carries its department as a labelled chip next to the service name, so
 * same-named services offered by more than one department (lead
 * generation, CRO, book cover design…) read as department-specific.
 */
export default function ServiceSearch({ items, depts }: { items: Item[]; depts: Dept[] }) {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("all");
  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter(
      (i) =>
        (dept === "all" || i.dept === dept) &&
        terms.every((t) => (i.name + " " + i.summary + " " + i.deptLabel).toLowerCase().includes(t)),
    );
  }, [q, dept, items]);

  return (
    <div className="text-navy">
      <div className="sticky top-[var(--header-h)] z-10 -mx-[var(--gutter)] mb-8 bg-white/95 px-[var(--gutter)] pb-5 pt-5 backdrop-blur">
        <label htmlFor="svc-q" className="sr-only">Search services</label>
        <div className="flex items-center gap-4 rounded-full border border-navy/20 bg-mist px-5 transition-colors focus-within:border-blue">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className="shrink-0 text-blue"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input
            id="svc-q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search 245 services — try “Shopify”, “UGC”, “Airbnb”, “KDP”…"
            className="w-full bg-transparent py-4 text-lg text-navy outline-none placeholder:text-slate md:text-2xl"
          />
          <span className="mono shrink-0 text-slate" aria-live="polite">{results.length} found</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by department">
          {[{ slug: "all", label: "All departments", number: "", accent: undefined }, ...depts].map((d) => {
            const on = dept === d.slug;
            return (
              <button
                key={d.slug}
                onClick={() => setDept(d.slug)}
                aria-pressed={on}
                className={`chip ${on ? "chip-selected" : "bg-white text-navy"}`}
              >
                <span
                  aria-hidden
                  className="chip-dot"
                  style={d.accent && !on ? { background: accentOf(d.accent) } : undefined}
                />
                {d.number && <span className={on ? "text-lime" : "text-blue"}>{d.number}</span>}
                {d.label}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="grid gap-x-10 md:grid-cols-2">
        {results.map((i) => (
          <li key={i.href} className="border-b border-navy/10">
            <Link href={i.href} className="group flex items-start gap-4 rounded-2xl px-3 py-4 transition-colors hover:bg-mist">
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className="text-lg font-semibold leading-snug text-navy transition-colors group-hover:text-blue">{i.name}</span>
                  <span className="mono inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-white px-2.5 py-1 text-[0.6rem] text-slate">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full ring-1 ring-navy/15" style={{ background: accentOf(i.accent) }} />
                    {i.deptNumber} · {i.deptLabel}
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-slate">{i.summary}</span>
              </span>
              <span
                aria-hidden
                className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-navy/15 text-navy transition-all duration-500 group-hover:-rotate-45 group-hover:border-lime group-hover:bg-lime motion-reduce:transition-none"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {results.length === 0 && (
        <p className="py-16 text-center text-lg text-slate">
          No services match “{q}”.{" "}
          <Link href="/contact" className="ulink font-semibold text-blue">Tell us what you need</Link>{" "}
          — we may still be able to help.
        </p>
      )}
    </div>
  );
}
