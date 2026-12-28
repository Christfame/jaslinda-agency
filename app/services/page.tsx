import type { Metadata } from "next";
import Link from "next/link";
import DeptMedia from "@/components/ui/DeptMedia";
import ServiceSearch from "@/components/ui/ServiceSearch";
import HeatingOffer from "@/components/home/HeatingOffer";
import FinalCTA from "@/components/ui/FinalCTA";
import { getDepartments } from "@/lib/content";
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

      {/* Hero — paper, display headline visible without any reveal animation */}
      <section className="env-paper relative overflow-hidden pb-[8vh] pt-[calc(var(--header-h)+10vh)]">
        <div className="wrap relative">
          <Breadcrumbs crumbs={[{ name: "Services", path: "/services" }]} className="mb-8" />
          <p className="eyebrow">
            Services — {departments.length} departments · {total} services
          </p>
          <h1 className="display mt-6 text-[clamp(3.4rem,9vw,8rem)] leading-[0.98]">
            Capabilities<span aria-hidden className="text-stone">.</span>
          </h1>
          <p className="lede mt-8 max-w-3xl text-ink/75">
            Every department is its own practice. Choose one to explore — or search everything we do below.
          </p>
          <div aria-hidden className="mt-10 h-[3px] bg-ink" />
        </div>
      </section>

      {/* Departments — white cards on paper; media framed beside the text,
          never behind it. Monochrome throughout: black, white and grey. */}
      <section className="bg-paper pb-[12vh]">
        <ul className="wrap grid gap-5 md:grid-cols-2" data-stagger>
          {departments.map((d, i) => {
            const wide = i % 5 === 0;
            return (
              <li key={d.slug} className={wide ? "md:col-span-2" : ""}>
                <Link
                  href={`/services/${d.slug}`}
                  className="card group flex h-full flex-col gap-6 p-2 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-24px_rgba(0,0,0,.32)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:flex-row"
                  data-cursor="Enter"
                >
                  <div className={`flex flex-1 flex-col px-5 py-5 md:px-7 md:py-6 ${wide ? "sm:max-w-xl" : ""}`}>
                    <span className="mono flex items-center gap-2 text-stone">
                      <span aria-hidden className="h-2 w-2 shrink-0 bg-ink" />
                      <span className="text-ink">{d.number}</span> — {d.services.length} services
                    </span>
                    <h2 className={`display mt-4 leading-[1.02] text-ink ${wide ? "text-[clamp(2.4rem,4.5vw,4rem)]" : "text-[clamp(2rem,3vw,2.9rem)]"}`}>
                      {d.name}
                    </h2>
                    <p className="mt-3 text-xl font-medium leading-snug tracking-tight text-ink/75 md:text-2xl">{d.tagline}</p>
                    <p className="mt-auto pt-8 text-sm leading-relaxed text-stone">
                      {d.services.slice(0, 5).map((s) => s.name).join(" · ")} …
                    </p>
                    <span className="mono mt-5 inline-flex items-center gap-2 text-ink">
                      Explore {d.shortName}
                      <span aria-hidden className="grid h-8 w-8 place-items-center border border-ink/15 text-ink transition-all duration-500 group-hover:-rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-paper motion-reduce:transition-none">→</span>
                    </span>
                  </div>
                  <div className={`relative shrink-0 overflow-hidden bg-ink ${wide ? "aspect-[16/10] sm:aspect-auto sm:w-[42%]" : "aspect-[16/10] sm:aspect-auto sm:w-[38%]"}`}>
                    <DeptMedia
                      slug={d.slug}
                      className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Missed-call texts for heating companies */}
      <HeatingOffer className="bg-sand" />

      {/* Every service A–Z — paper-2 band; each result labelled with its
          department so same-named services stay unambiguous. */}
      <section className="bg-paper-2 py-[12vh] text-ink">
        <div className="wrap">
          <p className="eyebrow">
            The full catalogue
          </p>
          <h2 className="display mt-6 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0]">
            Every service, <span className="accent-word">A–Z.</span>
          </h2>
          <p className="mb-10 mt-5 max-w-2xl leading-relaxed text-stone">
            Each service has its own page explaining what it is, the problems it solves, what we deliver and
            relevant examples. A few services are offered by more than one department — the department label
            beside each one shows which team delivers it.
          </p>
          <ServiceSearch
            depts={departments.map((d) => ({ slug: d.slug, label: d.shortName, number: d.number, accent: "#111111" }))}
            items={departments
              .flatMap((d) =>
                d.services.map((s) => ({
                  name: s.name,
                  summary: s.summary,
                  href: `/services/${d.slug}/${s.slug}`,
                  dept: d.slug,
                  deptLabel: d.shortName,
                  deptNumber: d.number,
                  accent: "#111111",
                })),
              )
              .sort((a, b) => a.name.localeCompare(b.name))}
          />
        </div>
      </section>
      <AnswerCards
        eyebrow="Choosing a service"
        title="What services does Jaslinda Agency offer?"
        items={[
          { question: "How many services does Jaslinda offer?", answer: "245 individual services across 10 departments, each with its own page explaining what it is, the problems it solves, what we deliver and relevant examples." },
          { question: "Can I hire Jaslinda for just one service?", answer: "Yes. Start with a single service, or combine departments when a problem spans design, content, marketing and automation — the team shares one brief either way.", href: "/contact", linkLabel: "Start a project" },
          { question: "Where do I see examples?", answer: "8 real client projects lead the portfolio with live-site links. Concepts, demonstrations and samples are labelled separately as not client work, and many service pages include a finished sample deliverable.", href: "/work", linkLabel: "See real client work" },
          { question: "Not sure which service fits?", answer: "Describe the outcome you need in a project enquiry, or ask Jas, the assistant on this site. We will point you to the right department before any commitment.", href: "/contact", linkLabel: "Ask about a project" },
        ]}
      />
      <FaqSection faqs={servicesFaqs} eyebrow="Questions, answered directly" title="Frequently asked questions" />
      <FinalCTA />
    </>
  );
}
