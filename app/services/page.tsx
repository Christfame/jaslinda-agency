import type { Metadata } from "next";
import Link from "next/link";
import DeptMedia from "@/components/ui/DeptMedia";
import ServiceSearch from "@/components/ui/ServiceSearch";
import FinalCTA from "@/components/ui/FinalCTA";
import { getDepartments } from "@/lib/content";
import { themeVars } from "@/lib/theme";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { AnswerCards, FaqSection } from "@/components/seo/FaqSection";
import { servicesFaqs } from "@/lib/faq";
import { itemListSchema, pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services — 245 Services Across 10 Departments",
  description: "Browse all 245 Jaslinda Agency services across 10 departments: web design, AI agents and automation, video, branding, digital marketing, e-commerce, publishing and book editing, travel and hospitality, virtual assistance, and SEO and strategy.",
  path: "/services",
});

export default function ServicesPage() {
  const departments = getDepartments();
  const total = departments.reduce((a, d) => a + d.services.length, 0);
  return (
    <>
      <JsonLd data={[
        webPageSchema({ path: "/services", name: "Jaslinda Agency services", description: "245 services across 10 departments at Jaslinda Agency.", type: "CollectionPage" }),
        itemListSchema("Jaslinda Agency departments", departments.map((d) => ({ name: d.name, path: `/services/${d.slug}`, description: d.tagline }))),
      ]} />
      <section className="env-ink pb-[10vh] pt-[calc(var(--header-h)+14vh)]">
        <div className="wrap">
          <Breadcrumbs crumbs={[{ name: "Services", path: "/services" }]} className="mb-8" />
          <p className="mono mb-8 text-vermilion">Services — {departments.length} departments · {total} services</p>
          <h1 data-split="load" className="display fs-mega">Capabilities<span className="text-vermilion">.</span></h1>
          <p data-split="load" data-delay="0.4" className="serif-i fs-m mt-8 max-w-3xl text-paper/80">Every department is its own practice. Choose one to explore — or search everything we do below.</p>
        </div>
      </section>

      <section className="env-ink pb-[12vh]">
        <ul className="wrap grid gap-3 md:grid-cols-2" data-stagger>
          {departments.map((d, i) => (
            <li key={d.slug} className={i % 5 === 0 ? "md:col-span-2" : ""}>
              <Link href={`/services/${d.slug}`} className="group relative flex min-h-[340px] overflow-hidden rounded-[22px] p-6 md:p-10" style={themeVars(d.theme)} data-cursor="Enter">
                <DeptMedia slug={d.slug} className={`absolute inset-y-0 right-0 h-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105 ${i % 5 === 0 ? "w-[55%]" : "w-[50%]"}`} />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to right, ${d.theme.bg} 50%, ${d.theme.bg}e6 60%, transparent 92%)` }} />
                <div className="relative z-10 flex max-w-xl flex-col">
                  <span className="mono" style={{ color: d.theme.accent }}>{d.number} — {d.services.length} services</span>
                  <h2 className={`display mt-4 ${i % 5 === 0 ? "fs-xl" : "fs-l"}`}>{d.name}</h2>
                  <p className="serif-i mt-4 text-2xl opacity-80">{d.tagline}</p>
                  <p className="mt-auto pt-10 text-sm opacity-70">{d.services.slice(0, 5).map((s) => s.name).join(" · ")} …</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="env-paper py-[12vh]" style={{ ["--bg" as string]: "#EFE9DF", ["--fg" as string]: "#0D0C0A", ["--accent" as string]: "#F2471B" }}>
        <div className="wrap">
          <h2 data-split className="display fs-xl mb-4">Every service, A–Z.</h2>
          <p className="mb-10 max-w-xl opacity-70">Each service has its own page explaining what it is, the problems it solves, what we deliver and relevant examples.</p>
          <ServiceSearch
            depts={departments.map((d) => ({ slug: d.slug, label: d.shortName, number: d.number }))}
            items={departments.flatMap((d) => d.services.map((s) => ({ name: s.name, summary: s.summary, href: `/services/${d.slug}/${s.slug}`, dept: d.slug, deptNumber: d.number, accent: d.theme.accent }))).sort((a, b) => a.name.localeCompare(b.name))}
          />
        </div>
      </section>
      <AnswerCards
        eyebrow="Choosing a service"
        title="What services does Jaslinda Agency offer?"
        items={[
          { question: "How many services does Jaslinda offer?", answer: "245 individual services across 10 departments, each with its own page explaining what it is, the problems it solves, what we deliver and relevant examples." },
          { question: "Can I hire Jaslinda for just one service?", answer: "Yes. Start with a single service, or combine departments when a problem spans design, content, marketing and automation — the team shares one brief either way.", href: "/contact", linkLabel: "Start a project" },
          { question: "Where do I see examples?", answer: "7 real client projects lead the portfolio with live-site links. Concepts, demonstrations and samples are labelled separately as not client work, and many service pages include a finished sample deliverable.", href: "/work", linkLabel: "See real client work" },
          { question: "Not sure which service fits?", answer: "Describe the outcome you need in a project enquiry, or ask Jas, the assistant on this site. We will point you to the right department before any commitment.", href: "/contact", linkLabel: "Ask about a project" },
        ]}
      />
      <FaqSection faqs={servicesFaqs} eyebrow="Questions, answered directly" title="Frequently asked questions" />
      <FinalCTA />
    </>
  );
}
