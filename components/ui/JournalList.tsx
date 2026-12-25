"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type A = { slug: string; title: string; excerpt: string; category: string; date: string; readingMinutes: number; author: string; text: string; accent: string; bg: string };

/* Legacy cover accents remapped onto the current palette (dot use only). */
const accentOf = (a: string) =>
  a.toUpperCase() === "#F2471B" ? "#2451E6" : a.toUpperCase() === "#C6F432" ? "#C8E64A" : a;

export default function JournalList({ articles }: { articles: A[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = useMemo(() => ["All", ...Array.from(new Set(articles.map((a) => a.category)))], [articles]);
  const list = articles.filter((a) => (cat === "All" || a.category === cat) && (q.trim() === "" || q.toLowerCase().split(/\s+/).every((t) => (a.title + " " + a.excerpt + " " + a.text).toLowerCase().includes(t))));
  return (
    <div className="text-navy">
      <div className="mb-10 grid gap-4 border-y border-navy/10 py-5 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Categories">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`chip ${cat === c ? "chip-selected" : "bg-white text-navy"}`}>
              <span aria-hidden className="chip-dot" />
              {c}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 rounded-full border border-navy/20 bg-mist px-4 transition-colors focus-within:border-blue md:w-80">
          <span className="sr-only">Search articles</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className="shrink-0 text-blue"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the journal" className="w-full bg-transparent py-2.5 text-navy outline-none placeholder:text-slate" />
        </label>
      </div>
      <ul aria-live="polite">
        {list.map((a) => (
          <li key={a.slug} className="border-b border-navy/10">
            <Link href={`/journal/${a.slug}`} className="group -mx-3 grid grid-cols-12 items-baseline gap-4 rounded-2xl px-3 py-8 transition-colors hover:bg-mist" data-cursor="Read">
              <span className="mono col-span-12 text-slate md:col-span-2">
                {new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
              </span>
              <span className="col-span-12 md:col-span-7">
                <span className="display-serif block text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.04] text-navy transition-colors group-hover:text-blue">{a.title}</span>
                <span className="mt-2 block max-w-2xl leading-relaxed text-slate">{a.excerpt}</span>
              </span>
              <span className="col-span-6 md:col-span-2">
                <span className="mono inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-white px-2.5 py-1 text-[0.6rem] text-slate">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full ring-1 ring-navy/15" style={{ background: accentOf(a.accent) }} />
                  {a.category}
                </span>
              </span>
              <span className="mono col-span-6 text-right text-slate md:col-span-1">{a.readingMinutes} min</span>
            </Link>
          </li>
        ))}
      </ul>
      {!list.length && <p className="py-16 text-center text-slate">No articles match your search.</p>}
    </div>
  );
}
