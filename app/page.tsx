import Link from "next/link";
import { HomepageHero, type HeroProject } from "@/components/home/HeroSamples";
import DepartmentTour from "@/components/home/DepartmentTour";
import HorizontalWork from "@/components/home/HorizontalWork";
import HeatingOffer from "@/components/home/HeatingOffer";
import Approach from "@/components/home/Approach";
import BuildYours from "@/components/home/BuildYours";
import { asset } from "@/lib/base";
import Orb from "@/components/ui/Orb";
import FinalCTA from "@/components/ui/FinalCTA";
import TeamGrid from "@/components/ui/TeamGrid";
import Magnetic from "@/components/motion/Magnetic";
import { getCategories, getDepartments, getProjects, getSite, getTeam, typeLabel } from "@/lib/content";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { AnswerCards, FaqSection } from "@/components/seo/FaqSection";
import { generalFaqs } from "@/lib/faq";
import { itemListSchema, pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Websites, AI Automation, Video, Branding & SEO Studio",
  description: "Jaslinda Agency is a creative technology studio with 10 departments and 245 services: websites, AI agents and automation, video, branding, marketing, e-commerce, publishing, virtual assistance and SEO. 8 real client projects shown first; samples labelled honestly.",
  path: "/",
});

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export default function Home() {
  const site = getSite();
  const departments = getDepartments();
  const categories = getCategories();
  const all = getProjects();
  // Real client work leads the shelf — all of it — then featured,
  // honestly labelled concepts/samples behind the shelf filter.
  const clientProjects = all.filter((p) => p.type === "client");
  const featured = [...clientProjects, ...all.filter((p) => p.type !== "client" && p.featured).slice(0, 6)];
  const heroProjects: HeroProject[] = clientProjects.map((p) => ({
    slug: p.slug,
    title: p.title,
    sector: p.subtitle.split("·")[0].trim(),
    image: p.images[0],
    mobileImage: p.images[1],
  }));
  // Short chip labels for every department, in a visitor-friendly order.
  const chipLabels: Record<string, string> = {
    "web-design-technology": "Websites",
    "ai-automation": "AI agents & automation",
    "video-production": "Video",
    "creative-design-branding": "Branding",
    "digital-marketing": "Social & marketing",
    ecommerce: "E-commerce",
    "publishing-writing": "Publishing & editing",
    "seo-strategy": "SEO & strategy",
    "virtual-assistance": "Virtual assistance",
    "travel-hospitality": "Travel & hospitality",
  };
  const heroServices = Object.keys(chipLabels)
    .filter((slug) => departments.some((d) => d.slug === slug))
    .map((slug) => ({ label: chipLabels[slug], href: `/services/${slug}` }));
  const team = getTeam();
  const bySlug = (s: string) => departments.find((d) => d.slug === s)!;
  const [d1, d2, d3] = [bySlug("web-design-technology"), bySlug("creative-design-branding"), bySlug("publishing-writing")];

  const aiDemos = [
    { k: "Chatbot", t: "An assistant that knows our services", href: "/ai-innovation#chat" },
    { k: "Workflow", t: "Lead-to-booking automation, live", href: "/ai-innovation#workflow" },
    { k: "AI UGC", t: "Script & storyboard generator", href: "/ai-innovation#ugc" },
    { k: "Avatars & video", t: "AI presenters, voice and motion", href: "/services/ai-automation/ai-avatar-development" },
    { k: "Product imagery", t: "AI product photography", href: "/services/ai-automation/ai-product-photography" },
    { k: "Agents", t: "Task-focused agents with guardrails", href: "/services/ai-automation/ai-agent-development" },
  ];

  return (
    <>
      <JsonLd data={[
        webPageSchema({ path: "/", name: "Jaslinda Agency — creative technology studio", description: site.description }),
        itemListSchema("Jaslinda Agency departments", departments.map((d) => ({ name: d.name, path: `/services/${d.slug}`, description: d.tagline }))),
      ]} />
      <HomepageHero
        projects={heroProjects}
        video={site.hero.video}
        eyebrow={site.hero.eyebrow}
        statement={site.hero.statement}
        services={heroServices}
        clientCount={clientProjects.length}
        sampleCount={all.length - clientProjects.length}
      />

      {/* Introduction */}
      <section id="intro" className="section-pad relative overflow-hidden bg-paper-2 text-ink">
        <div className="wrap relative">
          <div className="grid grid-cols-12 gap-x-6 gap-y-8">
            <div className="col-span-12 md:col-span-3">
              <Eyebrow>{site.intro.kicker}</Eyebrow>
            </div>
            <h2 data-split className="display col-span-12 text-[clamp(2rem,4vw,3.75rem)] leading-[1.02] md:col-span-9">
              {site.intro.statement}
            </h2>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="grid items-start gap-5 sm:grid-cols-3 lg:col-span-7" data-stagger>
              {[d1, d2, d3].map((d, i) => (
                <figure
                  key={d.slug}
                  className="overflow-hidden rounded-[14px] border border-ink/10 bg-paper-2 shadow-[0_30px_60px_-40px_rgba(10,10,10,.45)]"
                >
                  <span aria-hidden className="block h-1 bg-ink" />
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                    <div data-parallax={[6, 14, 10][i]} className="absolute -inset-[6%]">
                      <img src={asset(`/media/intro/${["developers", "designers", "writers"][i]}.jpg`)} alt={["A client website on a laptop", "A designer at work", "An open book"][i]} loading="lazy" decoding="async" width={900} height={1100} className="h-full w-full object-cover" />
                    </div>
                  </div>
                  <figcaption className="mono flex items-center gap-2 px-3 py-3 text-ink/70">
                    <span aria-hidden className="h-2 w-2 shrink-0 rounded-[2px] bg-ink" />
                    {["Developers", "Designers", "Writers"][i]} · {d.shortName}
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="flex flex-col justify-end gap-8 lg:col-span-4 lg:col-start-9">
              <p data-reveal="fade" className="text-lg leading-relaxed text-ink/70">{site.intro.body}</p>
              <ul className="grid grid-cols-2 gap-3" data-stagger>
                {[[String(clientProjects.length), "real client projects"], [String(all.length - clientProjects.length), "labelled samples & concepts"], ["1", "shared brief"], ["1", "design standard"]].map(([n, l], i) => (
                  <li key={l} className="rounded-[14px] border border-ink/10 bg-sand p-5">
                    <span className="display flex items-baseline gap-2 text-4xl leading-none">
                      {n}
                      <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-[2px] ${["bg-ink", "bg-ink/60", "bg-ink/35", "bg-ink/20"][i % 4]}`} />
                    </span>
                    <span className="mt-2 block text-sm leading-snug text-ink/60">{l}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about" className="btn btn-ghost w-fit">About the agency <span className="arrow">→</span></Link>
            </div>
          </div>
        </div>

        <div aria-hidden className="mt-14 overflow-hidden border-y-2 border-ink py-5">
          <div className="marquee" style={{ ["--dur" as string]: "70s" }}>
            {Array.from({ length: 2 }, (_, k) => (
              <span key={k} className="flex shrink-0 items-center">
                {categories.map((c, i) => (
                  <span key={c.slug + k} className="display flex items-center pr-8 text-[clamp(1.9rem,3.6vw,3.25rem)] leading-none">
                    {c.label}
                    <span aria-hidden className="ml-8 inline-block h-3 w-3 shrink-0 rounded-[2px] bg-ink" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* What we do — the department tour */}
      <section aria-label="What we do — tour the ten departments" className="relative">
        <div className="ruled bg-paper pt-[var(--section-y)] text-ink">
          <div className="wrap relative pb-14">
            <div className="grid grid-cols-12 items-end gap-6">
              <div className="col-span-12 md:col-span-8">
                <Eyebrow>What we do</Eyebrow>
                <h2 data-split className="display mt-6 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0]">
                  Ten departments. <span className="accent-word">One studio.</span>
                </h2>
              </div>
              <p data-reveal="fade" className="col-span-12 max-w-md leading-relaxed text-ink/65 md:col-span-4">
                Scroll through the studio, department by department. Each one is a specialist practice with its own
                team, tools and portfolio — and every one of them can draw on the others, so the parts arrive already
                working together.
              </p>
            </div>
          </div>
        </div>
        <DepartmentTour
          departments={departments.map((d) => ({
            slug: d.slug, number: d.number, name: d.name, shortName: d.shortName,
            tagline: d.tagline, intro: d.intro, count: d.services.length,
            top: d.services.slice(0, 4).map((s) => s.name),
          }))}
        />
      </section>

      {/* Missed-call texts for heating companies */}
      <HeatingOffer />

      {/* Featured projects — black */}
      <section className="env-ink ruled relative overflow-hidden section-pad">
        <HorizontalWork
          projects={featured.map((p) => ({
            slug: p.slug, title: p.title, subtitle: p.subtitle, summary: p.summary, art: p.art, type: p.type, url: p.url, images: p.images, video: p.video, videoVertical: p.videoVertical,
            typeLabel: typeLabel[p.type], category: categories.find((c) => c.slug === p.categories[0])?.label ?? "",
          }))}
        />
      </section>

      {/* Start with what you need */}
      <section className="relative overflow-hidden bg-sand section-pad text-ink" aria-label="Start with what you need">
        <div className="wrap relative">
          <BuildYours
            budgets={site.budgets}
            timelines={site.timelines}
            email={site.contact.email}
            whatsapp={site.contact.whatsapp}
            departments={departments.map((d) => ({
              slug: d.slug,
              shortName: d.shortName,
              label: chipLabels[d.slug] ?? d.shortName,
              count: d.services.length,
            }))}
          />
        </div>
      </section>

      {/* AI & innovation — black */}
      <section className="env-ink ruled relative overflow-hidden section-pad">
        <div className="wrap relative grid grid-cols-12 items-center gap-y-10">
          <div className="relative col-span-12 md:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[14px] border border-paper/10 bg-ink-2 lg:aspect-square">
              <Orb className="absolute inset-0" />
              <span className="mono absolute bottom-5 left-5 flex items-center gap-2.5 text-paper/80">
                <span aria-hidden className="h-2 w-2 rounded-[2px] bg-paper" />
                Move your pointer — it listens.
              </span>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 md:pl-12">
            <Eyebrow>AI &amp; Innovation</Eyebrow>
            <h2 data-split className="display mt-6 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0]">
              Intelligence, <span className="accent-word">applied.</span>
            </h2>
            <p data-reveal="fade" className="mt-6 max-w-lg text-lg leading-relaxed text-paper/75">
              We build assistants, agents, automated workflows and generative media pipelines — and we show them working. Try the demos rather than reading about them.
            </p>
            <ul className="mt-10 border-t border-paper/15" data-stagger>
              {aiDemos.map((d) => (
                <li key={d.k} className="border-b border-paper/15">
                  <Link href={d.href} className="group flex items-center justify-between gap-4 py-4">
                    <span className="flex min-w-0 items-baseline gap-4">
                      <span className="mono w-28 shrink-0 text-paper/60">{d.k}</span>
                      <span className="text-lg leading-snug">{d.t}</span>
                    </span>
                    <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] border border-paper/25 transition-all duration-500 group-hover:border-paper group-hover:bg-paper group-hover:text-ink motion-reduce:transition-none">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Magnetic className="mt-10">
              <Link href="/ai-innovation" className="btn btn-solid">
                Enter the AI lab <span className="arrow">→</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="ruled relative overflow-hidden bg-paper section-pad text-ink">
        <div className="wrap relative"><Approach steps={site.approach} /></div>
      </section>

      {/* Team */}
      <section className="relative overflow-hidden bg-paper-2 section-pad text-ink">
        <div className="wrap relative">
          <div className="mb-10 grid grid-cols-12 items-end gap-6">
            <div className="col-span-12 md:col-span-7">
              <Eyebrow>The people</Eyebrow>
              <h2 data-split className="display mt-6 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0]">
                Specialists who <span className="accent-word">share a brief.</span>
              </h2>
            </div>
            <div className="col-span-12 md:col-span-5">
              <p data-reveal="fade" className="max-w-md leading-relaxed text-ink/65">
                Designers, developers, editors, writers, marketers, automation engineers, researchers and assistants — organised by department, collaborating on every project.
              </p>
              <Link href="/team" className="btn btn-ghost mt-6">Meet the team <span className="arrow">→</span></Link>
            </div>
          </div>
          <TeamGrid members={team} departments={departments} limit={team.length ? 8 : 10} />
        </div>
      </section>

      {/* Answers & questions */}
      <AnswerCards
        eyebrow="Jaslinda Agency, in short"
        title="What is Jaslinda Agency?"
        items={[
          { question: "What is Jaslinda Agency?", answer: "A creative technology studio with 10 departments and 245 services under one brief — so a website, its branding, content, marketing and automation are designed to work together instead of being split across disconnected freelancers." },
          { question: "What services does Jaslinda offer?", answer: "Websites and e-commerce, AI agents and automation, video and social content, branding, digital marketing and SEO, publishing and book editing, virtual assistance, and travel and hospitality support.", href: "/services", linkLabel: "Browse all 245 services" },
          { question: "Who is Jaslinda for?", answer: "Service businesses and growing brands that need more than one digital discipline done well — a clear offer, an easy booking or enquiry path, and follow-up systems behind it." },
          { question: "How does working with Jaslinda start?", answer: "With a project enquiry describing what you need. We review what exists, agree scope and priorities in writing, then create, develop, refine and deliver with review points you can respond to.", href: "/contact", linkLabel: "Start a project" },
        ]}
      />
      <FaqSection faqs={generalFaqs.slice(4)} eyebrow="Questions, answered directly" title="Frequently asked questions" />
      <FinalCTA headline={site.cta.headline} button={site.cta.button} />
    </>
  );
}
