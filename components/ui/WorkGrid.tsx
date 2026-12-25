"use client";
import { useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import ProjectMedia from "@/components/ui/ProjectMedia";
import TypeBadge from "@/components/ui/TypeBadge";
import Link from "next/link";
import { displayHost, liveLinkLabel } from "@/lib/labels";

type Cat = { slug: string; label: string };

/**
 * Filterable portfolio, split honestly in two: real client work first,
 * then concepts / demonstrations / samples under their own heading, on
 * their own neutral panel. Category and type filters apply to both
 * sections; counts are exact. White/black system throughout: white cards,
 * black text, squared filters — text never sits over the imagery.
 */
export default function WorkGrid({ projects, categories }: { projects: Project[]; categories: Cat[] }) {
  const [cat, setCat] = useState("all");
  const [type, setType] = useState<"all" | "client" | "other">("all");
  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c.slug, projects.filter((p) => p.categories.includes(c.slug)).length])), [projects, categories]);
  const clientTotal = projects.filter((p) => p.type === "client").length;
  const otherTotal = projects.length - clientTotal;
  const inCat = (p: Project) => cat === "all" || p.categories.includes(cat);
  const clients = type === "other" ? [] : projects.filter((p) => p.type === "client" && inCat(p));
  const others = type === "client" ? [] : projects.filter((p) => p.type !== "client" && inCat(p));
  const shown = clients.length + others.length;
  const catLabel = (p: Project) => categories.find((c) => c.slug === p.categories[0])?.label;

  return (
    <div className="text-black">
      <div className="mb-12 flex flex-col gap-5 border-y border-black/10 py-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <Chip on={cat === "all"} onClick={() => setCat("all")}>All work <sup>{projects.length}</sup></Chip>
          {categories.map((c) => (
            <Chip key={c.slug} on={cat === c.slug} onClick={() => setCat(c.slug)} disabled={!counts[c.slug]}>{c.label} <sup>{counts[c.slug]}</sup></Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by type">
          <span className="mono mr-2 text-neutral-600">Type</span>
          <Chip on={type === "all"} onClick={() => setType("all")}>Everything <sup>{projects.length}</sup></Chip>
          <Chip on={type === "client"} onClick={() => setType("client")} disabled={!clientTotal}>Real client work <sup>{clientTotal}</sup></Chip>
          <Chip on={type === "other"} onClick={() => setType("other")}>Concepts, demos &amp; samples <sup>{otherTotal}</sup></Chip>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{shown} projects shown</p>

      {shown === 0 && <p className="py-16 text-lg text-neutral-600">No projects match that filter yet. Try “All work”.</p>}

      {clients.length > 0 && (
        <section aria-labelledby="real-client-work">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mono text-neutral-600">
                Start here · {clients.length} of {clientTotal} shown
              </p>
              <h2 id="real-client-work" className="display mt-4 text-[clamp(2.4rem,4.5vw,4.2rem)] leading-[1.0]">
                Real <span className="underline decoration-4 underline-offset-8">client work</span>
              </h2>
            </div>
            <p className="max-w-md leading-relaxed text-neutral-600">Websites built for real businesses. Open a case study to see what was made and why — or visit the live site itself.</p>
          </div>
          <ul className="grid grid-cols-12 gap-x-6 gap-y-10">
            {clients.map((p, i) => (
              <ProjectCard key={p.slug} p={p} category={catLabel(p)} big={i === 0} />
            ))}
          </ul>
        </section>
      )}

      {others.length > 0 && (
        <section
          aria-labelledby="concepts-and-samples"
          className={`bg-neutral-100 p-5 ring-1 ring-black/10 sm:p-8 md:p-10 ${clients.length ? "mt-[12vh]" : ""}`}
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mono text-neutral-600">
                Not client work · {others.length} of {otherTotal} shown
              </p>
              <h2 id="concepts-and-samples" className="display mt-4 text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.02]">
                Concepts, demonstrations <span className="underline decoration-4 underline-offset-8">&amp; samples</span>
              </h2>
            </div>
            <p className="max-w-md leading-relaxed text-neutral-600">Original pieces we made to show our approach in departments beyond web design. The brands are fictional; none of these implies a client relationship, testimonial or result.</p>
          </div>
          <ul className="grid grid-cols-12 gap-x-6 gap-y-10">
            {others.map((p) => (
              <ProjectCard key={p.slug} p={p} category={catLabel(p)} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function ProjectCard({ p, category, big = false }: { p: Project; category?: string; big?: boolean }) {
  const isClient = p.type === "client";
  return (
    <li className={`col-span-12 ${big ? "lg:col-span-12" : isClient ? "md:col-span-6" : "md:col-span-6 lg:col-span-4"}`}>
      <div className="card h-full bg-white p-2 text-black ring-1 ring-black/10">
        <Link href={`/work/${p.slug}`} className="group block" data-cursor="View">
          <div className={`relative overflow-hidden bg-neutral-100 ${big ? "aspect-[16/8]" : isClient ? "aspect-[16/10]" : "aspect-[5/4]"}`}>
            <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05] motion-reduce:transition-none">
              <ProjectMedia p={p} alt={`${p.title} preview`} top />
            </div>
            <TypeBadge type={p.type} className="absolute left-3 top-3" />
          </div>
          <div className="px-3 pt-4">
            <div className="flex items-start justify-between gap-4">
              <h3 className={`display leading-[1.05] text-black ${big || isClient ? "text-[clamp(1.9rem,3.2vw,3.2rem)]" : "text-[1.65rem]"}`}>{p.title}</h3>
              {category && (
                <span className="mono mt-1.5 shrink-0 border border-black/15 bg-neutral-100 px-2.5 py-1 text-[0.6rem] text-neutral-600">{category}</span>
              )}
            </div>
            <p className="mt-1.5 text-lg font-medium tracking-tight text-black/75">{p.subtitle}</p>
            <p className="mt-2 max-w-2xl leading-relaxed text-neutral-600">{p.summary}</p>
          </div>
        </Link>
        {/* Separate from the case-study link above — never nested inside it. */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-3 pb-3 pt-4">
          <Link href={`/work/${p.slug}`} className="ulink mono text-xs text-black">Read the case study →</Link>
          {p.url && (
            <a href={p.url} target="_blank" rel="noreferrer" className="ulink mono text-xs text-black">
              {liveLinkLabel(p.url)} · {displayHost(p.url)} ↗
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

function Chip({ on, onClick, children, disabled }: { on: boolean; onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-pressed={on}
      className={`mono inline-flex min-h-10 items-center gap-2 border px-3.5 py-2 normal-case tracking-normal transition-colors disabled:opacity-30 ${on ? "border-black bg-black text-white" : "border-black/20 bg-white text-black hover:border-black hover:bg-neutral-100"}`}
    >
      <span aria-hidden className={`h-1.5 w-1.5 shrink-0 ${on ? "bg-white" : "bg-black"}`} />
      {children}
    </button>
  );
}
