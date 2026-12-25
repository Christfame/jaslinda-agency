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

export default function JournalPage() {
  const articles = getArticles();
  const featured = articles.filter((a) => a.featured).slice(0, 2);
  return (
    <>
      <JsonLd data={[
        webPageSchema({ path: "/journal", name: "Jaslinda Agency journal", description: "Notes on websites, AI, marketing, e-commerce, publishing and hospitality.", type: "CollectionPage" }),
        itemListSchema("Jaslinda Agency journal articles", articles.map((a) => ({ name: a.title, path: `/journal/${a.slug}`, description: a.excerpt }))),
      ]} />
      <section className="env-paper pb-[6vh] pt-[calc(var(--header-h)+12vh)]" style={{ ["--accent" as string]: "#F2471B" }}>
        <div className="wrap">
          <Breadcrumbs crumbs={[{ name: "Journal", path: "/journal" }]} className="mb-8" />
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink pb-6">
            <h1 data-split="load" className="serif fs-mega leading-[0.85]">Journal</h1>
            <p className="mono max-w-xs text-right opacity-70">Notes on craft, technology & running a digital business · Issue {String(articles.length).padStart(2, "0")}</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featured.map((a, i) => (
              <Link key={a.slug} href={`/journal/${a.slug}`} className="group block" data-cursor="Read">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]" style={{ background: a.cover.bg }}>
                  <Motif motif={a.cover.motif} accent={a.cover.accent} fg={a.cover.fg} className="absolute inset-[10%] transition-transform duration-[1.2s] group-hover:scale-110" />
                  <span className="mono absolute left-4 top-4 rounded-full px-3 py-1.5 text-[0.6rem]" style={{ background: a.cover.accent, color: a.cover.bg }}>{i === 0 ? "Featured" : "Editor's pick"}</span>
                </div>
                <p className="mono mt-5 opacity-60">{a.category} · {a.readingMinutes} min read</p>
                <h2 className="serif mt-2 text-[clamp(2rem,3.4vw,3.2rem)] leading-[1] transition-colors group-hover:text-vermilion">{a.title}</h2>
                <p className="mt-3 max-w-xl opacity-70">{a.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="env-paper pb-[14vh] pt-[6vh]">
        <div className="wrap">
          <h2 className="mono mb-6 opacity-70">All articles</h2>
          <JournalList articles={articles.map((a) => ({ slug: a.slug, title: a.title, excerpt: a.excerpt, category: a.category, date: a.date, readingMinutes: a.readingMinutes, author: a.author, text: a.html.replace(/<[^>]+>/g, " "), accent: a.cover.accent, bg: a.cover.bg }))} />
        </div>
      </section>
    </>
  );
}
