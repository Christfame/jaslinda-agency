import type { Metadata } from "next";
import Link from "next/link";
import SiteLink from "@/components/ui/SiteLink";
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

      {/* Hero — black band; the orb lives in its own panel beside the
          text, never behind it */}
      <section className="env-ink relative overflow-hidden pb-[10vh] pt-[calc(var(--header-h)+10vh)]">
        <div className="wrap relative grid grid-cols-12 items-center gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <Breadcrumbs crumbs={[{ name: "AI & Innovation", path: "/ai-innovation" }]} className="mb-10" />
            <p className="eyebrow">
              {ai.number} — AI &amp; Innovation · Lab
            </p>
            <h1 className="display mt-6 text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.98]">
              Applied
              <span className="accent-word block">intelligence.</span>
            </h1>
            <p className="lede mt-8 max-w-xl text-paper/80">
              This is where we show — not claim — what AI can do for a business. Every demo on this page
              works in your browser right now.
            </p>
            <nav className="mt-10 flex flex-wrap gap-2" aria-label="Demos">
              {[["Chat assistant", "#chat"], ["Workflow", "#workflow"], ["AI UGC", "#ugc"], ["Channel pipeline", "#channel"]].map(([l, h]) => (
                <a
                  key={h}
                  href={h}
                  className="mono group inline-flex items-center gap-2 border border-paper/25 px-4 py-2.5 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink motion-reduce:transition-none"
                >
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-paper transition-colors group-hover:bg-ink motion-reduce:transition-none" />
                  {l} ↓
                </a>
              ))}
            </nav>
          </div>
          <div className="relative col-span-12 lg:col-span-5">
            <div className="relative aspect-square overflow-hidden border border-paper/10 bg-ink-2 shadow-[0_36px_72px_-44px_rgba(0,0,0,.85)]">
              <Orb className="absolute inset-0" />
              <span className="mono absolute bottom-5 left-5 flex items-center gap-2.5 bg-ink px-3.5 py-2 text-paper/85 ring-1 ring-paper/20">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-paper" />
                Move your pointer — it listens.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities — paper-2 band, paper cards */}
      <section className="bg-paper-2 py-[12vh] text-ink">
        <div className="wrap">
          <p className="eyebrow">
            Capabilities
          </p>
          <h2 className="display mt-5 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0]">
            What we <span className="accent-word">build</span>
          </h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {capabilities.map((c, i) => (
              <li key={c.s}>
                <Link
                  href={`/services/${ai.slug}/${c.s}`}
                  className="group flex h-full flex-col gap-4 bg-paper p-7 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-28px_rgba(0,0,0,.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="display flex items-baseline gap-2.5 text-4xl leading-none">
                    {String(i + 1).padStart(2, "0")}
                    <span aria-hidden className={`h-2 w-2 shrink-0 ${i % 2 ? "bg-ink" : "bg-stone"}`} />
                  </span>
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight">{c.t}</h3>
                  <p className="text-sm leading-relaxed text-stone">{c.b}</p>
                  <span aria-hidden className="mt-auto grid h-10 w-10 place-items-center border border-ink/15 text-ink transition-all duration-500 group-hover:-rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-paper motion-reduce:transition-none">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Demo 01 — paper band; the demo carries its own dark panel */}
      <section className="bg-paper py-[10vh] text-ink">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow">
              Demo 01
            </p>
            <h2 className="display mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
              A chatbot that knows the <span className="accent-word">catalogue.</span>
            </h2>
            <p className="mt-6 leading-relaxed text-stone">This assistant retrieves from all of our real service pages to point you to the right one. Production chatbots use the same pattern — retrieval over your approved content — with a language model for natural replies and a clear route to a human.</p>
          </div>
          <div className="col-span-12 lg:col-span-8"><ChatDemo kb={serviceKB()} id="chat" /></div>
        </div>
      </section>

      {/* Demo 02 — paper-2 band */}
      <section className="bg-paper-2 py-[10vh] text-ink">
        <div className="wrap">
          <p className="eyebrow">
            Demo 02
          </p>
          <h2 className="display mt-5 max-w-3xl text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
            From enquiry to booked call — <span className="accent-word">with a human in the loop.</span>
          </h2>
          <p className="mb-10 mt-6 max-w-2xl leading-relaxed text-stone">Submit an enquiry and watch each step run: classification, extraction, CRM update, an approval gate for high-value leads, a drafted reply and a booking link.</p>
          <WorkflowDemo id="workflow" />
        </div>
      </section>

      {/* Demo 03 — paper band */}
      <section className="bg-paper py-[10vh] text-ink">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow">
              Demo 03
            </p>
            <h2 className="display mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
              AI UGC, <span className="accent-word">planned properly.</span>
            </h2>
            <p className="mt-6 leading-relaxed text-stone">Good AI UGC starts with honest product benefits and tested hooks. Change the inputs to see the script and the vertical preview update.</p>
            <Link href="/services/ai-automation/ai-ugc-creation" className="btn btn-ghost mt-8">About AI UGC <span className="arrow">→</span></Link>
          </div>
          <div className="col-span-12 lg:col-span-8"><UGCDemo id="ugc" /></div>
        </div>
      </section>

      {/* Demo 04 — paper-2 band */}
      <section className="bg-paper-2 py-[10vh] text-ink">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 lg:order-2 lg:col-span-8"><ChannelDemo id="channel" /></div>
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow">
              Demo 04
            </p>
            <h2 className="display mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
              YouTube, as a <span className="accent-word">production system.</span>
            </h2>
            <p className="mt-6 leading-relaxed text-stone">One topic, seven stages, a consistent visual series. AI handles voice and visuals; people handle research, fact-checking and judgement.</p>
          </div>
        </div>
      </section>

      {/* Concept + pipeline — paper band, framed media, solid labels */}
      <section className="bg-paper py-[10vh] text-ink">
        <div className="wrap">
          <p className="eyebrow mb-10">
            In practice
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            {ugc && (
              <Link
                href={`/work/${ugc.slug}`}
                className="card group block p-2 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-24px_rgba(0,0,0,.32)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                data-cursor="View"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                  <ProjectMedia p={ugc} alt={ugc.title} />
                  <TypeBadge type={ugc.type} className="absolute left-3 top-3" />
                </div>
                <div className="px-4 pb-4 pt-5">
                  <p className="mono flex items-center gap-2 text-stone">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-ink" />
                    UGC-style ad · stock footage + AI voice
                  </p>
                  <p className="display mt-3 text-[1.9rem] leading-[1.08] text-ink transition-colors group-hover:text-stone">{ugc.title}</p>
                  <p className="mt-2 leading-relaxed text-stone">{ugc.summary}</p>
                </div>
              </Link>
            )}
            <div className="card p-7 md:p-8">
              <p className="mono mb-6 flex items-center gap-2 text-stone">
                <span aria-hidden className="h-2 w-2 shrink-0 bg-ink" />
                AI product photography · pipeline
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[["Packshot", "#111111", "#ffffff"], ["Scene", "#262626", "#d4d4d4"], ["Variants", "#000000", "#f5f5f5"]].map(([l, bg, prod], i) => (
                  <div key={l}>
                    <div className="relative grid aspect-[3/4] place-items-center overflow-hidden ring-1 ring-ink/10" style={{ background: i === 0 ? "#ffffff" : `linear-gradient(170deg, ${prod}, ${bg})` }}>
                      {i > 0 && <div className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: bg, opacity: 0.55 }} />}
                      <div className="relative h-[44%] w-[24%] ring-1 ring-ink/15" style={{ background: i === 2 ? "#ffffff" : "#111111" }}>
                        <div className="mx-auto mt-[18%] h-[14%] w-[60%] bg-paper-2/85" />
                      </div>
                    </div>
                    <p className="mono mt-2.5 text-[0.62rem] text-stone">
                      <span className="text-ink">0{i + 1}</span> {l}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-stone">Illustrative pipeline. Real product imagery keeps the actual product accurate — generated scenes never alter what the customer receives.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Responsible AI — ink band */}
      <section className="env-ink relative overflow-hidden py-[12vh]">
        <div className="wrap relative grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 md:col-span-5">
            <p className="eyebrow">
              Principles
            </p>
            <h2 className="display mt-5 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02]">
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
              <li key={t} className="border border-paper/10 bg-ink-2 p-7">
                <span className="display flex items-baseline gap-2.5 text-4xl leading-none">
                  0{i + 1}
                  <span aria-hidden className={`h-2 w-2 shrink-0 ${i % 2 ? "bg-paper" : "bg-stone"}`} />
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{t}</h3>
                <p className="mt-2 leading-relaxed text-paper/75">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* Offer page — missed-call texts for heating companies */}
      <section className="bg-paper py-[10vh] text-ink">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow">For heating companies</p>
            <h2 className="display mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02]">
              You missed the call. <span className="accent-word">Not the job.</span>
            </h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-stone">
              When a heating company can&apos;t pick up, the customer gets a text back in seconds and the owner gets an
              alert telling them who to call first. See the examples and work out what missed calls are costing you.
            </p>
            <SiteLink href="/heating/" className="btn btn-ghost mt-8">
              Missed-call texts for heating companies <span className="arrow">→</span>
            </SiteLink>
          </div>
        </div>
      </section>
      <FinalCTA headline="Curious what AI could take off your plate? Let's map it together." button="Book a discovery chat" />
    </>
  );
}
