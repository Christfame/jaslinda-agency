"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type Item = { name: string; summary: string; href: string; dept: string; deptNumber: string; accent: string };

/** Instant search across every service in every department. */
export default function ServiceSearch({ items, depts }: { items: Item[]; depts: { slug: string; label: string; number: string }[] }) {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("all");
  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((i) => (dept === "all" || i.dept === dept) && terms.every((t) => (i.name + " " + i.summary).toLowerCase().includes(t)));
  }, [q, dept, items]);

  return (
    <div>
      <div className="sticky top-0 z-10 -mx-[var(--gutter)] mb-8 border-b border-current/15 bg-[var(--bg)] px-[var(--gutter)] pb-5 pt-5">
        <label htmlFor="svc-q" className="sr-only">Search services</label>
        <div className="flex items-center gap-4 border-b border-current/40 focus-within:border-vermilion">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input id="svc-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search 245 services — try “Shopify”, “UGC”, “Airbnb”, “KDP”…" className="w-full bg-transparent py-4 text-xl outline-none placeholder:opacity-40 md:text-3xl" />
          <span className="mono shrink-0 opacity-60" aria-live="polite">{results.length} found</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by department">
          {[{ slug: "all", label: "All", number: "" }, ...depts].map((d) => (
            <button key={d.slug} onClick={() => setDept(d.slug)} aria-pressed={dept === d.slug}
              className={`mono rounded-full border px-3 py-1.5 text-[0.65rem] transition-colors ${dept === d.slug ? "border-vermilion bg-vermilion text-ink" : "border-current/25 hover:border-current"}`}>
              {d.number && `${d.number} `}{d.label}
            </button>
          ))}
        </div>
      </div>
      <ul className="grid gap-x-10 md:grid-cols-2">
        {results.map((i) => (
          <li key={i.href} className="border-b border-current/12">
            <Link href={i.href} className="group flex items-baseline gap-4 py-4">
              <span className="mono w-7 shrink-0" style={{ color: i.accent }}>{i.deptNumber}</span>
              <span className="flex-1">
                <span className="text-lg font-semibold transition-colors group-hover:text-vermilion">{i.name}</span>
                <span className="mt-1 block text-sm opacity-60">{i.summary}</span>
              </span>
              <span className="opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100">→</span>
            </Link>
          </li>
        ))}
      </ul>
      {results.length === 0 && <p className="py-16 text-center text-lg opacity-60">No services match “{q}”. <Link href="/contact" className="underline">Tell us what you need</Link> — we may still be able to help.</p>}
    </div>
  );
}
