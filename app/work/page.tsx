import type { Metadata } from "next";
import WorkGrid from "@/components/ui/WorkGrid";
import FinalCTA from "@/components/ui/FinalCTA";
import { getCategories, getProjects } from "@/lib/content";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { itemListSchema, pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio — 7 Real Client Projects, Samples Labelled",
  description: "Jaslinda Agency portfolio: 7 real client projects first, each with a case study and live-site link, then 15 concept projects, demonstrations and samples clearly labelled as not client work.",
  path: "/work",
});

export default function WorkPage() {
  const projects = getProjects();
  const categories = getCategories();
  const clientCount = projects.filter((p) => p.type === "client").length;
  const otherCount = projects.length - clientCount;
  return (
    <>
      <JsonLd data={[
        webPageSchema({ path: "/work", name: "Jaslinda Agency portfolio", description: "7 real client projects first, then 15 labelled concepts, demonstrations and samples.", type: "CollectionPage" }),
        itemListSchema("Jaslinda Agency portfolio", projects.map((p) => ({ name: `${p.title} — ${p.type === "client" ? "client project" : `${p.type}, not client work`}`, path: `/work/${p.slug}`, description: p.summary }))),
      ]} />
      <section className="blueprint-light relative overflow-hidden pb-[8vh] pt-[calc(var(--header-h)+10vh)]">
        <div aria-hidden className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-blue/10 blur-3xl" />
        <div className="wrap relative grid grid-cols-12 items-end gap-6">
          <Breadcrumbs crumbs={[{ name: "Work", path: "/work" }]} className="col-span-12" />
          <div className="col-span-12 md:col-span-8">
            <p className="eyebrow">
              <span aria-hidden className="dot" />
              <span className="num">01</span> Portfolio
            </p>
            <h1 className="display-serif mt-6 text-[clamp(3.4rem,9vw,8rem)] leading-[0.98]">
              Our <span className="accent-word">work</span><span aria-hidden className="text-blue">.</span>
            </h1>
            <p className="lede mt-7 max-w-2xl text-navy/75">Real client work first — then the concepts.</p>
          </div>
          <div className="card col-span-12 p-6 text-sm leading-relaxed text-navy/80 md:col-span-4">
            <p className="mono mb-3 flex items-center gap-2 text-blue">
              <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-lime ring-1 ring-navy/20" />
              A note on honesty
            </p>
            {clientCount
              ? <p>{clientCount} real client projects lead this page, each labelled “Client project” and linked to its live site. Below them, {otherCount} concept projects, demonstrations and samples are kept separate and labelled as not client work.</p>
              : <p>Live client websites are being added to this portfolio. Until then, what you see here are original concept projects, demonstrations and samples — each one clearly labelled. None represents a client relationship or claimed result.</p>}
          </div>
        </div>
      </section>
      <section className="bg-white pb-[14vh] pt-[6vh] text-navy">
        <div className="wrap">
          <WorkGrid projects={projects} categories={categories} />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
