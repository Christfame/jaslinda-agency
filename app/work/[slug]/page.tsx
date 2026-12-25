import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectMedia from "@/components/ui/ProjectMedia";
import TypeBadge from "@/components/ui/TypeBadge";
import FinalCTA from "@/components/ui/FinalCTA";
import { getCategories, getDepartments, getProject, getProjects } from "@/lib/content";
import { displayHost, liveLinkLabel, liveLinkNote, typeLabelMap } from "@/lib/labels";
import { asset } from "@/lib/base";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { ORG_ID, absoluteAsset, absoluteUrl, pageMetadata, webPageSchema } from "@/lib/seo";

export function generateStaticParams() { return getProjects().map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p
    ? pageMetadata({
        title: `${p.title} — ${p.subtitle}${p.type === "client" ? " (Client Project)" : ` (${typeLabelMap[p.type]}, Not Client Work)`}`,
        description: p.summary,
        path: `/work/${p.slug}`,
        image: p.images[0],
        imageAlt: `${p.title} — ${p.subtitle}`,
      })
    : {};
}


export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const all = getProjects();
  const next = all[(all.findIndex((x) => x.slug === p.slug) + 1) % all.length];
  const depts = getDepartments();
  const categories = getCategories();
  const svc = p.services.map((slug) => {
    for (const d of depts.filter((x) => p.departments.includes(x.slug))) { const s = d.services.find((x) => x.slug === slug); if (s) return { href: `/services/${d.slug}/${s.slug}`, name: s.name }; }
    return null;
  }).filter(Boolean) as { href: string; name: string }[];
  const a = p.art;

  return (
    <article>
      <JsonLd data={[
        webPageSchema({ path: `/work/${p.slug}`, name: `${p.title} case study`, description: p.summary }),
        {
          "@type": "CreativeWork",
          "@id": `${absoluteUrl(`/work/${p.slug}`)}#work`,
          name: p.title,
          headline: p.subtitle,
          description: p.summary,
          url: absoluteUrl(`/work/${p.slug}`),
          creator: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
          ...(p.images[0] ? { image: absoluteAsset(p.images[0]) } : {}),
          keywords: [...p.tools, ...svc.map((s) => s.name)].join(", "),
          about: p.departments.map((slug) => depts.find((x) => x.slug === slug)?.name).filter(Boolean),
          additionalProperty: { "@type": "PropertyValue", name: "Portfolio type", value: p.type === "client" ? "Real client project" : `${typeLabelMap[p.type]} — not client work` },
          ...(p.url ? { sameAs: [p.url] } : {}),
        },
      ]} />

      {/* Header — paper; the project's own colours survive only as a dot */}
      <header className="env-paper relative overflow-hidden pb-[7vh] pt-[calc(var(--header-h)+10vh)]">
        <div className="wrap relative">
          <Breadcrumbs crumbs={[{ name: "Work", path: "/work" }, { name: p.title, path: `/work/${p.slug}` }]} className="mb-8" />
          <div className="mb-9 flex flex-wrap items-center gap-3">
            <Link href="/work" className="mono ulink text-ink/70">← All work</Link>
            <TypeBadge type={p.type} />
            {p.categories.map((c) => (
              <span key={c} className="mono inline-flex items-center gap-1.5 border border-ink/15 bg-paper-2 px-2.5 py-1 text-[0.6rem] text-stone">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 ring-1 ring-ink/15" style={{ background: a.accent }} />
                {categories.find((x) => x.slug === c)?.label}
              </span>
            ))}
          </div>
          <h1 className="display text-[clamp(3rem,8vw,7.5rem)] leading-[0.98]">{p.title}</h1>
          <p className="mt-5 max-w-3xl text-[clamp(1.4rem,2.6vw,2.2rem)] font-medium leading-snug tracking-tight text-ink/80">{p.subtitle}</p>
          {p.url && (
            <div className="mt-9">
              <a href={p.url} target="_blank" rel="noreferrer" className="btn btn-solid inline-flex">
                {liveLinkLabel(p.url)} <span className="arrow">↗</span>
              </a>
              <p className="mono mt-4 text-stone">{displayHost(p.url)}</p>
              {liveLinkNote(p.url) && <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone">{liveLinkNote(p.url)}</p>}
            </div>
          )}
        </div>
      </header>

      {/* Hero media — white frame on paper, no text over the imagery */}
      <div className="bg-paper">
        <div className="wrap pb-[8vh]">
          <figure className="card m-0 p-2">
            <div className="relative aspect-[16/10] overflow-hidden bg-ink md:aspect-[16/9]">
              <ProjectMedia p={p} alt={`${p.title} — ${p.subtitle}`} top />
            </div>
            <figcaption className="mono flex flex-wrap items-center gap-2 px-3 py-3 text-stone">
              <span aria-hidden className="h-2 w-2 shrink-0 ring-1 ring-ink/15" style={{ background: a.accent }} />
              {p.title} · {typeLabelMap[p.type]}{p.type === "client" ? "" : " · not client work"}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Meta + summary + objective — paper-2 band */}
      <section className="bg-paper-2 py-[10vh] text-ink">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-12">
          <dl className="col-span-12 grid grid-cols-2 gap-5 text-sm md:col-span-4 md:grid-cols-1">
            <div className="bg-paper p-5">
              <dt className="mono mb-2 text-vermilion">Type</dt>
              <dd className="leading-relaxed">{p.type === "client" ? "Client project" : p.type === "concept" ? "Concept project — not client work" : p.type === "demonstration" ? "Demonstration — not client work" : "Sample work — not client work"}</dd>
            </div>
            <div className="bg-paper p-5">
              <dt className="mono mb-2 text-vermilion">Departments</dt>
              <dd className="flex flex-col gap-1">
                {p.departments.map((d) => {
                  const x = depts.find((y) => y.slug === d);
                  return x && (
                    <Link key={d} href={`/services/${d}`} className="ulink w-fit">
                      <span className="mono mr-2 text-vermilion">{x.number}</span>
                      {x.name}
                    </Link>
                  );
                })}
              </dd>
            </div>
            <div className="bg-paper p-5">
              <dt className="mono mb-2 text-vermilion">Services</dt>
              <dd className="flex flex-col gap-1">{svc.map((s) => <Link key={s.href} href={s.href} className="ulink w-fit">{s.name}</Link>)}</dd>
            </div>
            <div className="bg-paper p-5">
              <dt className="mono mb-2 text-vermilion">Tools &amp; platforms</dt>
              <dd className="leading-relaxed">{p.tools.join(", ")}</dd>
            </div>
            {p.url && (
              <div className="bg-paper p-5">
                <dt className="mono mb-2 text-vermilion">{liveLinkNote(p.url) ? "Staging site" : "Live site"}</dt>
                <dd><a href={p.url} target="_blank" rel="noreferrer" className="ulink font-semibold text-vermilion">{displayHost(p.url)} ↗</a></dd>
                {liveLinkNote(p.url) && <dd className="mt-2 leading-relaxed text-stone">{liveLinkNote(p.url)}</dd>}
              </div>
            )}
          </dl>
          <div className="col-span-12 md:col-span-8">
            <p className="eyebrow">
              Case study
            </p>
            <p className="display mt-6 text-[clamp(1.7rem,3vw,2.9rem)] leading-[1.14]">{p.summary}</p>
            <h2 className="display mt-14 text-[clamp(1.9rem,3.2vw,2.9rem)] leading-[1.05]">
              The objective — <span className="accent-word">what it needed to do</span>
            </h2>
            <p className="lede mt-5 text-ink/80">{p.objective}</p>
          </div>
        </div>
      </section>

      {/* Key decisions — ink band */}
      <section className="env-ink relative overflow-hidden py-[10vh]">
        <div className="wrap relative">
          <p className="eyebrow">
            What was built
          </p>
          <h2 className="display mb-12 mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
            Key <span className="accent-word">decisions</span>
          </h2>
          <ol className="grid gap-5 md:grid-cols-2" data-stagger>
            {p.decisions.map((d, i) => (
              <li key={d} className="border border-paper/10 bg-ink-2 p-8">
                <span className="display flex items-baseline gap-2.5 text-5xl leading-none">
                  0{i + 1}
                  <span aria-hidden className="h-2 w-2 shrink-0" style={{ background: i % 2 ? "#C6F432" : a.accent }} />
                </span>
                <p className="mt-5 text-lg leading-relaxed text-paper/90">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery — paper band, framed media, deferred video */}
      {(p.images.length > 1 || p.video) && (
        <section className="bg-paper py-[10vh] text-ink">
          <div className="wrap">
            <p className="eyebrow mb-10">
              Gallery
            </p>
            <div className="grid gap-6 md:grid-cols-12">
              {p.video && (
                <div className="bg-ink p-2 shadow-[0_30px_60px_-36px_rgba(23,18,14,.6)] md:col-span-12">
                  <video className="block w-full bg-ink" src={asset(p.video)} controls playsInline preload="none" poster={p.images[0] ? asset(p.images[0]) : undefined} />
                </div>
              )}
              {p.images.slice(1).map((src, i) => {
                const host = p.url ? p.url.replace(/^https?:\/\//, "").replace(/\/$/, "") : p.title;
                if (/-mobile\.(jpe?g|png|webp)$/.test(src)) return (
                  <figure key={src} className="m-0 flex flex-col items-center md:col-span-4">
                    <div className="w-full max-w-[300px] bg-ink p-[10px] shadow-[0_30px_60px_-30px_rgba(23,18,14,.65)]">
                      <div className="overflow-hidden bg-paper-2"><img src={asset(src)} alt={`${p.title} website on a phone`} loading="lazy" decoding="async" width={780} height={1688} className="block h-auto w-full" /></div>
                    </div>
                    <figcaption className="mono mt-4 text-stone">Mobile view</figcaption>
                  </figure>
                );
                if (/-full\.(jpe?g|png|webp)$/.test(src)) return (
                  <figure key={src} className="m-0 md:col-span-8">
                    <div className="card overflow-hidden p-2">
                      <div className="overflow-hidden border border-ink/10">
                        <div className="flex items-center gap-3 bg-paper px-4 py-2.5">
                          <span className="flex gap-1.5" aria-hidden>
                            <i className="h-2.5 w-2.5 bg-vermilion" />
                            <i className="h-2.5 w-2.5 bg-chartreuse ring-1 ring-ink/20" />
                            <i className="h-2.5 w-2.5 bg-ink" />
                          </span>
                          <span className="mono flex-1 truncate bg-paper-2 px-3 py-1 text-[11px] text-stone">{host}</span>
                        </div>
                        <div className="max-h-[78vh] overflow-y-auto overscroll-contain bg-paper-2" data-lenis-prevent tabIndex={0} aria-label="Full page screenshot, scrollable">
                          <img src={asset(src)} alt={`${p.title} — full-page website screenshot`} loading="lazy" decoding="async" className="block w-full" />
                        </div>
                      </div>
                    </div>
                    <figcaption className="mono mt-4 text-stone">Full page — scroll inside the window</figcaption>
                  </figure>
                );
                return (
                  <figure key={src} className={`card m-0 p-2 ${i === 0 ? "md:col-span-4" : "md:col-span-8"}`}>
                    <img src={asset(src)} alt={`${p.title} — ${p.subtitle}, view ${i + 2}`} loading="lazy" decoding="async" className="block w-full" />
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Deliverables + results / honest label — paper-2 band */}
      <section className="bg-paper-2 py-[10vh] text-ink">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow">
              Scope
            </p>
            <h2 className="display mb-8 mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
              Deliverables <span className="accent-word">&amp; features</span>
            </h2>
            <ul data-stagger>
              {p.deliverables.map((d) => (
                <li key={d} className="flex gap-3 border-t border-ink/10 py-4 text-lg leading-relaxed">
                  <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-vermilion" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            {p.type === "client" && p.results.length > 0 ? (
              <>
                <p className="eyebrow">
                  Outcome
                </p>
                <h2 className="display mb-8 mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
                  <span className="accent-word">Results</span>
                </h2>
                <ul>
                  {p.results.map((r) => (
                    <li key={r} className="flex gap-3 border-t border-ink/10 py-4 text-lg leading-relaxed">
                      <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-vermilion" />
                      {r}
                    </li>
                  ))}
                </ul>
              </>
            ) : p.type !== "client" ? (
              <div className="bg-paper p-8">
                <p className="mono mb-4 flex items-center gap-2 text-vermilion">
                  <span aria-hidden className="h-2 w-2 shrink-0 bg-chartreuse ring-1 ring-ink/20" />
                  About this {p.type === "concept" ? "concept" : p.type === "demonstration" ? "demonstration" : "sample"}
                </p>
                <p className="leading-relaxed text-ink/85">This piece was created by Jaslinda Agency to show our approach and craft. The brand and scenario are fictional. It is not client work and implies no client relationship, testimonial or business result.</p>
              </div>
            ) : (
              <div className="bg-paper p-8">
                <p className="mono mb-4 flex items-center gap-2 text-vermilion">
                  <span aria-hidden className="h-2 w-2 shrink-0 bg-chartreuse ring-1 ring-ink/20" />
                  See it for yourself
                </p>
                <p className="leading-relaxed text-ink/85">This case study describes what was built and why. We don&apos;t publish performance figures or testimonials we can&apos;t verify — the live work is the evidence.</p>
                {p.url && (
                  <>
                    <a href={p.url} target="_blank" rel="noreferrer" className="btn btn-solid mt-6 inline-flex">
                      {liveLinkLabel(p.url)} <span className="arrow">↗</span>
                    </a>
                    {liveLinkNote(p.url) && <p className="mt-3 text-sm leading-relaxed text-stone">{liveLinkNote(p.url)}</p>}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Next project — ink band */}
      <Link href={`/work/${next.slug}`} className="env-ink group relative block overflow-hidden py-[12vh]" data-cursor="Next">
        <div className="wrap relative">
          <p className="eyebrow">
            <span aria-hidden className="h-2 w-2 shrink-0" style={{ background: next.art.accent }} />
            Next project · {typeLabelMap[next.type]}{next.type === "client" ? "" : " — not client work"}
          </p>
          <p className="display mt-5 text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.98] transition-transform duration-700 group-hover:translate-x-4 motion-reduce:transition-none">
            {next.title} <span aria-hidden className="text-chartreuse">→</span>
          </p>
          <p className="mt-4 text-xl font-medium tracking-tight text-paper/75">{next.subtitle}</p>
        </div>
      </Link>
      <FinalCTA />
    </article>
  );
}
