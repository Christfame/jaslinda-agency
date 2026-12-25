"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type Item = { name: string; summary: string; href: string; dept: string; deptLabel: string; deptNumber: string; accent: string };
type Dept = { slug: string; label: string; number: string; accent?: string };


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
    <div className="text-black">
      <div className="sticky top-[var(--header-h)] z-10 -mx-[var(--gutter)] mb-8 bg-white/95 px-[var(--gutter)] pb-5 pt-5 backdrop-blur">
        <label htmlFor="svc-q" className="sr-only">Search services</label>
        <div className="flex items-center gap-4 border border-black/20 bg-neutral-100 px-5 transition-colors focus-within:border-black focus-within:ring-2 focus-within:ring-black/15">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className="shrink-0 text-black"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input
            id="svc-q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search 245 services — try “Shopify”, “UGC”, “Airbnb”, “KDP”…"
            className="w-full bg-transparent py-4 text-lg text-black outline-none placeholder:text-neutral-600 md:text-2xl"
          />
          <span className="mono shrink-0 text-neutral-600" aria-live="polite">{results.length} found</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by department">
          {[{ slug: "all", label: "All departments", number: "", accent: undefined }, ...depts].map((d) => {
            const on = dept === d.slug;
            return (
              <button
                key={d.slug}
                onClick={() => setDept(d.slug)}
                aria-pressed={on}
                className={`mono inline-flex min-h-10 items-center gap-2 border px-3.5 py-2 transition-colors ${on ? "border-black bg-black text-white" : "border-black/20 bg-white text-black hover:border-black hover:bg-neutral-100"}`}
              >
                <span aria-hidden className={`h-1.5 w-1.5 shrink-0 ${on ? "bg-white" : "bg-black"}`} />
                {d.number && <span className={on ? "text-white/70" : "text-neutral-500"}>{d.number}</span>}
                {d.label}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="grid gap-x-10 md:grid-cols-2">
        {results.map((i) => (
          <li key={i.href} className="border-b border-black/10">
            <Link href={i.href} className="group flex items-start gap-4 px-3 py-4 transition-colors hover:bg-neutral-100">
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className="text-lg font-semibold leading-snug text-black transition-colors group-hover:text-black group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{i.name}</span>
                  <span className="mono inline-flex items-center gap-1.5 border border-black/15 bg-white px-2.5 py-1 text-[0.6rem] text-neutral-600">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-black" />
                    {i.deptNumber} · {i.deptLabel}
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-neutral-600">{i.summary}</span>
              </span>
              <span
                aria-hidden
                className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center border border-black/15 text-black transition-all duration-500 group-hover:-rotate-45 group-hover:border-black group-hover:bg-black group-hover:text-white motion-reduce:transition-none"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {results.length === 0 && (
        <p className="py-16 text-center text-lg text-neutral-600">
          No services match “{q}”.{" "}
          <Link href="/contact" className="ulink font-semibold text-black">Tell us what you need</Link>{" "}
          — we may still be able to help.
        </p>
      )}
    </div>
  );
}
