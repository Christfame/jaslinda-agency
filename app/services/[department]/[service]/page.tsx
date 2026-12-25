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

/* Legacy department accents remapped onto the current palette (dot use only). */
const accentOf = (a: string) =>
  a.toUpperCase() === "#F2471B" ? "#2451E6" : a.toUpperCase() === "#C6F432" ? "#C8E64A" : a;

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
  const accent = accentOf(d.theme.accent);

  /* Department context sits directly above the title on every variant, so
     a same-named service in another department is never ambiguous. The
     heading is plain visible markup — no reveal animation gates it. */
  const Eyebrow = (
    <p className={`eyebrow ${variant === 1 ? "justify-center" : ""}`}>
      <span aria-hidden className="dot" style={{ background: accent }} />
      <span className="num">{d.number}</span> {d.name}
    </p>
  );
  const Title = (
    <h1 className={`display-serif mt-5 leading-[0.98] ${s.name.length > 28 ? "text-[clamp(2.6rem,6vw,5.5rem)]" : "text-[clamp(3rem,7.5vw,7rem)]"}`}>
      {s.name}
    </h1>
  );
  const Summary = (
    <p className={`lede mt-7 max-w-3xl text-navy/75 ${variant === 1 ? "mx-auto" : ""}`}>{s.summary}</p>
  );

  return (
    <>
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

      {/* Hero — mist on every variant; three layouts keep 245 pages from
          feeling identical, media always framed beside the text. */}
      <section className="blueprint-light relative overflow-hidden pb-[8vh] pt-[calc(var(--header-h)+10vh)]">
        <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-lime/25 blur-3xl" />
        <div className="wrap relative">
          <Breadcrumbs crumbs={[{ name: "Services", path: "/services" }, { name: d.name, path: `/services/${d.slug}` }, { name: s.name, path: `/services/${d.slug}/${s.slug}` }]} className="mb-10" />
          {variant === 0 && (
            <div className="grid grid-cols-12 items-end gap-x-6 gap-y-10">
              <div className="col-span-12 lg:col-span-9">{Eyebrow}{Title}{Summary}</div>
              <figure className="card m-0 col-span-8 col-start-5 p-2 sm:col-span-6 sm:col-start-7 lg:col-span-3">
                <div className="relative aspect-square overflow-hidden rounded-[18px] bg-navy">
                  <DeptMedia slug={d.slug} className="absolute inset-0 h-full w-full" />
                </div>
                <figcaption className="mono flex items-center gap-2 px-3 py-3 text-slate">
                  <span aria-hidden className="h-2 w-2 shrink-0 rounded-full ring-1 ring-navy/15" style={{ background: accent }} />
                  {d.shortName}
                </figcaption>
              </figure>
            </div>
          )}
          {variant === 1 && (
            <div className="relative text-center">
              <Motif motif={d.motif} accent={accent} fg="#0A1C38" className="pointer-events-none absolute left-1/2 top-1/2 h-[150%] w-auto -translate-x-1/2 -translate-y-1/2 opacity-[0.10]" />
              <div className="relative mx-auto max-w-4xl rounded-[28px] border border-navy/10 bg-white/85 px-6 py-12 shadow-[0_30px_60px_-40px_rgba(10,28,56,.4)] backdrop-blur sm:px-12">
                {Eyebrow}{Title}{Summary}
              </div>
            </div>
          )}
          {variant === 2 && (
            <div className="grid grid-cols-12 items-end gap-x-6 gap-y-10">
              <figure className="card m-0 col-span-12 p-2 md:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-navy">
                  <DeptMedia slug={d.slug} className="absolute inset-0 h-full w-full" />
                </div>
                <figcaption className="mono flex items-center gap-2 px-3 py-3 text-slate">
                  <span aria-hidden className="h-2 w-2 shrink-0 rounded-full ring-1 ring-navy/15" style={{ background: accent }} />
                  {d.number} · {d.shortName}
                </figcaption>
              </figure>
              <div className="col-span-12 md:col-span-7">{Eyebrow}{Title}{Summary}</div>
            </div>
          )}
          <div className={`mt-10 flex flex-wrap gap-3 ${variant === 1 ? "justify-center" : ""}`}>
            <Magnetic><Link href={enquire} className="btn btn-solid"><span aria-hidden className="btn-dot" />Enquire about this service <span className="arrow">→</span></Link></Magnetic>
            {sample && <Link href="#sample" className="btn btn-ghost">See a sample</Link>}
            {s.demo && <Link href="#demo" className="btn btn-ghost">Try the demo</Link>}
            <Link href={`/services/${d.slug}`} className="btn btn-ghost">More in {d.shortName}</Link>
          </div>
        </div>
      </section>

      {/* Direct answer — what it is, who it is for, what you receive (AEO) */}
      <section className="bg-white py-[10vh] text-navy" aria-label={`About ${s.name}`}>
        <div className="wrap">
          <p className="eyebrow">
            <span aria-hidden className="dot" />
            <span className="num">01</span> The short answer
          </p>
          <h2 className="display-serif mt-5 text-[clamp(2.2rem,4.5vw,3.9rem)] leading-[1.02]">
            What is <span className="accent-word">{s.name.toLowerCase()}?</span>
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <div className="rounded-[24px] bg-mist p-7">
              <h3 className="mono mb-4 flex items-center gap-2 text-blue">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full ring-1 ring-navy/15" style={{ background: accent }} />
                What it is
              </h3>
              <p className="leading-relaxed text-navy/85">{what}</p>
            </div>
            <div className="rounded-[24px] bg-mist p-7">
              <h3 className="mono mb-4 flex items-center gap-2 text-blue">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime ring-1 ring-navy/20" />
                Who it is for
              </h3>
              <p className="leading-relaxed text-navy/85">Businesses that recognise the problems below and want {s.name.toLowerCase()} handled as part of a joined-up {d.shortName.toLowerCase()} effort — on its own, or combined with other Jaslinda departments under one brief.</p>
            </div>
            <div className="rounded-[24px] bg-mist p-7">
              <h3 className="mono mb-4 flex items-center gap-2 text-blue">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                What you receive
              </h3>
              <ul className="space-y-2.5 leading-relaxed text-navy/85">
                {creates.slice(0, 5).map((c) => (
                  <li key={c} className="flex gap-2.5"><span aria-hidden className="bullet-diamond text-blue" />{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sample deliverable — navy band, white sample frame, honest label */}
      {sample && (
        <section id="sample" className="blueprint relative scroll-mt-20 overflow-hidden py-[10vh]" aria-label={`Sample of ${s.name}`}>
          <div className="wrap relative">
            <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="eyebrow">
                  <span aria-hidden className="dot" />
                  <span className="num">02</span> Sample deliverable · not client work
                </p>
                <h2 className="display-serif mt-5 text-[clamp(2.2rem,4.5vw,3.9rem)] leading-[1.02]">
                  See what {s.name.toLowerCase()} <span className="accent-word">looks like.</span>
                </h2>
              </div>
              <p className="max-w-md leading-relaxed text-mist/75 lg:col-span-4">{({
                website: "A finished, working sample website you can use right here. The brand is invented, and nothing you enter is sent.",
                flow: "A working demo: press Run and watch each step execute. The brand is invented and the run is simulated in your browser.",
                chat: "A working demo conversation you can step through. The brand is invented and the replies are scripted.",
                film: "A finished sample film made by our team. The brand is invented.",
                covers: "Finished sample cover designs. The titles and authors are invented.",
                flagship: "A finished, interactive sample made for this service. Choose a scenario and step through it — the brand is invented and nothing is sent anywhere.",
              } as Record<string, string>)[sample.kind] ?? "An illustrative mock-up of the kind of deliverable this service produces. The brand is invented and any figures are sample data."}</p>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="min-w-0 text-mist lg:col-span-8">
                <Sample spec={sample} accent={d.theme.accent} />
              </div>
              <aside className="card p-6 md:p-8 lg:sticky lg:top-28 lg:col-span-4" aria-label="What you receive">
                <p className="mono flex items-center gap-2 text-blue">
                  <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-lime ring-1 ring-navy/20" />
                  What you receive
                </p>
                <ul className="mt-5 grid gap-3 text-navy">
                  {((sample.receives as string[] | undefined) ?? creates).slice(0, 6).map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed">
                      <span aria-hidden className="bullet-diamond text-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-navy/10 pt-5 text-sm leading-relaxed text-slate">
                  Honest label: sample work with an invented brand. Real client projects are marked separately in our portfolio.
                </p>
                <Link href={enquire} className="btn btn-solid mt-6 w-full justify-center">
                  <span aria-hidden className="btn-dot" />
                  Start a project like this <span className="arrow">→</span>
                </Link>
              </aside>
            </div>
          </div>
        </section>
      )}

      {/* What it is — mist band, serif statement */}
      <section className="bg-mist py-[10vh] text-navy">
        <div className="wrap grid grid-cols-12 gap-6">
          <p className="eyebrow col-span-12 self-start md:col-span-3">
            <span aria-hidden className="dot" />
            <span className="num">{sample ? "03" : "02"}</span> What it is
          </p>
          <p className="display-serif col-span-12 text-[clamp(1.7rem,3vw,2.9rem)] leading-[1.14] md:col-span-9">{what}</p>
        </div>
      </section>

      {/* Problems + creates — white band, navy creates card */}
      <section className="bg-white py-[10vh] text-navy">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-14">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow">
              <span aria-hidden className="dot" />
              <span className="num">{sample ? "04" : "03"}</span> The case for it
            </p>
            <h2 className="display-serif mb-8 mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
              Problems it <span className="accent-word">solves</span>
            </h2>
            <ul data-stagger>
              {problems.map((p, i) => (
                <li key={p} className="flex gap-5 border-t border-navy/10 py-5">
                  <span className="mono pt-1 text-blue">0{i + 1}</span>
                  <span className="text-lg leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 md:col-span-6">
            <div className="card-navy h-full p-8 md:p-10">
              <p className="eyebrow">
                <span aria-hidden className="dot" />
                Deliverables
              </p>
              <h2 className="display-serif mb-8 mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
                What we <span className="accent-word">create</span>
              </h2>
              <ul className="space-y-3.5" data-stagger>
                {creates.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-lg leading-relaxed text-mist/90">
                    <span aria-hidden className="bullet-diamond text-lime" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Demo — mist band; the demo carries its own dark panel */}
      {s.demo && (
        <section id="demo" className="scroll-mt-20 bg-mist py-[10vh] text-navy">
          <div className="wrap">
            <p className="eyebrow">
              <span aria-hidden className="dot" />
              Interactive demonstration
            </p>
            <h2 className="display-serif mb-10 mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
              See it <span className="accent-word">working.</span>
            </h2>
            <Demo kind={s.demo} />
          </div>
        </section>
      )}

      {/* Examples — white band, honest labels on every card */}
      <section className="bg-white py-[10vh] text-navy">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">
                <span aria-hidden className="dot" />
                Portfolio
              </p>
              <h2 className="display-serif mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
                {exact ? "Examples" : <>Related work from <span className="accent-word">{d.shortName}</span></>}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate">Concept projects and demonstrations are labelled. Client work is published with permission.</p>
          </div>
          {examples.length ? (
            <div className="grid gap-5 md:grid-cols-2">
              {examples.map((p) => (
                <ProjectCard key={p.slug} project={p} categoryLabel={categories.find((c) => c.slug === p.categories[0])?.label} />
              ))}
            </div>
          ) : (
            <div className="rounded-[24px] border border-dashed border-navy/25 bg-mist p-10 md:p-14">
              <p className="serif-i text-[clamp(1.4rem,2.4vw,2rem)] leading-snug">Examples for {s.name.toLowerCase()} are being prepared.</p>
              <p className="mt-3 max-w-xl leading-relaxed text-slate">Ask us for relevant samples when you enquire — we&apos;ll share what we can, and we never present concept work as client work.</p>
            </div>
          )}
        </div>
      </section>

      {/* Process — mist band, white step cards */}
      <section className="bg-mist py-[10vh] text-navy">
        <div className="wrap">
          <p className="eyebrow">
            <span aria-hidden className="dot" />
            Process
          </p>
          <h2 className="display-serif mb-10 mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
            How a project <span className="accent-word">runs</span>
          </h2>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
            {site.approach.map((st, i) => (
              <li key={st.title} className="card p-7">
                <span className="display-serif flex items-baseline gap-2.5 text-4xl leading-none">
                  0{i + 1}
                  <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${i % 2 ? "bg-blue" : "bg-lime ring-1 ring-navy/20"}`} />
                </span>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{st.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Related — navy band, department context on every card */}
      <section className="blueprint relative overflow-hidden py-[10vh]">
        <div className="wrap relative">
          <p className="eyebrow">
            <span aria-hidden className="dot" style={{ background: accent }} />
            <span className="num">{d.number}</span> Related services in {d.shortName}
          </p>
          <h2 className="display-serif mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
            Keep <span className="accent-word">exploring.</span>
          </h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/services/${d.slug}/${x.slug}`}
                  className="group flex h-full flex-col rounded-[24px] border border-mist/10 bg-navy-2 p-6 transition-[transform,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:border-lime/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="mono flex items-center gap-2 text-mist/65">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />
                    {d.number} · {d.shortName}
                  </span>
                  <span className="mt-3 flex items-start justify-between gap-3 text-lg font-semibold leading-snug">
                    {x.name}
                    <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-mist/25 transition-all duration-500 group-hover:-rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-navy motion-reduce:transition-none">→</span>
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-mist/70">{x.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA headline={`Need ${s.name.toLowerCase()}? Let's talk it through.`} button="Enquire now" service={s.name} />
    </>
  );
}
