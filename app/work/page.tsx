import type { Metadata } from "next";
import WorkGrid from "@/components/ui/WorkGrid";
import FinalCTA from "@/components/ui/FinalCTA";
import { getCategories, getProjects } from "@/lib/content";

export const metadata: Metadata = { title: "Our Work", description: "Real client websites first, each with a case study and a link to the live site — then clearly labelled concept projects, demonstrations and samples." };

export default function WorkPage() {
  const projects = getProjects();
  const categories = getCategories();
  const clientCount = projects.filter((p) => p.type === "client").length;
  const otherCount = projects.length - clientCount;
  return (
    <>
      <section className="env-ink pb-[8vh] pt-[calc(var(--header-h)+14vh)]">
        <div className="wrap grid grid-cols-12 items-end gap-6">
          <h1 data-split="load" className="display fs-mega col-span-12">Our work<span className="text-vermilion">.</span></h1>
          <p data-split="load" data-delay="0.35" className="serif-i fs-m col-span-12 max-w-3xl text-paper/80 md:col-span-8">Real client work first — then the concepts.</p>
          <div data-reveal="fade" className="col-span-12 rounded-2xl border border-paper/15 p-5 text-sm text-paper/70 md:col-span-4">
            <p className="mono mb-2 text-vermilion">A note on honesty</p>
            {clientCount
              ? <p>{clientCount} real client projects lead this page, each labelled “Client project” and linked to its live site. Below them, {otherCount} concept projects, demonstrations and samples are kept separate and labelled as not client work.</p>
              : <p>Live client websites are being added to this portfolio. Until then, what you see here are original concept projects, demonstrations and samples — each one clearly labelled. None represents a client relationship or claimed result.</p>}
          </div>
        </div>
      </section>
      <section className="env-ink pb-[14vh]"><div className="wrap"><WorkGrid projects={projects} categories={categories} /></div></section>
      <FinalCTA />
    </>
  );
}
