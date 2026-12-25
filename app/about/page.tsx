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
      <section className="env-ink relative overflow-hidden pb-[10vh] pt-[calc(var(--header-h)+14vh)]">
        <div className="wrap">
          <Breadcrumbs crumbs={[{ name: "About", path: "/about" }]} className="mb-8" />
          <p className="mono mb-8 text-vermilion">About Jaslinda Agency</p>
          <h1 className="fs-xxl">
            <span data-split="load" className="display block">Many disciplines.</span>
            <span data-split="load" data-delay="0.25" className="serif-i block">One way of working.</span>
          </h1>
        </div>
        <div aria-hidden className="mt-[10vh] flex gap-3 overflow-hidden px-[var(--gutter)]">
          {departments.map((d, i) => (
            <div key={d.slug} className="relative aspect-[3/4] w-[22vw] min-w-[160px] shrink-0 overflow-hidden rounded-2xl" style={{ background: d.theme.bg, transform: `translateY(${(i % 3) * 18}px)` }}>
              <div data-parallax={6 + (i % 4) * 3} className="absolute inset-0"><DeptMedia slug={d.slug} still className="absolute inset-0 h-full w-full" /></div>
            </div>
          ))}
        </div>
      </section>

      <section className="env-paper py-[14vh]">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <p className="mono col-span-12 text-vermilion md:col-span-3">Who we are</p>
          <div className="col-span-12 space-y-8 md:col-span-8">
            <p data-split className="serif text-[clamp(1.8rem,3.4vw,3.4rem)] leading-[1.06]">Jaslinda Agency is a multidisciplinary digital agency: creative professionals, digital specialists, technologists and problem-solvers working as one team.</p>
            <p data-reveal="fade" className="lede">We design and build websites and online stores. We create brands, videos and content. We set up marketing that can be measured, automations that save real hours, and AI systems that are useful rather than novel. We write and edit books, optimise listings, support operations and research markets.</p>
            <p data-reveal="fade" className="lede">That breadth is deliberate. Most digital problems don&apos;t respect department boundaries — a slow-selling product might need better photography, clearer copy, a faster product page and an email flow. We can see all of that, and fix it in one coordinated effort.</p>
          </div>
        </div>
      </section>

      <section className="env-ink py-[14vh]">
        <div className="wrap">
          <p className="mono mb-6 text-vermilion">Why we exist</p>
          <h2 data-split className="display fs-xl max-w-5xl">Because good businesses deserve digital work that fits together.</h2>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-[22px] border border-paper/10 bg-paper/10 md:grid-cols-2" data-stagger>
            {beliefs.map((b, i) => (
              <li key={b.t} className="bg-ink p-8 md:p-12">
                <span className="display text-6xl text-vermilion">0{i + 1}</span>
                <h3 className="mt-6 text-3xl font-semibold tracking-tight">{b.t}</h3>
                <p className="mt-4 max-w-lg text-paper/70">{b.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="env-paper py-[14vh]">
        <div className="wrap grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-5">
            <p className="mono mb-6 text-vermilion">How the team is structured</p>
            <h2 data-split className="display fs-l">Ten departments. Shared standards.</h2>
            <p data-reveal="fade" className="mt-6 opacity-75">Each department is led by specialists in that field. On a project, a single point of contact brings in the disciplines your brief needs — and they all work from the same plan, design language and quality checklist.</p>
          </div>
          <ul className="col-span-12 grid grid-cols-2 gap-2 md:col-span-6 md:col-start-7" data-stagger>
            {departments.map((d) => (
              <li key={d.slug}>
                <Link href={`/services/${d.slug}`} className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-ink/5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg" style={{ background: d.theme.bg }}><Motif motif={d.motif} accent={d.theme.accent} fg={d.theme.fg} className="h-8 w-8" /></span>
                  <span className="text-sm font-semibold">{d.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="env-ink py-[14vh]">
        <div className="wrap">
          <p className="mono mb-6 text-vermilion">How we work</p>
          <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
            {site.approach.map((s, i) => (
              <li key={s.title} className="border-t border-paper/15 pt-6">
                <span className="mono text-vermilion">0{i + 1}</span>
                <h3 className="display mt-3 text-4xl">{s.title}</h3>
                <p className="mt-3 text-paper/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="env-paper py-[14vh]">
        <div className="wrap grid grid-cols-12 gap-6">
          <p className="mono col-span-12 text-vermilion md:col-span-3">Where we&apos;re going</p>
          <p data-split className="serif col-span-12 text-[clamp(1.8rem,3.4vw,3.4rem)] leading-[1.06] md:col-span-9">We want to be the studio businesses call when they need more than one thing done well — a partner that grows with them, adopts new technology thoughtfully, and keeps raising the standard of what digital work can be.</p>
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
