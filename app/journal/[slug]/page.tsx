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

/* Legacy cover accents remapped onto the current palette. The cover
   artwork keeps its own ground; text and dots use the system. */
const accentOf = (a: string) =>
  a.toUpperCase() === "#F2471B" ? "#2451E6" : a.toUpperCase() === "#C6F432" ? "#C8E64A" : a;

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

      {/* Header — mist; cover motif is a faint backdrop, headline sits on
          solid mist and is visible without any reveal animation */}
      <header className="blueprint-light relative overflow-hidden pb-[8vh] pt-[calc(var(--header-h)+10vh)]">
        <Motif motif={a.cover.motif} accent={accentOf(a.cover.accent)} fg="#0A1C38" className="pointer-events-none absolute -right-[8%] top-0 h-full w-auto opacity-[0.10]" />
        <div className="wrap relative">
          <Breadcrumbs crumbs={[{ name: "Journal", path: "/journal" }, { name: a.title, path: `/journal/${a.slug}` }]} className="mb-8" />
          <Link href="/journal" className="mono ulink text-navy/70">← Journal</Link>
          <p className="eyebrow mt-10">
            <span aria-hidden className="dot" style={{ background: accentOf(a.cover.accent) }} />
            {a.category}
          </p>
          <h1 className="display-serif mt-5 max-w-5xl text-[clamp(2.6rem,6.4vw,6.2rem)] leading-[1.0]">{a.title}</h1>
          <p className="lede mt-7 max-w-2xl text-navy/80">{a.excerpt}</p>
          <div className="mt-10 flex flex-wrap gap-2.5">
            <span className="mono rounded-full border border-navy/15 bg-white px-3.5 py-2 text-slate">By {a.author}</span>
            <time dateTime={a.date} className="mono rounded-full border border-navy/15 bg-white px-3.5 py-2 text-slate">
              {new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </time>
            <span className="mono inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-2 text-navy ring-1 ring-navy/15">
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-navy" />
              {a.readingMinutes} min read
            </span>
          </div>
        </div>
      </header>

      {/* Body — white band, mist author card, blue prose accents */}
      <div className="bg-white py-[10vh] text-navy">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <aside className="col-span-12 md:col-span-3">
            <div className="rounded-[24px] bg-mist p-6 md:sticky md:top-28">
              <p className="mono flex items-center gap-2 text-blue">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime ring-1 ring-navy/20" />
                Written by
              </p>
              <p className="display-serif mt-3 text-2xl leading-tight">{a.author}</p>
              <p className="mt-6 text-sm leading-relaxed text-slate">Have a question about this topic?</p>
              <Link href="/contact" className="ulink mt-1.5 inline-block text-sm font-semibold text-blue">Ask the team →</Link>
            </div>
          </aside>
          <div className="prose-j col-span-12 max-w-[68ch] text-navy/90 md:col-span-8" dangerouslySetInnerHTML={{ __html: a.html }} />
        </div>
      </div>

      {/* Related — navy band, navy-2 cards */}
      <section className="blueprint relative overflow-hidden py-[12vh]">
        <div className="wrap relative">
          <p className="eyebrow">
            <span aria-hidden className="dot" />
            Keep reading
          </p>
          <h2 className="display-serif mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
            Related <span className="accent-word">articles</span>
          </h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/journal/${r.slug}`}
                  className="group block h-full rounded-[24px] border border-mist/10 bg-navy-2 p-2 transition-[transform,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:border-lime/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  data-cursor="Read"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[18px]" style={{ background: r.cover.bg }}>
                    <Motif motif={r.cover.motif} accent={accentOf(r.cover.accent)} fg={r.cover.fg} className="absolute inset-[12%] transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none" />
                  </div>
                  <div className="px-4 pb-4 pt-5">
                    <p className="mono flex items-center gap-2 text-mist/65">
                      <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accentOf(r.cover.accent) }} />
                      {r.category} · {r.readingMinutes} min
                    </p>
                    <p className="display-serif mt-3 text-[1.7rem] leading-[1.08] transition-colors group-hover:text-lime">{r.title}</p>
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
