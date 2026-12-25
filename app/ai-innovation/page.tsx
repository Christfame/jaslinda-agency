import type { Metadata } from "next";
import Link from "next/link";
import Orb from "@/components/ui/Orb";
import ChatDemo from "@/components/demos/ChatDemo";
import WorkflowDemo from "@/components/demos/WorkflowDemo";
import UGCDemo from "@/components/demos/UGCDemo";
import ChannelDemo from "@/components/demos/ChannelDemo";
import ProjectMedia from "@/components/ui/ProjectMedia";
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

const AI = "#7CF2C4";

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
    <div style={{ background: "#0A0F1C", color: "#E7ECF5", ["--bg" as string]: "#0A0F1C", ["--fg" as string]: "#E7ECF5", ["--accent" as string]: AI }}>
      <section className="relative min-h-[100svh] overflow-hidden pt-[var(--header-h)]">
        <Orb className="absolute inset-0 opacity-90" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,transparent,#0A0F1C_85%)]" />
        <div className="wrap pointer-events-none relative z-10 flex min-h-[calc(100svh-var(--header-h))] flex-col justify-end pb-[10vh]">
          <JsonLd data={[
            webPageSchema({ path: "/ai-innovation", name: "AI and innovation at Jaslinda Agency", description: "Working demonstrations of AI assistants, agents, automation, AI UGC and AI video." }),
            { "@type": "Service", "@id": `${absoluteUrl("/ai-innovation")}#service`, name: "AI agents, chatbots and automation", serviceType: "AI, Automation & Innovation", provider: { "@id": ORG_ID }, url: absoluteUrl("/services/ai-automation"), description: ai.intro },
            itemListSchema("AI capabilities", capabilities.map((c) => ({ name: c.t, path: `/services/${ai.slug}/${c.s}`, description: c.b }))),
          ]} />
          <Breadcrumbs crumbs={[{ name: "AI & Innovation", path: "/ai-innovation" }]} className="pointer-events-auto mb-8" />
          <p className="mono mb-6" style={{ color: AI }}>AI & Innovation · Lab</p>
          <h1 data-split="load" className="display fs-mega">Applied<br />intelligence<span style={{ color: AI }}>.</span></h1>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <p data-split="load" data-delay="0.4" className="lede max-w-xl opacity-85">This is where we show — not claim — what AI can do for a business. Every demo on this page works in your browser right now.</p>
            <nav className="pointer-events-auto flex flex-wrap content-start items-start gap-2 md:justify-end" aria-label="Demos">
              {[["Chat assistant", "#chat"], ["Workflow", "#workflow"], ["AI UGC", "#ugc"], ["Channel pipeline", "#channel"]].map(([l, h]) => <a key={h} href={h} className="rounded-full border border-white/20 px-4 py-2 text-sm hover:border-[#7CF2C4]">{l} ↓</a>)}
            </nav>
          </div>
        </div>
      </section>

      <section className="py-[12vh]">
        <div className="wrap">
          <h2 data-split className="display fs-xl mb-12">What we build</h2>
          <ul className="grid gap-px overflow-hidden rounded-[22px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {capabilities.map((c, i) => (
              <li key={c.s} className="bg-[#0A0F1C]">
                <Link href={`/services/${ai.slug}/${c.s}`} className="group flex h-full flex-col gap-4 p-7 transition-colors hover:bg-[#101831]">
                  <span className="mono" style={{ color: AI }}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-2xl font-semibold leading-tight">{c.t}</h3>
                  <p className="text-sm opacity-65">{c.b}</p>
                  <span className="mt-auto opacity-50 transition-all group-hover:translate-x-1 group-hover:opacity-100">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-[8vh]">
        <div className="wrap grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4">
            <p className="mono mb-4" style={{ color: AI }}>Demo 01</p>
            <h2 data-split className="display fs-l">A chatbot that knows the catalogue.</h2>
            <p className="mt-6 opacity-70">This assistant retrieves from all of our real service pages to point you to the right one. Production chatbots use the same pattern — retrieval over your approved content — with a language model for natural replies and a clear route to a human.</p>
          </div>
          <div className="col-span-12 lg:col-span-8"><ChatDemo kb={serviceKB()} id="chat" /></div>
        </div>
      </section>

      <section className="py-[8vh]">
        <div className="wrap">
          <p className="mono mb-4" style={{ color: AI }}>Demo 02</p>
          <h2 data-split className="display fs-l mb-6 max-w-3xl">From enquiry to booked call — with a human in the loop.</h2>
          <p className="mb-10 max-w-2xl opacity-70">Submit an enquiry and watch each step run: classification, extraction, CRM update, an approval gate for high-value leads, a drafted reply and a booking link.</p>
          <WorkflowDemo id="workflow" />
        </div>
      </section>

      <section className="py-[8vh]">
        <div className="wrap grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4">
            <p className="mono mb-4" style={{ color: AI }}>Demo 03</p>
            <h2 data-split className="display fs-l">AI UGC, planned properly.</h2>
            <p className="mt-6 opacity-70">Good AI UGC starts with honest product benefits and tested hooks. Change the inputs to see the script and the vertical preview update.</p>
            <Link href="/services/ai-automation/ai-ugc-creation" className="btn btn-ghost mt-8">About AI UGC <span className="arrow">→</span></Link>
          </div>
          <div className="col-span-12 lg:col-span-8"><UGCDemo id="ugc" /></div>
        </div>
      </section>

      <section className="py-[8vh]">
        <div className="wrap grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 lg:order-2"><ChannelDemo id="channel" /></div>
          <div className="col-span-12 lg:col-span-4">
            <p className="mono mb-4" style={{ color: AI }}>Demo 04</p>
            <h2 data-split className="display fs-l">YouTube, as a production system.</h2>
            <p className="mt-6 opacity-70">One topic, seven stages, a consistent visual series. AI handles voice and visuals; people handle research, fact-checking and judgement.</p>
          </div>
        </div>
      </section>

      <section className="py-[10vh]">
        <div className="wrap grid gap-6 md:grid-cols-2">
          {ugc && (
            <Link href={`/work/${ugc.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-[22px]" data-cursor="View">
              <ProjectMedia p={ugc} alt={ugc.title} />
              <span className="mono absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1.5 text-[0.6rem]">Concept · UGC-style ad · stock footage + AI voice</span>
            </Link>
          )}
          <div className="relative overflow-hidden rounded-[22px] border border-white/10 p-7">
            <p className="mono mb-6" style={{ color: AI }}>AI product photography · pipeline</p>
            <div className="grid grid-cols-3 gap-3">
              {[["Packshot", "#2a3048", "#d9d6cf"], ["Scene", "#2E7D6B", "#f4efe8"], ["Variants", "#B5532B", "#efe4d2"]].map(([l, bg, prod], i) => (
                <div key={l}>
                  <div className="relative grid aspect-[3/4] place-items-center overflow-hidden rounded-xl" style={{ background: i === 0 ? "#e9e9ee" : `linear-gradient(170deg, ${prod}, ${bg})` }}>
                    {i > 0 && <div className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: bg, opacity: 0.6 }} />}
                    <div className="relative h-[44%] w-[24%] rounded-t-[30%] rounded-b-md" style={{ background: i === 2 ? "#B5532B" : "#1c2b29" }}><div className="mx-auto mt-[18%] h-[14%] w-[60%] rounded-sm bg-white/80" /></div>
                  </div>
                  <p className="mono mt-2 text-[0.6rem] opacity-70">0{i + 1} {l}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm opacity-70">Illustrative pipeline. Real product imagery keeps the actual product accurate — generated scenes never alter what the customer receives.</p>
          </div>
        </div>
      </section>

      <section className="py-[12vh]">
        <div className="wrap grid grid-cols-12 gap-6">
          <h2 data-split className="display fs-xl col-span-12 md:col-span-5">How we use AI responsibly</h2>
          <ul className="col-span-12 grid gap-6 sm:grid-cols-2 md:col-span-7" data-stagger>
            {[
              ["Humans approve what matters", "Anything that commits money, makes promises or touches sensitive data passes a person."],
              ["Disclosure by default", "AI presenters and AI-generated people are labelled. They never pose as real customers."],
              ["Your data stays yours", "We choose tools and settings that respect your data, and document where it flows."],
              ["No inflated promises", "We don't guarantee rankings, bookings or revenue. We measure, and we report honestly."],
            ].map(([t, b]) => <li key={t} className="border-t border-white/15 pt-5"><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2 opacity-70">{b}</p></li>)}
          </ul>
        </div>
      </section>
      <FinalCTA headline="Curious what AI could take off your plate? Let's map it together." button="Book a discovery chat" />
    </div>
  );
}
