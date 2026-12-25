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
      <header className="pb-[6vh] pt-[calc(var(--header-h)+10vh)]" style={{ background: a.bg, color: a.fg }}>
        <div className="wrap">
          <Breadcrumbs crumbs={[{ name: "Work", path: "/work" }, { name: p.title, path: `/work/${p.slug}` }]} className="mb-6" />
          <div className="mb-10 flex flex-wrap items-center gap-3">
            <Link href="/work" className="mono ulink opacity-70">← All work</Link>
            <TypeBadge type={p.type} />
            {p.categories.map((c) => <span key={c} className="mono opacity-60">{categories.find((x) => x.slug === c)?.label}</span>)}
          </div>
          <h1 data-split="load" className="display fs-xxl">{p.title}</h1>
          <p data-split="load" data-delay="0.3" className="serif-i fs-m mt-4 opacity-85">{p.subtitle}</p>
          {p.url && (
            <div className="mt-8">
              <a href={p.url} target="_blank" rel="noreferrer" className="btn btn-solid inline-flex">{liveLinkLabel(p.url)} <span className="arrow">↗</span></a>
              <p className="mono mt-3 text-xs opacity-70">{displayHost(p.url)}</p>
              {liveLinkNote(p.url) && <p className="mt-2 max-w-xl text-sm opacity-75">{liveLinkNote(p.url)}</p>}
            </div>
          )}
        </div>
      </header>

      <div style={{ background: a.bg }}>
        <div className="wrap pb-[6vh]">
          <div data-reveal="clip" className="relative aspect-[16/10] overflow-hidden rounded-[24px] md:aspect-[16/9]">
            <ProjectMedia p={p} alt={`${p.title} — ${p.subtitle}`} top />
          </div>
        </div>
      </div>

      <section className="env-paper py-[10vh]" style={{ ["--accent" as string]: a.accent }}>
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-12">
          <dl className="col-span-12 grid grid-cols-2 gap-6 text-sm md:col-span-4 md:grid-cols-1">
            <div><dt className="mono mb-2 opacity-50">Type</dt><dd>{p.type === "client" ? "Client project" : p.type === "concept" ? "Concept project — not client work" : p.type === "demonstration" ? "Demonstration — not client work" : "Sample work — not client work"}</dd></div>
            <div><dt className="mono mb-2 opacity-50">Departments</dt><dd className="flex flex-col">{p.departments.map((d) => { const x = depts.find((y) => y.slug === d); return x && <Link key={d} href={`/services/${d}`} className="ulink w-fit">{x.name}</Link>; })}</dd></div>
            <div><dt className="mono mb-2 opacity-50">Services</dt><dd className="flex flex-col">{svc.map((s) => <Link key={s.href} href={s.href} className="ulink w-fit">{s.name}</Link>)}</dd></div>
            <div><dt className="mono mb-2 opacity-50">Tools & platforms</dt><dd>{p.tools.join(", ")}</dd></div>
            {p.url && (
              <div>
                <dt className="mono mb-2 opacity-50">{liveLinkNote(p.url) ? "Staging site" : "Live site"}</dt>
                <dd><a href={p.url} target="_blank" rel="noreferrer" className="ulink">{displayHost(p.url)} ↗</a></dd>
                {liveLinkNote(p.url) && <dd className="mt-2 opacity-70">{liveLinkNote(p.url)}</dd>}
              </div>
            )}
          </dl>
          <div className="col-span-12 md:col-span-8">
            <p data-reveal="fade" className="serif text-[clamp(1.6rem,2.8vw,2.8rem)] leading-[1.12]">{p.summary}</p>
            <h2 className="mono mt-14 mb-4" style={{ color: a.accent === "#C6F432" ? "#5d7a00" : a.accent }}>The objective — what it needed to do</h2>
            <p className="lede">{p.objective}</p>
          </div>
        </div>
      </section>

      <section className="py-[10vh]" style={{ background: a.bg, color: a.fg }}>
        <div className="wrap">
          <p className="mono mb-4 opacity-70">What was built</p>
          <h2 data-split className="display fs-l mb-12">Key decisions</h2>
          <ol className="grid gap-px overflow-hidden rounded-[20px] md:grid-cols-2" style={{ background: `color-mix(in oklab, ${a.fg} 15%, transparent)` }} data-stagger>
            {p.decisions.map((d, i) => (
              <li key={d} className="p-8" style={{ background: a.bg }}>
                <span className="display text-5xl" style={{ color: a.accent }}>0{i + 1}</span>
                <p className="mt-5 text-lg">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {(p.images.length > 1 || p.video) && (
        <section className="env-ink py-[10vh]">
          <div className="wrap grid gap-6 md:grid-cols-12">
            {p.video && <video className="rounded-2xl md:col-span-12" src={asset(p.video)} controls playsInline preload="none" poster={p.images[0] ? asset(p.images[0]) : undefined} />}
            {p.images.slice(1).map((src, i) => {
              const host = p.url ? p.url.replace(/^https?:\/\//, "").replace(/\/$/, "") : p.title;
              if (/-mobile\.(jpe?g|png|webp)$/.test(src)) return (
                <figure key={src} className="flex flex-col items-center md:col-span-4">
                  <div className="w-full max-w-[300px] rounded-[38px] bg-black p-[10px] shadow-2xl">
                    <div className="overflow-hidden rounded-[30px] bg-white"><img src={asset(src)} alt={`${p.title} website on a phone`} loading="lazy" decoding="async" width={780} height={1688} className="block h-auto w-full" /></div>
                  </div>
                  <figcaption className="mono mt-4 text-xs opacity-60">Mobile view</figcaption>
                </figure>
              );
              if (/-full\.(jpe?g|png|webp)$/.test(src)) return (
                <figure key={src} className="md:col-span-8">
                  <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
                    <div className="flex items-center gap-3 bg-[#ECEAE6] px-4 py-2.5"><span className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28C840]" /></span><span className="mono flex-1 truncate rounded-md bg-white px-3 py-1 text-[11px] text-ink/60">{host}</span></div>
                    <div className="max-h-[78vh] overflow-y-auto overscroll-contain" data-lenis-prevent tabIndex={0} aria-label="Full page screenshot, scrollable"><img src={asset(src)} alt={`${p.title} — full-page website screenshot`} loading="lazy" decoding="async" className="block w-full" /></div>
                  </div>
                  <figcaption className="mono mt-4 text-xs opacity-60">Full page — scroll inside the window</figcaption>
                </figure>
              );
              return (
                <figure key={src} className={i === 0 ? "md:col-span-4" : "md:col-span-8"}>
                  <img src={asset(src)} alt={`${p.title} — ${p.subtitle}, view ${i + 2}`} loading="lazy" decoding="async" className="w-full rounded-2xl" />
                </figure>
              );
            })}
          </div>
        </section>
      )}

      <section className="env-paper py-[10vh]">
        <div className="wrap grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6">
            <h2 className="display fs-l mb-8">Deliverables &amp; features</h2>
            <ul className="space-y-3" data-stagger>{p.deliverables.map((d) => <li key={d} className="flex gap-3 border-t border-ink/15 pt-3 text-lg"><span aria-hidden className="bullet-diamond text-blue" />{d}</li>)}</ul>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            {p.type === "client" && p.results.length > 0 ? (
              <>
                <h2 className="display fs-l mb-8">Results</h2>
                <ul className="space-y-3">{p.results.map((r) => <li key={r} className="border-t border-ink/15 pt-3 text-lg">{r}</li>)}</ul>
              </>
            ) : p.type !== "client" ? (
              <div className="rounded-2xl border border-ink/20 p-8">
                <p className="mono mb-3 text-vermilion">About this {p.type === "concept" ? "concept" : p.type === "demonstration" ? "demonstration" : "sample"}</p>
                <p>This piece was created by Jaslinda Agency to show our approach and craft. The brand and scenario are fictional. It is not client work and implies no client relationship, testimonial or business result.</p>
              </div>
            ) : (
              <div className="rounded-2xl border border-ink/20 p-8">
                <p className="mono mb-3 text-vermilion">See it for yourself</p>
                <p>This case study describes what was built and why. We don&apos;t publish performance figures or testimonials we can&apos;t verify — the live work is the evidence.</p>
                {p.url && (
                  <>
                    <a href={p.url} target="_blank" rel="noreferrer" className="btn btn-solid mt-6 inline-flex">{liveLinkLabel(p.url)} <span className="arrow">↗</span></a>
                    {liveLinkNote(p.url) && <p className="mt-3 text-sm opacity-70">{liveLinkNote(p.url)}</p>}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <Link href={`/work/${next.slug}`} className="group block overflow-hidden py-[12vh]" style={{ background: next.art.bg, color: next.art.fg }} data-cursor="Next">
        <div className="wrap">
          <p className="mono mb-4 opacity-70">Next project · {typeLabelMap[next.type]}{next.type === "client" ? "" : " — not client work"}</p>
          <p className="display fs-xxl transition-transform duration-700 group-hover:translate-x-4">{next.title} <span style={{ color: next.art.accent }}>→</span></p>
        </div>
      </Link>
      <FinalCTA />
    </article>
  );
}
