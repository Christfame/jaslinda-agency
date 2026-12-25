import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeptMedia from "@/components/ui/DeptMedia";
import ProjectCard from "@/components/ui/ProjectCard";
import FinalCTA from "@/components/ui/FinalCTA";
import Magnetic from "@/components/motion/Magnetic";
import { getCategories, getDepartment, getDepartments, projectsFor } from "@/lib/content";
import { themeVars } from "@/lib/theme";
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

  return (
    <div style={themeVars(d.theme)}>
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
      {/* Hero */}
      <section className="relative overflow-hidden pb-[8vh] pt-[calc(var(--header-h)+10vh)]">
        <div className="wrap grid grid-cols-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <Breadcrumbs crumbs={[{ name: "Services", path: "/services" }, { name: d.name, path: `/services/${d.slug}` }]} className="mb-10" />
            <p className="display-cond text-[clamp(5rem,14vw,13rem)] leading-[0.8]" style={{ color: d.theme.accent }} data-split="load">{d.number}</p>
            <h1 data-split="load" data-delay="0.2" className="display fs-xl mt-4">{d.name}</h1>
            <p data-split="load" data-delay="0.45" className="serif-i fs-m mt-6 max-w-2xl opacity-85">{d.tagline}</p>
          </div>
          <div className="relative col-span-12 aspect-square lg:col-span-4">
            <div data-parallax="10" className="absolute inset-0 overflow-hidden rounded-[24px]"><DeptMedia slug={d.slug} className="h-full w-full" /></div>
          </div>
        </div>
        <div className="wrap mt-[8vh] grid grid-cols-12 gap-6 border-t border-current/15 pt-8">
          <p data-reveal="fade" className="lede col-span-12 md:col-span-7">{d.intro}</p>
          <div className="col-span-12 flex flex-wrap items-start gap-3 md:col-span-4 md:col-start-9 md:justify-end">
            <Magnetic><Link href={`/contact?department=${d.slug}`} className="btn btn-solid">Discuss a project <span className="arrow">→</span></Link></Magnetic>
            <Link href="#all-services" className="btn btn-ghost">All {d.services.length} services</Link>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="py-[10vh]">
        <div className="wrap">
          <p className="mono mb-10" style={{ color: d.theme.accent }}>Problems we solve</p>
          <ol className="grid gap-px overflow-hidden rounded-[20px] border border-current/15 bg-current/15 md:grid-cols-3" data-stagger>
            {d.problems.map((p, i) => (
              <li key={p.title} className="flex flex-col gap-6 p-8" style={{ background: d.theme.bg }}>
                <span className="display text-5xl" style={{ color: d.theme.accent }}>0{i + 1}</span>
                <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
                <p className="opacity-70">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Featured services */}
      {featured.length > 0 && (
        <section className="py-[8vh]">
          <div className="wrap">
            <p className="mono mb-10" style={{ color: d.theme.accent }}>Signature services</p>
            <div className="grid gap-4 md:grid-cols-2">
              {featured.map((s, i) => (
                <Link key={s.slug} href={`/services/${d.slug}/${s.slug}`} data-reveal="fade" data-cursor="Open"
                  className={`group relative flex min-h-[320px] flex-col overflow-hidden rounded-[22px] p-8 ${i === 0 && featured.length % 2 ? "md:col-span-2" : ""}`}
                  style={{ background: d.theme.accent, color: d.theme.bg }}>
                  <span className="mono opacity-70">{s.demo ? "Includes interactive demo" : "Service"}</span>
                  <h3 className="display fs-l mt-4 max-w-xl">{s.name}</h3>
                  <p className="mt-4 max-w-md opacity-80">{s.summary}</p>
                  <span className="mt-auto grid h-14 w-14 place-items-center self-end rounded-full transition-transform duration-500 group-hover:-rotate-45" style={{ background: d.theme.bg, color: d.theme.accent }}>→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All services */}
      <section id="all-services" className="scroll-mt-24 py-[10vh]">
        <div className="wrap grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 data-split className="display fs-l">All services</h2>
              <p className="mt-4 max-w-sm opacity-70">Each service has a dedicated page. Not sure which you need? Describe the goal and we&apos;ll recommend the right mix.</p>
            </div>
          </div>
          <ul className="col-span-12 lg:col-span-8">
            {[...featured, ...rest].map((s, i) => (
              <li key={s.slug} className="border-b border-current/15 first:border-t">
                <Link href={`/services/${d.slug}/${s.slug}`} className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-5">
                  <span className="mono opacity-50">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-2xl">{s.name}</span>
                    <span className="mt-1 block max-w-2xl text-sm opacity-60">{s.summary}</span>
                  </span>
                  <span className="opacity-40 transition-all duration-500 group-hover:opacity-100" style={{ color: d.theme.accent }}>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Deliverables + tools */}
      <section className="py-[10vh]">
        <div className="wrap grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6">
            <p className="mono mb-8" style={{ color: d.theme.accent }}>What you typically receive</p>
            <ul className="space-y-3" data-stagger>
              {d.deliverables.map((x) => <li key={x} className="flex items-start gap-4 text-xl md:text-2xl"><span aria-hidden className="bullet-diamond" style={{ color: d.theme.accent }} />{x}</li>)}
            </ul>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <p className="mono mb-8" style={{ color: d.theme.accent }}>Platforms & tools we work with</p>
            <ul className="flex flex-wrap gap-2" data-stagger>
              {d.tools.map((t) => <li key={t} className="rounded-full border border-current/25 px-4 py-2 text-sm">{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-[10vh]">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 data-split className="display fs-l">Relevant work</h2>
            <Link href="/work" className="btn btn-ghost">Full portfolio <span className="arrow">→</span></Link>
          </div>
          {projects.length ? (
            <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
              {projects.slice(0, 4).map((p) => <ProjectCard key={p.slug} project={p} categoryLabel={categories.find((c) => c.slug === p.categories[0])?.label} />)}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-current/30 p-10 text-center opacity-70">Portfolio pieces for this department are being prepared and will be published here.</p>
          )}
        </div>
      </section>

      {/* Next department */}
      <Link href={`/services/${next.slug}`} className="group block overflow-hidden py-[12vh]" style={themeVars(next.theme)} data-cursor="Next">
        <div className="wrap flex items-end justify-between gap-6">
          <div>
            <p className="mono mb-4" style={{ color: next.theme.accent }}>Next department — {next.number}</p>
            <p className="display fs-xl transition-transform duration-700 group-hover:translate-x-4">{next.name}</p>
          </div>
          <DeptMedia slug={next.slug} still className="hidden h-40 w-40 shrink-0 rounded-2xl md:block" />
        </div>
      </Link>
      <FinalCTA />
    </div>
  );
}
