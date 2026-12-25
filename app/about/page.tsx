import type { Metadata } from "next";
import Link from "next/link";
import Motif from "@/components/art/Motif";
import DeptMedia from "@/components/ui/DeptMedia";
import FinalCTA from "@/components/ui/FinalCTA";
import { getDepartments, getSite } from "@/lib/content";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { AnswerCards, FaqSection } from "@/components/seo/FaqSection";
import { generalFaqs } from "@/lib/faq";
import { pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Jaslinda Agency — One Studio, Ten Departments",
  description: "Jaslinda Agency is a multidisciplinary creative technology studio: 10 departments and 245 services across websites, AI automation, video, branding, marketing, e-commerce, publishing, hospitality, virtual assistance and SEO, working to one brief and one standard.",
  path: "/about",
});

/* Legacy department accents remapped onto the current palette (dot use only). */
const accentOf = (a: string) =>
  a.toUpperCase() === "#F2471B" ? "#2451E6" : a.toUpperCase() === "#C6F432" ? "#C8E64A" : a;

export default function AboutPage() {
  const site = getSite();
  const departments = getDepartments();
  const beliefs = [
    { t: "The whole picture", b: "A brand, a website, its content and the systems behind it should be designed together. Splitting them across disconnected freelancers creates gaps no one owns." },
    { t: "Craft is not optional", b: "Typography, copy, performance and accessibility are not finishing touches. They are the work. We hold every discipline to the same standard." },
    { t: "Technology in service of people", b: "We use AI and automation where they genuinely help — and keep people in charge of judgement, tone and decisions." },
    { t: "Honesty over hype", b: "We don't invent results, testimonials or guarantees. We explain what's realistic, then work hard to exceed it." },
  ];
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/about", name: "About Jaslinda Agency", description: site.description, type: "AboutPage" })} />

      {/* Hero — mist, serif headline, framed department strip */}
      <section className="blueprint-light relative overflow-hidden pb-[10vh] pt-[calc(var(--header-h)+10vh)]">
        <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-lime/25 blur-3xl" />
        <div className="wrap relative">
          <Breadcrumbs crumbs={[{ name: "About", path: "/about" }]} className="mb-8" />
          <p className="eyebrow">
            <span aria-hidden className="dot" />
            <span className="num">01</span> About Jaslinda Agency
          </p>
          <h1 className="display-serif mt-6 text-[clamp(3rem,8vw,7.5rem)] leading-[0.98]">
            Many disciplines.
            <span className="accent-word block">One way of working.</span>
          </h1>
        </div>
        <div aria-hidden className="relative mt-[9vh] flex gap-4 overflow-hidden px-[var(--gutter)] pb-6">
          {departments.map((d, i) => (
            <div
              key={d.slug}
              className="card relative aspect-[3/4] w-[22vw] min-w-[160px] shrink-0 p-1.5"
              style={{ transform: `translateY(${(i % 3) * 18}px)` }}
            >
              <div className="relative h-full overflow-hidden rounded-[18px] bg-navy">
                <div data-parallax={6 + (i % 4) * 3} className="absolute -inset-[6%]">
                  <DeptMedia slug={d.slug} still className="absolute inset-0 h-full w-full" />
                </div>
              </div>
              <span
                className="absolute bottom-4 left-4 h-2.5 w-2.5 rounded-full ring-2 ring-white"
                style={{ background: accentOf(d.theme.accent) }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Who we are — white band */}
      <section className="bg-white py-[12vh] text-navy">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <p className="eyebrow col-span-12 self-start md:col-span-3">
            <span aria-hidden className="dot" />
            <span className="num">02</span> Who we are
          </p>
          <div className="col-span-12 space-y-8 md:col-span-8">
            <p className="display-serif text-[clamp(1.9rem,3.6vw,3.6rem)] leading-[1.08]">
              Jaslinda Agency is a multidisciplinary digital agency: creative professionals, digital
              specialists, technologists and problem-solvers <span className="accent-word">working as one team.</span>
            </p>
            <p className="lede text-navy/80">We design and build websites and online stores. We create brands, videos and content. We set up marketing that can be measured, automations that save real hours, and AI systems that are useful rather than novel. We write and edit books, optimise listings, support operations and research markets.</p>
            <p className="lede text-navy/80">That breadth is deliberate. Most digital problems don&apos;t respect department boundaries — a slow-selling product might need better photography, clearer copy, a faster product page and an email flow. We can see all of that, and fix it in one coordinated effort.</p>
          </div>
        </div>
      </section>

      {/* Why we exist — navy band */}
      <section className="blueprint relative overflow-hidden py-[12vh]">
        <div className="wrap relative">
          <p className="eyebrow">
            <span aria-hidden className="dot" />
            <span className="num">03</span> Why we exist
          </p>
          <h2 className="display-serif mt-6 max-w-5xl text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02]">
            Because good businesses deserve digital work that <span className="accent-word">fits together.</span>
          </h2>
          <ol className="mt-14 grid gap-5 md:grid-cols-2" data-stagger>
            {beliefs.map((b, i) => (
              <li key={b.t} className="rounded-[24px] border border-mist/10 bg-navy-2 p-8 md:p-10">
                <span className="display-serif flex items-baseline gap-2.5 text-6xl leading-none">
                  0{i + 1}
                  <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-full ${i % 2 ? "bg-blue" : "bg-lime"}`} />
                </span>
                <h3 className="mt-6 text-3xl font-semibold tracking-tight">{b.t}</h3>
                <p className="mt-4 max-w-lg leading-relaxed text-mist/75">{b.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Structure — mist band, white department cards */}
      <section className="bg-mist py-[12vh] text-navy">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 md:col-span-5">
            <p className="eyebrow">
              <span aria-hidden className="dot" />
              <span className="num">04</span> How the team is structured
            </p>
            <h2 className="display-serif mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
              Ten departments. <span className="accent-word">Shared standards.</span>
            </h2>
            <p className="mt-6 leading-relaxed text-slate">Each department is led by specialists in that field. On a project, a single point of contact brings in the disciplines your brief needs — and they all work from the same plan, design language and quality checklist.</p>
          </div>
          <ul className="col-span-12 grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-6 md:col-start-7" data-stagger>
            {departments.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/services/${d.slug}`}
                  className="card group flex h-full items-center gap-4 p-4 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-24px_rgba(10,28,56,.32)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mist">
                    <Motif motif={d.motif} accent={accentOf(d.theme.accent)} fg="#0A1C38" className="h-9 w-9" />
                  </span>
                  <span className="min-w-0">
                    <span className="mono flex items-center gap-1.5 text-slate">
                      <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full ring-1 ring-navy/15" style={{ background: accentOf(d.theme.accent) }} />
                      <span className="text-blue">{d.number}</span>
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold leading-snug text-navy group-hover:text-blue">{d.name}</span>
                  </span>
                  <span aria-hidden className="ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-full border border-navy/15 text-navy transition-all duration-500 group-hover:-rotate-45 group-hover:border-lime group-hover:bg-lime motion-reduce:transition-none">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work — white band, mist step cards */}
      <section className="bg-white py-[12vh] text-navy">
        <div className="wrap">
          <p className="eyebrow">
            <span aria-hidden className="dot" />
            <span className="num">05</span> How we work
          </p>
          <h2 className="display-serif mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
            One brief, <span className="accent-word">six stages.</span>
          </h2>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
            {site.approach.map((s, i) => (
              <li key={s.title} className="rounded-[24px] bg-mist p-7">
                <span className="display-serif flex items-baseline gap-2.5 text-4xl leading-none">
                  0{i + 1}
                  <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${i % 2 ? "bg-blue" : "bg-lime ring-1 ring-navy/20"}`} />
                </span>
                <h3 className="display-serif mt-4 text-3xl leading-tight">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Where we're going — navy band */}
      <section className="blueprint relative overflow-hidden py-[12vh]">
        <div className="wrap relative grid grid-cols-12 gap-6">
          <p className="eyebrow col-span-12 self-start md:col-span-3">
            <span aria-hidden className="dot" />
            <span className="num">06</span> Where we&apos;re going
          </p>
          <p className="display-serif col-span-12 text-[clamp(1.9rem,3.6vw,3.6rem)] leading-[1.1] md:col-span-9">
            We want to be the studio businesses call when they need more than one thing done well — a partner
            that grows with them, adopts new technology thoughtfully, and keeps{" "}
            <span className="accent-word">raising the standard</span> of what digital work can be.
          </p>
        </div>
      </section>
      <AnswerCards
        eyebrow="The short version"
        title="Jaslinda Agency, answered directly"
        items={[
          { question: "What is Jaslinda Agency?", answer: "A creative technology studio organised into 10 departments — web, AI and automation, video, branding, marketing, e-commerce, publishing, travel and hospitality, virtual assistance, and SEO — sharing one brief and one design standard." },
          { question: "Why one studio instead of separate freelancers?", answer: "Digital problems rarely respect department boundaries. A slow-selling product may need better photography, clearer copy, a faster page and an email flow; one coordinated team can see and fix the whole picture." },
          { question: "Is the portfolio real client work?", answer: "7 real client projects are shown first and labelled as client work with links to live sites. 15 concepts, demonstrations and samples are kept separate and labelled as not client work.", href: "/work", linkLabel: "See the portfolio" },
          { question: "How do projects run?", answer: "Discover, strategize, create, develop, refine, deliver — with scope agreed in writing and review points at each stage.", href: "/contact", linkLabel: "Start a project" },
        ]}
      />
      <FaqSection faqs={generalFaqs.slice(4)} eyebrow="Questions, answered directly" title="Frequently asked questions" />
      <FinalCTA />
    </>
  );
}
