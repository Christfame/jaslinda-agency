import Link from "next/link";
import { HomepageHero, type HeroProject } from "@/components/home/HeroSamples";
import DepartmentIndex from "@/components/home/DepartmentIndex";
import HorizontalWork from "@/components/home/HorizontalWork";
import Approach from "@/components/home/Approach";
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
  description: "Jaslinda Agency is a creative technology studio with 10 departments and 245 services: websites, AI agents and automation, video, branding, marketing, e-commerce, publishing, virtual assistance and SEO. 7 real client projects shown first; samples labelled honestly.",
  path: "/",
});

export default function Home() {
  const site = getSite();
  const departments = getDepartments();
  const categories = getCategories();
  const all = getProjects();
  // Real client work leads the rail — all of it — then two labelled concepts
  // from other departments.
  const clientProjects = all.filter((p) => p.type === "client");
  const featured = [...clientProjects, ...all.filter((p) => p.type !== "client" && p.featured && !p.departments.includes("web-design-technology")).slice(0, 2)];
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
    .map((slug) => ({ label: chipLabels[slug], href: `/services/${slug}`, accent: departments.find((d) => d.slug === slug)!.theme.accent }));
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

      {/* 2 · Introduction */}
      <section id="intro" className="env-paper relative overflow-hidden pb-[6vh] pt-[10vh]" style={{ ["--accent" as string]: "#F2471B", ["--fg" as string]: "#0D0C0A", ["--bg" as string]: "#EFE9DF", background: "linear-gradient(160deg, #F6EEE6 0%, #EFE9DF 45%, #F3ECDD 100%)" }}>
        <div aria-hidden className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#E23B6B]/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -left-32 bottom-1/4 h-80 w-80 rounded-full bg-[#F4C06A]/20 blur-3xl" />
        <div className="wrap relative grid grid-cols-12 gap-x-6 gap-y-14">
          <p className="mono col-span-12 text-[#B81F52] md:col-span-3">{site.intro.kicker}</p>
          <h2 data-split className="col-span-12 text-[clamp(1.9rem,3.8vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.025em] md:col-span-9">{site.intro.statement}</h2>
          <div className="relative col-span-12 h-[60vh] min-h-[420px] md:col-span-7">
            {[d1, d2, d3].map((d, i) => (
              <div
                key={d.slug}
                className="absolute overflow-hidden rounded-[20px] shadow-[0_40px_80px_-40px_rgba(0,0,0,.5)]"
                style={{ background: d.theme.bg, color: d.theme.fg, width: ["58%", "46%", "40%"][i], aspectRatio: ["4/5", "1/1", "3/4"][i], left: ["0%", "48%", "22%"][i], top: ["0%", "14%", "46%"][i], zIndex: i === 2 ? 3 : i }}
              >
                <div data-parallax={[6, 14, 10][i]} className="absolute -inset-[6%]">
                  <img src={asset(`/media/intro/${["developers", "designers", "writers"][i]}.jpg`)} alt={["A client website on a laptop", "A designer at work", "An open book"][i]} loading="lazy" decoding="async" width={900} height={1100} className="h-full w-full object-cover" />
                </div>
                <span className={`mono absolute rounded-full border-l-4 bg-ink/75 px-3 py-1.5 text-paper backdrop-blur ${["left-3 top-3", "right-3 top-3", "bottom-3 left-3"][i]}`} style={{ borderLeftColor: d.theme.accent }}>{["Developers", "Designers", "Writers"][i]} · {d.shortName}</span>
              </div>
            ))}
          </div>
          <div className="col-span-12 flex flex-col justify-end gap-8 md:col-span-4 md:col-start-9">
            <p data-reveal="fade" className="lede">{site.intro.body}</p>
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink/15 bg-ink/15 text-sm" data-stagger>
              {[[String(clientProjects.length), "real client projects", "#C9330D"], [String(all.length - clientProjects.length), "labelled samples & concepts", "#1F6B4A"], ["1", "shared brief", "#B81F52"], ["1", "design standard", "#2F4BD7"]].map(([n, l, c]) => (
                <li key={l} className="border-t-4 bg-paper p-4" style={{ borderTopColor: c }}><span className="display block text-4xl" style={{ color: c }}>{n}</span><span className="opacity-65">{l}</span></li>
              ))}
            </ul>
            <Link href="/about" className="btn btn-ghost w-fit">About the agency <span className="arrow">→</span></Link>
          </div>
        </div>
        <div aria-hidden className="mt-[12vh] overflow-hidden border-y border-ink/15 py-5">
          <div className="marquee" style={{ ["--dur" as string]: "70s" }}>
            {Array.from({ length: 2 }, (_, k) => (
              <span key={k} className="flex shrink-0 items-center">
                {categories.map((c, i) => <span key={c.slug + k} className="display-cond flex items-center pr-8 text-[clamp(2rem,4vw,3.6rem)]">{c.label}<span className="ml-8" style={{ color: ["#F2471B", "#E23B6B", "#2F6FED", "#1F6B4A", "#B81F52", "#8A5A00"][i % 6] }}>✺</span></span>)}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · What we do */}
      <section className="relative overflow-hidden py-[14vh] text-paper" style={{ background: "linear-gradient(150deg, #0D0C0A 0%, #10131F 55%, #0E2A2B 115%)" }}>
        <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#2B3BFF]/15 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#E23B6B]/10 blur-3xl" />
        <div className="wrap relative">
          <div className="mb-14 grid grid-cols-12 items-end gap-6">
            <div className="col-span-12 md:col-span-8">
              <p className="mono mb-6 text-[#7CF2C4]">What we do</p>
              <h2 data-split className="display fs-xl">Ten departments.<br /><span className="serif-i text-gradient-light font-normal tracking-normal">One</span> studio.</h2>
            </div>
            <p data-reveal="fade" className="col-span-12 max-w-md text-paper/70 md:col-span-4">Each department is a specialist practice with its own team, tools and portfolio — and every one of them can draw on the others.</p>
          </div>
          <DepartmentIndex
            departments={departments.map((d) => ({ slug: d.slug, number: d.number, name: d.name, shortName: d.shortName, tagline: d.tagline, theme: d.theme, motif: d.motif, count: d.services.length, top: d.services.slice(0, 4).map((s) => s.name) }))}
          />
        </div>
      </section>

      {/* 4 · Featured projects */}
      <section className="border-t border-paper/10 py-[8vh] text-paper min-[900px]:py-0" style={{ background: "linear-gradient(140deg, #130B09 0%, #1C1016 52%, #0D0C0A 100%)" }}>
        <HorizontalWork
          projects={featured.map((p) => ({
            slug: p.slug, title: p.title, subtitle: p.subtitle, summary: p.summary, art: p.art, type: p.type, url: p.url, images: p.images, video: p.video, videoVertical: p.videoVertical,
            typeLabel: typeLabel[p.type], category: categories.find((c) => c.slug === p.categories[0])?.label ?? "",
          }))}
        />
      </section>

      {/* 5 · AI & innovation */}
      <section className="relative overflow-hidden py-[14vh]" style={{ background: "linear-gradient(145deg, #0A0F1C 0%, #0D1230 55%, #0E2A2B 115%)", color: "#E7ECF5", ["--accent" as string]: "#7CF2C4", ["--fg" as string]: "#E7ECF5", ["--bg" as string]: "#0A0F1C" }}>
        <div aria-hidden className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#2B3BFF]/25 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#E23B6B]/15 blur-3xl" />
        <div className="wrap relative grid grid-cols-12 items-center gap-y-10">
          <div className="relative col-span-12 aspect-square md:col-span-6">
            <Orb className="absolute inset-0" />
            <span className="mono absolute bottom-4 left-0 text-[#7CF2C4]">Move your pointer — it listens.</span>
          </div>
          <div className="col-span-12 md:col-span-6 md:pl-8">
            <p className="mono mb-6 text-[#7CF2C4]">AI & Innovation</p>
            <h2 data-split className="display fs-xl">Intelligence,<br /><span className="serif-i text-gradient-light font-normal tracking-normal">applied.</span></h2>
            <p data-reveal="fade" className="lede mt-6 max-w-lg opacity-80">We build assistants, agents, automated workflows and generative media pipelines — and we show them working. Try the demos rather than reading about them.</p>
            <ul className="mt-10 border-t border-white/15" data-stagger>
              {aiDemos.map((d, i) => (
                <li key={d.k} className="border-b border-white/15">
                  <Link href={d.href} className="group flex items-center justify-between gap-4 py-4">
                    <span className="flex items-baseline gap-4"><span className="mono w-28 shrink-0" style={{ color: ["#7CF2C4", "#8FB4FF", "#FF8FB4", "#F4C06A", "#C6F432", "#FF8A3D"][i % 6] }}>{d.k}</span><span className="text-lg">{d.t}</span></span>
                    <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Magnetic className="mt-10"><Link href="/ai-innovation" className="btn btn-solid">Enter the AI lab <span className="arrow">→</span></Link></Magnetic>
          </div>
        </div>
      </section>

      {/* 6 · Approach */}
      <section className="env-paper relative overflow-hidden py-[14vh]" style={{ ["--accent" as string]: "#F2471B", ["--fg" as string]: "#0D0C0A", ["--bg" as string]: "#EFE9DF", background: "linear-gradient(155deg, #E6ECE4 0%, #EFE9DF 52%, #E6E8EC 100%)" }}>
        <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#C6F432]/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#2F6FED]/10 blur-3xl" />
        <div className="wrap relative"><Approach steps={site.approach} /></div>
      </section>

      {/* 7 · Team */}
      <section className="relative overflow-hidden py-[14vh] text-paper" style={{ background: "linear-gradient(150deg, #0D0C0A 0%, #0E2A2B 60%, #10131F 110%)" }}>
        <div aria-hidden className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#F4C06A]/12 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#7CF2C4]/12 blur-3xl" />
        <div className="wrap relative">
          <div className="mb-14 grid grid-cols-12 items-end gap-6">
            <div className="col-span-12 md:col-span-7">
              <p className="mono mb-6 text-[#F4C06A]">The people</p>
              <h2 data-split className="display fs-xl">Specialists who<br /><span className="serif-i text-gradient-warm font-normal tracking-normal">share a brief.</span></h2>
            </div>
            <div className="col-span-12 md:col-span-5">
              <p data-reveal="fade" className="text-paper/70">Designers, developers, editors, writers, marketers, automation engineers, researchers and assistants — organised by department, collaborating on every project.</p>
              <Link href="/team" className="btn btn-ghost mt-6">Meet the team <span className="arrow">→</span></Link>
            </div>
          </div>
          <TeamGrid members={team} departments={departments} limit={team.length ? 8 : 10} />
        </div>
      </section>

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
