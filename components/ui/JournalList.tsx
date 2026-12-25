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
    <div className="text-black">
      <div className="mb-10 grid gap-4 border-y border-black/10 py-5 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Categories">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`mono inline-flex min-h-10 items-center gap-2 border px-3.5 py-2 transition-colors ${cat === c ? "border-black bg-black text-white" : "border-black/20 bg-white text-black hover:border-black hover:bg-neutral-100"}`}>
              <span aria-hidden className={`h-1.5 w-1.5 shrink-0 ${cat === c ? "bg-white" : "bg-black"}`} />
              {c}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 border border-black/20 bg-neutral-100 px-4 transition-colors focus-within:border-black focus-within:ring-2 focus-within:ring-black/15 md:w-80">
          <span className="sr-only">Search articles</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className="shrink-0 text-black"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the journal" className="w-full bg-transparent py-2.5 text-black outline-none placeholder:text-neutral-600" />
        </label>
      </div>
      <ul aria-live="polite">
        {list.map((a) => (
          <li key={a.slug} className="border-b border-black/10">
            <Link href={`/journal/${a.slug}`} className="group -mx-3 grid grid-cols-12 items-baseline gap-4 px-3 py-8 transition-colors hover:bg-neutral-100" data-cursor="Read">
              <span className="mono col-span-12 text-neutral-600 md:col-span-2">
                {new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
              </span>
              <span className="col-span-12 md:col-span-7">
                <span className="display block text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.04] text-black transition-colors group-hover:text-black group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{a.title}</span>
                <span className="mt-2 block max-w-2xl leading-relaxed text-neutral-600">{a.excerpt}</span>
              </span>
              <span className="col-span-6 md:col-span-2">
                <span className="mono inline-flex items-center gap-1.5 border border-black/15 bg-white px-2.5 py-1 text-[0.6rem] text-neutral-600">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-black" />
                  {a.category}
                </span>
              </span>
              <span className="mono col-span-6 text-right text-neutral-600 md:col-span-1">{a.readingMinutes} min</span>
            </Link>
          </li>
        ))}
      </ul>
      {!list.length && <p className="py-16 text-center text-neutral-600">No articles match your search.</p>}
    </div>
  );
}
