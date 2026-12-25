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

      {/* Header — paper; headline sits on solid paper and is visible without any reveal animation */}
      <header className="env-paper relative overflow-hidden pb-[8vh] pt-[calc(var(--header-h)+10vh)]">
        <div className="wrap relative">
          <Breadcrumbs crumbs={[{ name: "Journal", path: "/journal" }, { name: a.title, path: `/journal/${a.slug}` }]} className="mb-8" />
          <Link href="/journal" className="mono ulink text-ink/70">← Journal</Link>
          <p className="eyebrow mt-10">
            <span aria-hidden className="h-2 w-2 shrink-0" style={{ background: a.cover.accent }} />
            {a.category}
          </p>
          <h1 className="display mt-5 max-w-5xl text-[clamp(2.6rem,6.4vw,6.2rem)] leading-[1.0]">{a.title}</h1>
          <p className="lede mt-7 max-w-2xl text-ink/80">{a.excerpt}</p>
          <div className="mt-10 flex flex-wrap gap-2.5">
            <span className="mono border border-ink/15 bg-paper-2 px-3.5 py-2 text-stone">By {a.author}</span>
            <time dateTime={a.date} className="mono border border-ink/15 bg-paper-2 px-3.5 py-2 text-stone">
              {new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </time>
            <span className="mono inline-flex items-center gap-1.5 bg-chartreuse px-3.5 py-2 text-ink ring-1 ring-ink/15">
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-ink" />
              {a.readingMinutes} min read
            </span>
          </div>
        </div>
      </header>

      {/* Body — paper-2 band, paper author card, vermilion prose accents */}
      <div className="bg-paper-2 py-[10vh] text-ink">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <aside className="col-span-12 md:col-span-3">
            <div className="bg-paper p-6 md:sticky md:top-28">
              <p className="mono flex items-center gap-2 text-vermilion">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-chartreuse ring-1 ring-ink/20" />
                Written by
              </p>
              <p className="display mt-3 text-2xl leading-tight">{a.author}</p>
              <p className="mt-6 text-sm leading-relaxed text-stone">Have a question about this topic?</p>
              <Link href="/contact" className="ulink mt-1.5 inline-block text-sm font-semibold text-vermilion">Ask the team →</Link>
            </div>
          </aside>
          <div className="prose-j col-span-12 max-w-[68ch] text-ink/90 md:col-span-8" dangerouslySetInnerHTML={{ __html: a.html }} />
        </div>
      </div>

      {/* Related — ink band, ink-2 cards */}
      <section className="env-ink relative overflow-hidden py-[12vh]">
        <div className="wrap relative">
          <p className="eyebrow">
            Keep reading
          </p>
          <h2 className="display mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
            Related <span className="accent-word">articles</span>
          </h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/journal/${r.slug}`}
                  className="group block h-full border border-paper/10 bg-ink-2 p-2 transition-[transform,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:border-chartreuse/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  data-cursor="Read"
                >
                  <div className="relative aspect-[4/3] overflow-hidden" style={{ background: r.cover.bg }}>
                    <Motif motif={r.cover.motif} accent={r.cover.accent} fg={r.cover.fg} className="absolute inset-[12%] transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none" />
                  </div>
                  <div className="px-4 pb-4 pt-5">
                    <p className="mono flex items-center gap-2 text-paper/65">
                      <span aria-hidden className="h-1.5 w-1.5 shrink-0" style={{ background: r.cover.accent }} />
                      {r.category} · {r.readingMinutes} min
                    </p>
                    <p className="display mt-3 text-[1.7rem] leading-[1.08] transition-colors group-hover:text-chartreuse">{r.title}</p>
                  </div>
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
