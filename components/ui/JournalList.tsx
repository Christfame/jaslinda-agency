"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type A = { slug: string; title: string; excerpt: string; category: string; date: string; readingMinutes: number; author: string; text: string; accent: string; bg: string };

export default function JournalList({ articles }: { articles: A[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = useMemo(() => ["All", ...Array.from(new Set(articles.map((a) => a.category)))], [articles]);
  const list = articles.filter((a) => (cat === "All" || a.category === cat) && (q.trim() === "" || q.toLowerCase().split(/\s+/).every((t) => (a.title + " " + a.excerpt + " " + a.text).toLowerCase().includes(t))));
  return (
    <div>
      <div className="mb-10 grid gap-4 border-y border-ink/15 py-5 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Categories">
          {cats.map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-3.5 py-1.5 text-sm ${cat === c ? "border-ink bg-ink text-paper" : "border-ink/25 hover:border-ink"}`}>{c}</button>)}
        </div>
        <label className="flex items-center gap-3 border-b border-ink/30 focus-within:border-vermilion md:w-72">
          <span className="sr-only">Search articles</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the journal" className="w-full bg-transparent py-2 outline-none placeholder:opacity-50" />
        </label>
      </div>
      <ul aria-live="polite">
        {list.map((a) => (
          <li key={a.slug} className="border-b border-ink/15">
            <Link href={`/journal/${a.slug}`} className="group grid grid-cols-12 items-baseline gap-4 py-8" data-cursor="Read">
              <span className="mono col-span-12 opacity-60 md:col-span-2">{new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
              <span className="col-span-12 md:col-span-7">
                <span className="serif block text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.02] transition-colors group-hover:text-vermilion">{a.title}</span>
                <span className="mt-2 block max-w-2xl opacity-65">{a.excerpt}</span>
              </span>
              <span className="mono col-span-6 md:col-span-2">{a.category}</span>
              <span className="mono col-span-6 text-right opacity-60 md:col-span-1">{a.readingMinutes} min</span>
            </Link>
          </li>
        ))}
      </ul>
      {!list.length && <p className="py-16 text-center opacity-60">No articles match your search.</p>}
    </div>
  );
}
