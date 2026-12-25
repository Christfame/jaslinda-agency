import type { Metadata } from "next";
import Link from "next/link";
import Motif from "@/components/art/Motif";
import JournalList from "@/components/ui/JournalList";
import { getArticles } from "@/lib/content";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { itemListSchema, pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Journal — Websites, AI, Marketing & Publishing Notes",
  description: "Practical notes from Jaslinda Agency on website redesigns, AI automation, AI UGC, book formatting, Airbnb listings, marketing, e-commerce and hospitality.",
  path: "/journal",
});

/* Legacy cover accents remapped onto the current palette. The cover
   artwork itself keeps its own ground; badges and dots use the system. */
const accentOf = (a: string) =>
  a.toUpperCase() === "#F2471B" ? "#2451E6" : a.toUpperCase() === "#C6F432" ? "#C8E64A" : a;

export default function JournalPage() {
  const articles = getArticles();
  const featured = articles.filter((a) => a.featured).slice(0, 2);
  return (
    <>
      <JsonLd data={[
        webPageSchema({ path: "/journal", name: "Jaslinda Agency journal", description: "Notes on websites, AI, marketing, e-commerce, publishing and hospitality.", type: "CollectionPage" }),
        itemListSchema("Jaslinda Agency journal articles", articles.map((a) => ({ name: a.title, path: `/journal/${a.slug}`, description: a.excerpt }))),
      ]} />
      <section className="blueprint-light relative overflow-hidden pb-[8vh] pt-[calc(var(--header-h)+10vh)]">
        <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-lime/25 blur-3xl" />
        <div className="wrap relative">
          <Breadcrumbs crumbs={[{ name: "Journal", path: "/journal" }]} className="mb-8" />
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-navy/15 pb-8">
            <div>
              <p className="eyebrow">
                <span aria-hidden className="dot" />
                <span className="num">01</span> Notes from the studio
              </p>
              <h1 className="display-serif mt-5 text-[clamp(3.4rem,9vw,8rem)] leading-[0.98]">
                Journal<span aria-hidden className="text-blue">.</span>
              </h1>
            </div>
            <p className="mono max-w-xs text-right leading-relaxed text-slate">
              Notes on craft, technology &amp; running a digital business · Issue {String(articles.length).padStart(2, "0")}
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {featured.map((a, i) => (
              <Link
                key={a.slug}
                href={`/journal/${a.slug}`}
                className="card group block p-2 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-24px_rgba(10,28,56,.32)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                data-cursor="Read"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]" style={{ background: a.cover.bg }}>
                  <Motif motif={a.cover.motif} accent={accentOf(a.cover.accent)} fg={a.cover.fg} className="absolute inset-[10%] transition-transform duration-[1.2s] group-hover:scale-110 motion-reduce:transition-none" />
                  <span className="mono absolute left-4 top-4 rounded-full bg-lime px-3 py-1.5 text-[0.6rem] text-navy ring-1 ring-navy/15">
                    {i === 0 ? "Featured" : "Editor's pick"}
                  </span>
                </div>
                <div className="px-4 pb-4 pt-5">
                  <p className="mono flex items-center gap-2 text-slate">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full ring-1 ring-navy/15" style={{ background: accentOf(a.cover.accent) }} />
                    {a.category} · {a.readingMinutes} min read
                  </p>
                  <h2 className="display-serif mt-3 text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.04] text-navy transition-colors group-hover:text-blue">{a.title}</h2>
                  <p className="mt-3 max-w-xl leading-relaxed text-slate">{a.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white pb-[14vh] pt-[8vh] text-navy">
        <div className="wrap">
          <p className="eyebrow">
            <span aria-hidden className="dot" />
            <span className="num">02</span> Archive
          </p>
          <h2 className="display-serif mb-4 mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
            All <span className="accent-word">articles</span>
          </h2>
          <JournalList articles={articles.map((a) => ({ slug: a.slug, title: a.title, excerpt: a.excerpt, category: a.category, date: a.date, readingMinutes: a.readingMinutes, author: a.author, text: a.html.replace(/<[^>]+>/g, " "), accent: a.cover.accent, bg: a.cover.bg }))} />
        </div>
      </section>
    </>
  );
}
