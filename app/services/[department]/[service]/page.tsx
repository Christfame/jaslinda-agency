import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Motif from "@/components/art/Motif";
import DeptMedia from "@/components/ui/DeptMedia";
import ProjectCard from "@/components/ui/ProjectCard";
import FinalCTA from "@/components/ui/FinalCTA";
import Magnetic from "@/components/motion/Magnetic";
import Demo from "@/components/demos/Demo";
import Sample from "@/components/samples/Sample";
import { getSample } from "@/lib/samples";
import { getCategories, getDepartments, getService, getSite, projectsFor } from "@/lib/content";
import { themeVars } from "@/lib/theme";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { ORG_ID, absoluteUrl, pageMetadata, webPageSchema } from "@/lib/seo";

export function generateStaticParams() {
  return getDepartments().flatMap((d) => d.services.map((s) => ({ department: d.slug, service: s.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ department: string; service: string }> }): Promise<Metadata> {
  const { department, service } = await params;
  const r = getService(department, service);
  return r
    ? pageMetadata({
        title: `${r.service.name} (${r.department.shortName})`,
        description: `${r.service.summary} ${r.service.name} from Jaslinda Agency's ${r.department.name} department — what it is, problems it solves, what you receive and honest examples.`,
        path: `/services/${r.department.slug}/${r.service.slug}`,
        image: `/media/dept/${r.department.slug}.jpg`,
        imageAlt: `${r.service.name} — ${r.department.name} at Jaslinda Agency`,
      })
    : {};
}

const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

export default async function ServicePage({ params }: { params: Promise<{ department: string; service: string }> }) {
  const { department, service } = await params;
  const r = getService(department, service);
  if (!r) notFound();
  const { department: d, service: s } = r;
  const site = getSite();
  const categories = getCategories();
  const variant = hash(s.slug) % 3;
  const examples = projectsFor({ department: d.slug, service: s.slug }).slice(0, 4);
  const exact = examples.some((p) => p.services.includes(s.slug));
  const idx = d.services.findIndex((x) => x.slug === s.slug);
  const related = [...d.services.slice(idx + 1), ...d.services.slice(0, idx)].slice(0, 6);
  const what = s.whatItIs ?? `${s.summary} It sits within our ${d.name} department, where ${d.intro.charAt(0).toLowerCase()}${d.intro.slice(1)}`;
  const problems = s.problems ?? d.problems.map((p) => `${p.title} — ${p.body}`);
  const creates = s.creates ?? d.deliverables;
  const enquire = `/contact?service=${encodeURIComponent(s.name)}`;
  const sample = getSample(d.slug, s.slug);

  const Title = <h1 data-split="load" data-delay="0.15" className={`display ${s.name.length > 28 ? "fs-xl" : "fs-xxl"}`}>{s.name}</h1>;

  return (
    <div style={themeVars(d.theme)}>
      <JsonLd data={[
        webPageSchema({ path: `/services/${d.slug}/${s.slug}`, name: `${s.name} services`, description: s.summary }),
        {
          "@type": "Service",
          "@id": `${absoluteUrl(`/services/${d.slug}/${s.slug}`)}#service`,
          name: s.name,
          serviceType: s.name,
          category: d.name,
          description: what,
          url: absoluteUrl(`/services/${d.slug}/${s.slug}`),
          provider: { "@id": ORG_ID },
          isRelatedTo: related.map((x) => ({ "@type": "Service", name: x.name, url: absoluteUrl(`/services/${d.slug}/${x.slug}`) })),
        },
      ]} />
      {/* Hero — three layout variants keep 245 pages from feeling identical */}
      <section className="relative overflow-hidden pb-[8vh] pt-[calc(var(--header-h)+8vh)]">
        <div className="wrap">
          <Breadcrumbs crumbs={[{ name: "Services", path: "/services" }, { name: d.name, path: `/services/${d.slug}` }, { name: s.name, path: `/services/${d.slug}/${s.slug}` }]} className="mb-10" />
          {variant === 0 && (
            <div className="grid grid-cols-12 items-end gap-6">
              <div className="col-span-12 lg:col-span-9">{Title}<p data-split="load" data-delay="0.4" className="serif-i fs-m mt-8 max-w-3xl opacity-85">{s.summary}</p></div>
              <DeptMedia slug={d.slug} className="col-span-6 col-start-7 aspect-square w-full rounded-[22px] lg:col-span-3" />
            </div>
          )}
          {variant === 1 && (
            <div className="relative text-center">
              <Motif motif={d.motif} accent={d.theme.accent} fg={d.theme.fg} className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[140%] w-auto -translate-x-1/2 -translate-y-1/2 opacity-25" />
              <div className="relative">{Title}<p data-split="load" data-delay="0.4" className="serif-i fs-m mx-auto mt-8 max-w-3xl opacity-85">{s.summary}</p></div>
            </div>
          )}
          {variant === 2 && (
            <div className="grid grid-cols-12 gap-6">
              <div className="relative col-span-12 aspect-[4/3] overflow-hidden rounded-[22px] md:col-span-5" style={{ background: d.theme.accent }}>
                <DeptMedia slug={d.slug} className="absolute inset-0 h-full w-full" />
              </div>
              <div className="col-span-12 flex flex-col justify-end md:col-span-7">{Title}<p data-split="load" data-delay="0.4" className="serif-i fs-m mt-8 max-w-2xl opacity-85">{s.summary}</p></div>
            </div>
          )}
          <div className={`mt-10 flex flex-wrap gap-3 ${variant === 1 ? "justify-center" : ""}`}>
            <Magnetic><Link href={enquire} className="btn btn-solid">Enquire about this service <span className="arrow">→</span></Link></Magnetic>
            {sample && <Link href="#sample" className="btn btn-ghost">See a sample</Link>}
            {s.demo && <Link href="#demo" className="btn btn-ghost">Try the demo</Link>}
            <Link href={`/services/${d.slug}`} className="btn btn-ghost">More in {d.shortName}</Link>
          </div>
        </div>
      </section>

      {/* Direct answer — what it is, who it is for, what you receive (AEO) */}
      <section className="border-t border-current/15 py-[8vh]" aria-label={`About ${s.name}`}>
        <div className="wrap">
          <h2 className="display fs-l mb-8">What is {s.name.toLowerCase()}?</h2>
          <div className="grid gap-px overflow-hidden rounded-[20px] border border-current/15 bg-current/15 md:grid-cols-3">
            <div className="p-7" style={{ background: d.theme.bg }}>
              <h3 className="mono mb-3" style={{ color: d.theme.accent }}>What it is</h3>
              <p className="leading-relaxed opacity-85">{what}</p>
            </div>
            <div className="p-7" style={{ background: d.theme.bg }}>
              <h3 className="mono mb-3" style={{ color: d.theme.accent }}>Who it is for</h3>
              <p className="leading-relaxed opacity-85">Businesses that recognise the problems below and want {s.name.toLowerCase()} handled as part of a joined-up {d.shortName.toLowerCase()} effort — on its own, or combined with other Jaslinda departments under one brief.</p>
            </div>
            <div className="p-7" style={{ background: d.theme.bg }}>
              <h3 className="mono mb-3" style={{ color: d.theme.accent }}>What you receive</h3>
              <ul className="space-y-2 leading-relaxed opacity-85">
                {creates.slice(0, 5).map((c) => <li key={c} className="flex gap-2"><span aria-hidden className="bullet-diamond" style={{ color: d.theme.accent }} />{c}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sample deliverable — finished/interactive first, honest label, one CTA */}
      {sample && (
        <section id="sample" className="scroll-mt-20 border-t border-current/15 py-[9vh]" aria-label={`Sample of ${s.name}`}>
          <div className="wrap">
            <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="mono mb-3" style={{ color: d.theme.accent }}>Sample deliverable · not client work</p>
                <h2 data-split className="display fs-l">See what {s.name.toLowerCase()} looks like.</h2>
              </div>
              <p className="max-w-md leading-relaxed opacity-75 lg:col-span-4">{({
                website: "A finished, working sample website you can use right here. The brand is invented, and nothing you enter is sent.",
                flow: "A working demo: press Run and watch each step execute. The brand is invented and the run is simulated in your browser.",
                chat: "A working demo conversation you can step through. The brand is invented and the replies are scripted.",
                film: "A finished sample film made by our team. The brand is invented.",
                covers: "Finished sample cover designs. The titles and authors are invented.",
                flagship: "A finished, interactive sample made for this service. Choose a scenario and step through it — the brand is invented and nothing is sent anywhere.",
              } as Record<string, string>)[sample.kind] ?? "An illustrative mock-up of the kind of deliverable this service produces. The brand is invented and any figures are sample data."}</p>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-8">
                <Sample spec={sample} accent={d.theme.accent} onAccent={d.theme.bg} />
              </div>
              <aside className="rounded-[22px] border border-current/15 p-6 md:p-8 lg:sticky lg:top-28 lg:col-span-4" aria-label="What you receive">
                <p className="mono" style={{ color: d.theme.accent }}>What you receive</p>
                <ul className="mt-5 grid gap-3">
                  {((sample.receives as string[] | undefined) ?? creates).slice(0, 6).map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed">
                      <span aria-hidden className="bullet-diamond" style={{ color: d.theme.accent }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-current/15 pt-5 text-sm leading-relaxed opacity-70">
                  Honest label: sample work with an invented brand. Real client projects are marked separately in our portfolio.
                </p>
                <Link href={enquire} className="btn btn-solid mt-6 w-full justify-center">
                  Start a project like this <span className="arrow">→</span>
                </Link>
              </aside>
            </div>
          </div>
        </section>
      )}

      {/* What it is */}
      <section className="border-t border-current/15 py-[10vh]">
        <div className="wrap grid grid-cols-12 gap-6">
          <p className="mono col-span-12 md:col-span-3" style={{ color: d.theme.accent }}>What it is</p>
          <p data-reveal="fade" className="serif col-span-12 text-[clamp(1.6rem,2.8vw,2.8rem)] leading-[1.12] md:col-span-9">{what}</p>
        </div>
      </section>

      {/* Problems + creates */}
      <section className="py-[8vh]">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-14">
          <div className="col-span-12 md:col-span-6">
            <h2 className="display fs-l mb-8">Problems it solves</h2>
            <ul className="space-y-0" data-stagger>
              {problems.map((p, i) => (
                <li key={p} className="flex gap-5 border-t border-current/15 py-5">
                  <span className="mono pt-1" style={{ color: d.theme.accent }}>0{i + 1}</span><span className="text-lg">{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 md:col-span-6">
            <div className="rounded-[22px] p-8 md:p-10" style={{ background: d.theme.accent, color: d.theme.bg }}>
              <h2 className="display fs-l mb-8">What we create</h2>
              <ul className="space-y-3" data-stagger>{creates.map((c) => <li key={c} className="flex items-start gap-3 text-lg"><span aria-hidden className="bullet-diamond" />{c}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* Demo */}
      {s.demo && (
        <section id="demo" className="scroll-mt-20 py-[8vh]">
          <div className="wrap">
            <p className="mono mb-4" style={{ color: d.theme.accent }}>Interactive demonstration</p>
            <h2 data-split className="display fs-l mb-10">See it working.</h2>
            <Demo kind={s.demo} />
          </div>
        </section>
      )}

      {/* Examples */}
      <section className="py-[10vh]">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 data-split className="display fs-l">{exact ? "Examples" : `Related work from ${d.shortName}`}</h2>
            <p className="max-w-sm text-sm opacity-60">Concept projects and demonstrations are labelled. Client work is published with permission.</p>
          </div>
          {examples.length ? (
            <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">{examples.map((p) => <ProjectCard key={p.slug} project={p} categoryLabel={categories.find((c) => c.slug === p.categories[0])?.label} />)}</div>
          ) : (
            <div className="rounded-[22px] border border-dashed border-current/30 p-10 md:p-14">
              <p className="serif-i fs-m">Examples for {s.name.toLowerCase()} are being prepared.</p>
              <p className="mt-3 max-w-xl opacity-70">Ask us for relevant samples when you enquire — we&apos;ll share what we can, and we never present concept work as client work.</p>
            </div>
          )}
        </div>
      </section>

      {/* Process */}
      <section className="py-[10vh]">
        <div className="wrap">
          <h2 className="display fs-l mb-10">How a project runs</h2>
          <ol className="grid gap-px overflow-hidden rounded-[20px] border border-current/15 bg-current/15 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
            {site.approach.map((st, i) => (
              <li key={st.title} className="p-7" style={{ background: d.theme.bg }}>
                <span className="mono" style={{ color: d.theme.accent }}>0{i + 1}</span>
                <h3 className="mt-3 text-2xl font-semibold">{st.title}</h3>
                <p className="mt-2 text-sm opacity-70">{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Related */}
      <section className="py-[10vh]">
        <div className="wrap">
          <p className="mono mb-8" style={{ color: d.theme.accent }}>Related services in {d.shortName}</p>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((x) => (
              <li key={x.slug} className="border-t border-current/15">
                <Link href={`/services/${d.slug}/${x.slug}`} className="group block py-5">
                  <span className="text-lg font-semibold transition-transform duration-500 group-hover:translate-x-1">{x.name} <span style={{ color: d.theme.accent }}>→</span></span>
                  <span className="mt-1 block text-sm opacity-60">{x.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA headline={`Need ${s.name.toLowerCase()}? Let's talk it through.`} button="Enquire now" service={s.name} />
    </div>
  );
}
