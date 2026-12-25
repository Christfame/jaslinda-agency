import type { Metadata } from "next";
import Link from "next/link";
import Orb from "@/components/ui/Orb";
import ChatDemo from "@/components/demos/ChatDemo";
import WorkflowDemo from "@/components/demos/WorkflowDemo";
import UGCDemo from "@/components/demos/UGCDemo";
import ChannelDemo from "@/components/demos/ChannelDemo";
import ProjectMedia from "@/components/ui/ProjectMedia";
import TypeBadge from "@/components/ui/TypeBadge";
import FinalCTA from "@/components/ui/FinalCTA";
import { serviceKB } from "@/components/demos/Demo";
import { getDepartment, getProject } from "@/lib/content";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { ORG_ID, absoluteUrl, itemListSchema, pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI & Innovation — AI Agents, Chatbots & Automation Demos",
  description: "Working demonstrations from Jaslinda Agency: AI assistants and chatbots, task-focused AI agents, workflow automation, AI UGC, AI video, avatars, voice and AI product photography — with human approval and disclosure by default.",
  path: "/ai-innovation",
  image: "/media/dept/ai-automation.jpg",
  imageAlt: "Jaslinda Agency AI and automation work",
});

export default function AIPage() {
  const ai = getDepartment("ai-automation")!;
  const ugc = getProject("glow-serum-ai-ugc-ad");
  const capabilities = [
    { t: "AI assistants & chatbots", s: "ai-chatbot-development", b: "Answers from your approved content, with human hand-off." },
    { t: "Agents", s: "ai-agent-development", b: "Task-focused agents that research, classify and draft within guardrails." },
    { t: "Workflow automation", s: "ai-workflow-automation", b: "Make, Zapier and n8n systems with AI at the judgement steps." },
    { t: "AI UGC", s: "ai-ugc-creation", b: "UGC-style ads with AI presenters, disclosed as AI." },
    { t: "AI video & animation", s: "ai-video-generation", b: "Generated footage, image-to-video and motion, edited by people." },
    { t: "Avatars & spokespeople", s: "ai-avatar-development", b: "Presenter-led explainers, onboarding and announcements." },
    { t: "Voice", s: "ai-voice-generation", b: "Voiceovers and voice agents — created with consent." },
    { t: "Product imagery", s: "ai-product-photography", b: "Studio-style product scenes from simple packshots." },
  ];
  return (
    <>
      <JsonLd data={[
        webPageSchema({ path: "/ai-innovation", name: "AI and innovation at Jaslinda Agency", description: "Working demonstrations of AI assistants, agents, automation, AI UGC and AI video." }),
        { "@type": "Service", "@id": `${absoluteUrl("/ai-innovation")}#service`, name: "AI agents, chatbots and automation", serviceType: "AI, Automation & Innovation", provider: { "@id": ORG_ID }, url: absoluteUrl("/services/ai-automation"), description: ai.intro },
        itemListSchema("AI capabilities", capabilities.map((c) => ({ name: c.t, path: `/services/${ai.slug}/${c.s}`, description: c.b }))),
      ]} />

      {/* Hero — navy blueprint; the orb lives in its own panel beside the
          text, never behind it */}
      <section className="blueprint relative overflow-hidden pb-[10vh] pt-[calc(var(--header-h)+10vh)]">
        <div className="wrap relative grid grid-cols-12 items-center gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <Breadcrumbs crumbs={[{ name: "AI & Innovation", path: "/ai-innovation" }]} className="mb-10" />
            <p className="eyebrow">
              <span aria-hidden className="dot" />
              <span className="num">{ai.number}</span> AI &amp; Innovation · Lab
            </p>
            <h1 className="display-serif mt-6 text-[clamp(3.2rem,8.5vw,8rem)] leading-[0.98]">
              Applied
              <span className="accent-word block">intelligence.</span>
            </h1>
            <p className="lede mt-8 max-w-xl text-mist/80">
              This is where we show — not claim — what AI can do for a business. Every demo on this page
              works in your browser right now.
            </p>
            <nav className="mt-10 flex flex-wrap gap-2" aria-label="Demos">
              {[["Chat assistant", "#chat"], ["Workflow", "#workflow"], ["AI UGC", "#ugc"], ["Channel pipeline", "#channel"]].map(([l, h]) => (
                <a
                  key={h}
                  href={h}
                  className="mono inline-flex items-center gap-2 rounded-full border border-mist/25 px-4 py-2.5 text-mist transition-colors hover:border-lime hover:bg-lime hover:text-navy motion-reduce:transition-none"
                >
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                  {l} ↓
                </a>
              ))}
            </nav>
          </div>
          <div className="relative col-span-12 lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-[28px] border border-mist/10 bg-navy-2 shadow-[0_36px_72px_-44px_rgba(0,0,0,.85)]">
              <Orb className="absolute inset-0" />
              <span className="mono absolute bottom-5 left-5 flex items-center gap-2.5 rounded-full bg-navy px-3.5 py-2 text-mist/85 ring-1 ring-mist/20">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                Move your pointer — it listens.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities — white band, mist cards */}
      <section className="bg-white py-[12vh] text-navy">
        <div className="wrap">
          <p className="eyebrow">
            <span aria-hidden className="dot" />
            <span className="num">01</span> Capabilities
          </p>
          <h2 className="display-serif mt-5 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0]">
            What we <span className="accent-word">build</span>
          </h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {capabilities.map((c, i) => (
              <li key={c.s}>
                <Link
                  href={`/services/${ai.slug}/${c.s}`}
                  className="group flex h-full flex-col gap-4 rounded-[24px] bg-mist p-7 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-28px_rgba(10,28,56,.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="display-serif flex items-baseline gap-2.5 text-4xl leading-none">
                    {String(i + 1).padStart(2, "0")}
                    <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${i % 2 ? "bg-blue" : "bg-lime ring-1 ring-navy/20"}`} />
                  </span>
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight">{c.t}</h3>
                  <p className="text-sm leading-relaxed text-slate">{c.b}</p>
                  <span aria-hidden className="mt-auto grid h-10 w-10 place-items-center rounded-full border border-navy/15 text-navy transition-all duration-500 group-hover:-rotate-45 group-hover:border-lime group-hover:bg-lime motion-reduce:transition-none">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Demo 01 — mist band; the demo carries its own dark panel */}
      <section className="bg-mist py-[10vh] text-navy">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow">
              <span aria-hidden className="dot" />
              <span className="num">02</span> Demo 01
            </p>
            <h2 className="display-serif mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
              A chatbot that knows the <span className="accent-word">catalogue.</span>
            </h2>
            <p className="mt-6 leading-relaxed text-slate">This assistant retrieves from all of our real service pages to point you to the right one. Production chatbots use the same pattern — retrieval over your approved content — with a language model for natural replies and a clear route to a human.</p>
          </div>
          <div className="col-span-12 lg:col-span-8"><ChatDemo kb={serviceKB()} id="chat" /></div>
        </div>
      </section>

      {/* Demo 02 — white band */}
      <section className="bg-white py-[10vh] text-navy">
        <div className="wrap">
          <p className="eyebrow">
            <span aria-hidden className="dot" />
            <span className="num">03</span> Demo 02
          </p>
          <h2 className="display-serif mt-5 max-w-3xl text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
            From enquiry to booked call — <span className="accent-word">with a human in the loop.</span>
          </h2>
          <p className="mb-10 mt-6 max-w-2xl leading-relaxed text-slate">Submit an enquiry and watch each step run: classification, extraction, CRM update, an approval gate for high-value leads, a drafted reply and a booking link.</p>
          <WorkflowDemo id="workflow" />
        </div>
      </section>

      {/* Demo 03 — mist band */}
      <section className="bg-mist py-[10vh] text-navy">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow">
              <span aria-hidden className="dot" />
              <span className="num">04</span> Demo 03
            </p>
            <h2 className="display-serif mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
              AI UGC, <span className="accent-word">planned properly.</span>
            </h2>
            <p className="mt-6 leading-relaxed text-slate">Good AI UGC starts with honest product benefits and tested hooks. Change the inputs to see the script and the vertical preview update.</p>
            <Link href="/services/ai-automation/ai-ugc-creation" className="btn btn-ghost mt-8">About AI UGC <span className="arrow">→</span></Link>
          </div>
          <div className="col-span-12 lg:col-span-8"><UGCDemo id="ugc" /></div>
        </div>
      </section>

      {/* Demo 04 — white band */}
      <section className="bg-white py-[10vh] text-navy">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:order-2 lg:col-span-8"><ChannelDemo id="channel" /></div>
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow">
              <span aria-hidden className="dot" />
              <span className="num">05</span> Demo 04
            </p>
            <h2 className="display-serif mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
              YouTube, as a <span className="accent-word">production system.</span>
            </h2>
            <p className="mt-6 leading-relaxed text-slate">One topic, seven stages, a consistent visual series. AI handles voice and visuals; people handle research, fact-checking and judgement.</p>
          </div>
        </div>
      </section>

      {/* Concept + pipeline — mist band, framed media, solid labels */}
      <section className="bg-mist py-[10vh] text-navy">
        <div className="wrap">
          <p className="eyebrow mb-10">
            <span aria-hidden className="dot" />
            <span className="num">06</span> In practice
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            {ugc && (
              <Link
                href={`/work/${ugc.slug}`}
                className="card group block p-2 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-24px_rgba(10,28,56,.32)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                data-cursor="View"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-navy">
                  <ProjectMedia p={ugc} alt={ugc.title} />
                  <TypeBadge type={ugc.type} className="absolute left-3 top-3" />
                </div>
                <div className="px-4 pb-4 pt-5">
                  <p className="mono flex items-center gap-2 text-slate">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime ring-1 ring-navy/20" />
                    UGC-style ad · stock footage + AI voice
                  </p>
                  <p className="display-serif mt-3 text-[1.9rem] leading-[1.08] text-navy transition-colors group-hover:text-blue">{ugc.title}</p>
                  <p className="mt-2 leading-relaxed text-slate">{ugc.summary}</p>
                </div>
              </Link>
            )}
            <div className="card p-7 md:p-8">
              <p className="mono mb-6 flex items-center gap-2 text-blue">
                <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-lime ring-1 ring-navy/20" />
                AI product photography · pipeline
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[["Packshot", "#12294D", "#EEF2F4"], ["Scene", "#2451E6", "#EEF2F4"], ["Variants", "#0A1C38", "#C8E64A"]].map(([l, bg, prod], i) => (
                  <div key={l}>
                    <div className="relative grid aspect-[3/4] place-items-center overflow-hidden rounded-2xl ring-1 ring-navy/10" style={{ background: i === 0 ? "#EEF2F4" : `linear-gradient(170deg, ${prod}, ${bg})` }}>
                      {i > 0 && <div className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: bg, opacity: 0.55 }} />}
                      <div className="relative h-[44%] w-[24%] rounded-b-md rounded-t-[30%]" style={{ background: i === 2 ? "#2451E6" : "#0A1C38" }}>
                        <div className="mx-auto mt-[18%] h-[14%] w-[60%] rounded-sm bg-white/85" />
                      </div>
                    </div>
                    <p className="mono mt-2.5 text-[0.62rem] text-slate">
                      <span className="text-blue">0{i + 1}</span> {l}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-slate">Illustrative pipeline. Real product imagery keeps the actual product accurate — generated scenes never alter what the customer receives.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Responsible AI — navy band */}
      <section className="blueprint relative overflow-hidden py-[12vh]">
        <div className="wrap relative grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 md:col-span-5">
            <p className="eyebrow">
              <span aria-hidden className="dot" />
              <span className="num">07</span> Principles
            </p>
            <h2 className="display-serif mt-5 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02]">
              How we use AI <span className="accent-word">responsibly</span>
            </h2>
          </div>
          <ul className="col-span-12 grid gap-5 sm:grid-cols-2 md:col-span-7" data-stagger>
            {[
              ["Humans approve what matters", "Anything that commits money, makes promises or touches sensitive data passes a person."],
              ["Disclosure by default", "AI presenters and AI-generated people are labelled. They never pose as real customers."],
              ["Your data stays yours", "We choose tools and settings that respect your data, and document where it flows."],
              ["No inflated promises", "We don't guarantee rankings, bookings or revenue. We measure, and we report honestly."],
            ].map(([t, b], i) => (
              <li key={t} className="rounded-[24px] border border-mist/10 bg-navy-2 p-7">
                <span className="display-serif flex items-baseline gap-2.5 text-4xl leading-none">
                  0{i + 1}
                  <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${i % 2 ? "bg-blue" : "bg-lime"}`} />
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{t}</h3>
                <p className="mt-2 leading-relaxed text-mist/75">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA headline="Curious what AI could take off your plate? Let's map it together." button="Book a discovery chat" />
    </>
  );
}
