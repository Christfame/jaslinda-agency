import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeptMedia from "@/components/ui/DeptMedia";
import ProjectCard from "@/components/ui/ProjectCard";
import FinalCTA from "@/components/ui/FinalCTA";
import Magnetic from "@/components/motion/Magnetic";
import { getCategories, getDepartment, getDepartments, projectsFor } from "@/lib/content";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { ORG_ID, absoluteUrl, pageMetadata, webPageSchema } from "@/lib/seo";

export function generateStaticParams() {
  return getDepartments().map((d) => ({ department: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ department: string }> }): Promise<Metadata> {
  const d = getDepartment((await params).department);
  return d
    ? pageMetadata({
        title: `${d.name} Services (${d.services.length})`,
        description: `${d.tagline} ${d.intro} Explore ${d.services.length} ${d.shortName.toLowerCase()} services from Jaslinda Agency, including ${d.services.slice(0, 4).map((s) => s.name.toLowerCase()).join(", ")}.`,
        path: `/services/${d.slug}`,
        image: `/media/dept/${d.slug}.jpg`,
        imageAlt: `${d.name} at Jaslinda Agency`,
      })
    : {};
}

/* Legacy department accents remapped onto the current palette (dot use only). */
const accentOf = (a: string) =>
  a.toUpperCase() === "#F2471B" ? "#2451E6" : a.toUpperCase() === "#C6F432" ? "#C8E64A" : a;

export default async function DepartmentPage({ params }: { params: Promise<{ department: string }> }) {
  const d = getDepartment((await params).department);
  if (!d) notFound();
  const all = getDepartments();
  const idx = all.findIndex((x) => x.slug === d.slug);
  const next = all[(idx + 1) % all.length];
  const projects = projectsFor({ department: d.slug });
  const categories = getCategories();
  const featured = d.services.filter((s) => s.featured);
  const rest = d.services.filter((s) => !s.featured);
  const accent = accentOf(d.theme.accent);

  return (
    <>
      <JsonLd data={[
        webPageSchema({ path: `/services/${d.slug}`, name: `${d.name} services`, description: d.intro, type: "CollectionPage" }),
        {
          "@type": "Service",
          "@id": `${absoluteUrl(`/services/${d.slug}`)}#service`,
          name: d.name,
          serviceType: d.name,
          description: d.intro,
          url: absoluteUrl(`/services/${d.slug}`),
          provider: { "@id": ORG_ID },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${d.name} services`,
            itemListElement: d.services.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.name, description: s.summary, url: absoluteUrl(`/services/${d.slug}/${s.slug}`) },
            })),
          },
        },
      ]} />

      {/* Hero — mist; department colour is one dot, the number is blue */}
      <section className="blueprint-light relative overflow-hidden pb-[8vh] pt-[calc(var(--header-h)+10vh)]">
        <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-lime/25 blur-3xl" />
        <div className="wrap relative grid grid-cols-12 items-end gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-8">
            <Breadcrumbs crumbs={[{ name: "Services", path: "/services" }, { name: d.name, path: `/services/${d.slug}` }]} className="mb-10" />
            <p className="eyebrow">
              <span aria-hidden className="dot" style={{ background: accent }} />
              <span className="num">{d.number}</span> Department · {d.services.length} services
            </p>
            <h1 className="display-serif mt-6 text-[clamp(2.9rem,7vw,6.5rem)] leading-[0.98]">{d.name}</h1>
            <p className="serif-i mt-6 max-w-2xl text-[clamp(1.4rem,2.4vw,2rem)] leading-snug text-navy/80">{d.tagline}</p>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <figure className="card m-0 p-2">
              <div className="relative aspect-square overflow-hidden rounded-[18px] bg-navy">
                <div data-parallax="10" className="absolute -inset-[6%]">
                  <DeptMedia slug={d.slug} className="h-full w-full" />
                </div>
              </div>
              <figcaption className="mono flex items-center gap-2 px-3 py-3 text-slate">
                <span aria-hidden className="h-2 w-2 shrink-0 rounded-full ring-1 ring-navy/15" style={{ background: accent }} />
                {d.number} · {d.shortName}
              </figcaption>
            </figure>
          </div>
        </div>
        <div className="wrap relative mt-[7vh] grid grid-cols-12 gap-6 border-t border-navy/10 pt-8">
          <p className="lede col-span-12 text-navy/80 md:col-span-7">{d.intro}</p>
          <div className="col-span-12 flex flex-wrap items-start gap-3 md:col-span-4 md:col-start-9 md:justify-end">
            <Magnetic><Link href={`/contact?department=${d.slug}`} className="btn btn-solid"><span aria-hidden className="btn-dot" />Discuss a project <span className="arrow">→</span></Link></Magnetic>
            <Link href="#all-services" className="btn btn-ghost">All {d.services.length} services</Link>
          </div>
        </div>
      </section>

      {/* Problems — white band, mist cards */}
      <section className="bg-white py-[10vh] text-navy">
        <div className="wrap">
          <p className="eyebrow">
            <span aria-hidden className="dot" />
            <span className="num">01</span> Problems we solve
          </p>
          <h2 className="display-serif mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
            Where it <span className="accent-word">hurts.</span>
          </h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-3" data-stagger>
            {d.problems.map((p, i) => (
              <li key={p.title} className="flex flex-col gap-5 rounded-[24px] bg-mist p-8">
                <span className="display-serif flex items-baseline gap-2.5 text-5xl leading-none text-navy">
                  0{i + 1}
                  <span aria-hidden className="h-2 w-2 shrink-0 rounded-full ring-1 ring-navy/15" style={{ background: i % 2 ? "#2451E6" : accent }} />
                </span>
                <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
                <p className="leading-relaxed text-slate">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Featured services — navy band, navy-2 cards, lime cues */}
      {featured.length > 0 && (
        <section className="blueprint relative overflow-hidden py-[10vh]">
          <div className="wrap relative">
            <p className="eyebrow">
              <span aria-hidden className="dot" />
              <span className="num">02</span> Signature services
            </p>
            <h2 className="display-serif mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
              Start <span className="accent-word">here.</span>
            </h2>
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {featured.map((s, i) => (
                <Link
                  key={s.slug}
                  href={`/services/${d.slug}/${s.slug}`}
                  data-cursor="Open"
                  className={`group relative flex min-h-[300px] flex-col rounded-[24px] border border-mist/10 bg-navy-2 p-8 shadow-[0_30px_60px_-40px_rgba(0,0,0,.8)] transition-[transform,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:border-lime/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${i === 0 && featured.length % 2 ? "md:col-span-2" : ""}`}
                >
                  <span className="mono flex items-center gap-2 text-mist/70">
                    <span aria-hidden className="h-2 w-2 shrink-0 rounded-full" style={{ background: accent }} />
                    {s.demo ? "Includes interactive demo" : "Service"} · {d.shortName}
                  </span>
                  <h3 className="display-serif mt-5 max-w-xl text-[clamp(2rem,3.4vw,3.2rem)] leading-[1.04]">{s.name}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-mist/75">{s.summary}</p>
                  <span aria-hidden className="mt-auto grid h-14 w-14 place-items-center self-end rounded-full border border-mist/25 text-mist transition-all duration-500 group-hover:-rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-navy motion-reduce:transition-none">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All services — mist band, white list panel */}
      <section id="all-services" className="scroll-mt-24 bg-mist py-[10vh] text-navy">
        <div className="wrap grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">
                <span aria-hidden className="dot" />
                <span className="num">03</span> {d.shortName} catalogue
              </p>
              <h2 className="display-serif mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
                All <span className="accent-word">services</span>
              </h2>
              <p className="mt-5 max-w-sm leading-relaxed text-slate">
                Each service has a dedicated page. Not sure which you need? Describe the goal and we&apos;ll
                recommend the right mix.
              </p>
            </div>
          </div>
          <ul className="card col-span-12 px-5 py-2 sm:px-7 lg:col-span-8">
            {[...featured, ...rest].map((s, i) => (
              <li key={s.slug} className="border-b border-navy/10 last:border-b-0">
                <Link href={`/services/${d.slug}/${s.slug}`} className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-5">
                  <span className="mono text-blue">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0">
                    <span className="block text-xl font-semibold tracking-tight text-navy transition-transform duration-500 group-hover:translate-x-2 motion-reduce:transition-none md:text-2xl">{s.name}</span>
                    <span className="mt-1 block max-w-2xl text-sm leading-relaxed text-slate">{s.summary}</span>
                  </span>
                  <span aria-hidden className="grid h-9 w-9 shrink-0 translate-y-1 place-items-center rounded-full border border-navy/15 text-navy transition-all duration-500 group-hover:-rotate-45 group-hover:border-lime group-hover:bg-lime motion-reduce:transition-none">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Deliverables + tools — white band */}
      <section className="bg-white py-[10vh] text-navy">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow">
              <span aria-hidden className="dot" />
              <span className="num">04</span> What you typically receive
            </p>
            <ul className="mt-8 space-y-0" data-stagger>
              {d.deliverables.map((x) => (
                <li key={x} className="flex items-start gap-4 border-t border-navy/10 py-4 text-xl md:text-2xl">
                  <span aria-hidden className="bullet-diamond text-blue" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <p className="eyebrow">
              <span aria-hidden className="dot" />
              <span className="num">05</span> Platforms &amp; tools we work with
            </p>
            <ul className="mt-8 flex flex-wrap gap-2" data-stagger>
              {d.tools.map((t) => (
                <li key={t} className="mono inline-flex items-center gap-2 rounded-full border border-navy/15 bg-mist px-4 py-2.5 text-navy">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full ring-1 ring-navy/15" style={{ background: accent }} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Portfolio — mist band, white cards */}
      <section className="bg-mist py-[10vh] text-navy">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">
                <span aria-hidden className="dot" />
                <span className="num">06</span> Portfolio
              </p>
              <h2 className="display-serif mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
                Relevant <span className="accent-word">work</span>
              </h2>
            </div>
            <Link href="/work" className="btn btn-ghost">Full portfolio <span className="arrow">→</span></Link>
          </div>
          {projects.length ? (
            <div className="grid gap-5 md:grid-cols-2">
              {projects.slice(0, 4).map((p) => (
                <ProjectCard key={p.slug} project={p} categoryLabel={categories.find((c) => c.slug === p.categories[0])?.label} />
              ))}
            </div>
          ) : (
            <p className="card border-dashed p-10 text-center text-slate">
              Portfolio pieces for this department are being prepared and will be published here.
            </p>
          )}
        </div>
      </section>

      {/* Next department — navy band */}
      <Link href={`/services/${next.slug}`} className="blueprint group relative block overflow-hidden py-[12vh]" data-cursor="Next">
        <div className="wrap relative flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">
              <span aria-hidden className="dot" style={{ background: accentOf(next.theme.accent) }} />
              <span className="num">{next.number}</span> Next department
            </p>
            <p className="display-serif mt-5 text-[clamp(2.6rem,6vw,5.5rem)] leading-[1.0] transition-transform duration-700 group-hover:translate-x-4 motion-reduce:transition-none">
              {next.name} <span aria-hidden className="serif-i text-lime">→</span>
            </p>
          </div>
          <span className="card hidden shrink-0 p-1.5 md:block">
            <DeptMedia slug={next.slug} still className="block h-40 w-40 rounded-[18px]" />
          </span>
        </div>
      </Link>
      <FinalCTA />
    </>
  );
}
