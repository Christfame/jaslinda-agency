import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Motif from "@/components/art/Motif";
import FinalCTA from "@/components/ui/FinalCTA";
import { getArticle, getArticles } from "@/lib/content";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { ORG_ID, SITE_NAME, absoluteAsset, absoluteUrl, pageMetadata, webPageSchema } from "@/lib/seo";

export function generateStaticParams() { return getArticles().map((a) => ({ slug: a.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a
    ? pageMetadata({
        title: a.title,
        description: a.excerpt,
        path: `/journal/${a.slug}`,
        type: "article",
        publishedTime: a.date,
        authors: [a.author],
        imageAlt: `${a.title} — ${SITE_NAME} journal`,
      })
    : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const others = getArticles().filter((x) => x.slug !== a.slug);
  const related = [...others.filter((x) => x.category === a.category), ...others.filter((x) => x.category !== a.category)].slice(0, 3);
  return (
    <article>
      <JsonLd data={[
        webPageSchema({ path: `/journal/${a.slug}`, name: a.title, description: a.excerpt }),
        {
          "@type": "Article",
          "@id": `${absoluteUrl(`/journal/${a.slug}`)}#article`,
          headline: a.title,
          description: a.excerpt,
          url: absoluteUrl(`/journal/${a.slug}`),
          mainEntityOfPage: absoluteUrl(`/journal/${a.slug}`),
          datePublished: a.date,
          articleSection: a.category,
          inLanguage: "en",
          image: absoluteAsset("/uploads/video/welcome.jpg"),
          author: { "@type": "Organization", name: a.author, url: absoluteUrl("/about") },
          publisher: { "@id": ORG_ID },
        },
      ]} />
      <header className="relative overflow-hidden pb-[8vh] pt-[calc(var(--header-h)+10vh)]" style={{ background: a.cover.bg, color: a.cover.fg }}>
        <Motif motif={a.cover.motif} accent={a.cover.accent} fg={a.cover.fg} className="pointer-events-none absolute -right-[10%] top-0 h-full w-auto opacity-40" />
        <div className="wrap relative">
          <Breadcrumbs crumbs={[{ name: "Journal", path: "/journal" }, { name: a.title, path: `/journal/${a.slug}` }]} className="mb-6" />
          <Link href="/journal" className="mono ulink opacity-70">← Journal</Link>
          <p className="mono mt-10" style={{ color: a.cover.accent }}>{a.category}</p>
          <h1 data-split="load" className="serif mt-4 max-w-5xl text-[clamp(2.6rem,6.4vw,6.6rem)] leading-[0.95]">{a.title}</h1>
          <p className="lede mt-6 max-w-2xl opacity-80">{a.excerpt}</p>
          <div className="mono mt-10 flex flex-wrap gap-x-8 gap-y-2 opacity-70">
            <span>By {a.author}</span>
            <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time>
            <span>{a.readingMinutes} min read</span>
          </div>
        </div>
      </header>
      <div className="env-paper py-[10vh]" style={{ ["--accent" as string]: a.cover.accent === "#F4C06A" || a.cover.accent === "#7CF2C4" ? "#F2471B" : a.cover.accent }}>
        <div className="wrap grid grid-cols-12 gap-6">
          <aside className="col-span-12 md:col-span-3">
            <div className="md:sticky md:top-28">
              <p className="mono opacity-60">Written by</p>
              <p className="mt-1 font-semibold">{a.author}</p>
              <p className="mt-6 text-sm opacity-60">Have a question about this topic?</p>
              <Link href="/contact" className="ulink mt-1 inline-block text-sm text-vermilion">Ask the team →</Link>
            </div>
          </aside>
          <div className="prose-j col-span-12 max-w-[68ch] md:col-span-8" dangerouslySetInnerHTML={{ __html: a.html }} />
        </div>
      </div>
      <section className="env-ink py-[12vh]">
        <div className="wrap">
          <h2 className="mono mb-8 text-vermilion">Related articles</h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/journal/${r.slug}`} className="group block" data-cursor="Read">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl" style={{ background: r.cover.bg }}><Motif motif={r.cover.motif} accent={r.cover.accent} fg={r.cover.fg} className="absolute inset-[12%] transition-transform duration-700 group-hover:scale-110" /></div>
                  <p className="mono mt-4 opacity-60">{r.category} · {r.readingMinutes} min</p>
                  <p className="serif mt-2 text-3xl leading-[1.02] group-hover:text-vermilion">{r.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA />
    </article>
  );
}
