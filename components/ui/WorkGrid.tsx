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
 * their own mist panel. Category and type filters apply to both
 * sections; counts are exact. Light system throughout: white cards,
 * navy text, pill filters — text never sits over the imagery.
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
    <div className="text-navy">
      <div className="mb-12 flex flex-col gap-5 border-y border-navy/10 py-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <Chip on={cat === "all"} onClick={() => setCat("all")}>All work <sup>{projects.length}</sup></Chip>
          {categories.map((c) => (
            <Chip key={c.slug} on={cat === c.slug} onClick={() => setCat(c.slug)} disabled={!counts[c.slug]}>{c.label} <sup>{counts[c.slug]}</sup></Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by type">
          <span className="mono mr-2 text-slate">Type</span>
          <Chip on={type === "all"} onClick={() => setType("all")}>Everything <sup>{projects.length}</sup></Chip>
          <Chip on={type === "client"} onClick={() => setType("client")} disabled={!clientTotal}>Real client work <sup>{clientTotal}</sup></Chip>
          <Chip on={type === "other"} onClick={() => setType("other")}>Concepts, demos &amp; samples <sup>{otherTotal}</sup></Chip>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{shown} projects shown</p>

      {shown === 0 && <p className="py-16 text-lg text-slate">No projects match that filter yet. Try “All work”.</p>}

      {clients.length > 0 && (
        <section aria-labelledby="real-client-work">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">
                <span aria-hidden className="dot" />
                <span className="num">01</span> Start here · {clients.length} of {clientTotal} shown
              </p>
              <h2 id="real-client-work" className="display-serif mt-4 text-[clamp(2.4rem,4.5vw,4.2rem)] leading-[1.0]">
                Real <span className="accent-word">client work</span>
              </h2>
            </div>
            <p className="max-w-md leading-relaxed text-slate">Websites built for real businesses. Open a case study to see what was made and why — or visit the live site itself.</p>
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
          className={`rounded-[28px] bg-mist p-5 sm:p-8 md:p-10 ${clients.length ? "mt-[12vh]" : ""}`}
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">
                <span aria-hidden className="dot" />
                <span className="num">02</span> Not client work · {others.length} of {otherTotal} shown
              </p>
              <h2 id="concepts-and-samples" className="display-serif mt-4 text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.02]">
                Concepts, demonstrations <span className="accent-word">&amp; samples</span>
              </h2>
            </div>
            <p className="max-w-md leading-relaxed text-slate">Original pieces we made to show our approach in departments beyond web design. The brands are fictional; none of these implies a client relationship, testimonial or result.</p>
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
      <div className="card h-full p-2">
        <Link href={`/work/${p.slug}`} className="group block" data-cursor="View">
          <div className={`relative overflow-hidden rounded-[18px] bg-mist ${big ? "aspect-[16/8]" : isClient ? "aspect-[16/10]" : "aspect-[5/4]"}`}>
            <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05] motion-reduce:transition-none">
              <ProjectMedia p={p} alt={`${p.title} preview`} top />
            </div>
            <TypeBadge type={p.type} className="absolute left-3 top-3" />
          </div>
          <div className="px-3 pt-4">
            <div className="flex items-start justify-between gap-4">
              <h3 className={`display-serif leading-[1.05] text-navy ${big || isClient ? "text-[clamp(1.9rem,3.2vw,3.2rem)]" : "text-[1.65rem]"}`}>{p.title}</h3>
              {category && (
                <span className="mono mt-1.5 shrink-0 rounded-full border border-navy/15 bg-mist px-2.5 py-1 text-[0.6rem] text-slate">{category}</span>
              )}
            </div>
            <p className="serif-i mt-1.5 text-lg text-navy/75">{p.subtitle}</p>
            <p className="mt-2 max-w-2xl leading-relaxed text-slate">{p.summary}</p>
          </div>
        </Link>
        {/* Separate from the case-study link above — never nested inside it. */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-3 pb-3 pt-4">
          <Link href={`/work/${p.slug}`} className="ulink mono text-xs text-navy">Read the case study →</Link>
          {p.url && (
            <a href={p.url} target="_blank" rel="noreferrer" className="ulink mono text-xs text-blue">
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
      className={`chip normal-case tracking-normal disabled:opacity-30 ${on ? "chip-selected" : "bg-white text-navy"}`}
    >
      <span aria-hidden className="chip-dot" />
      {children}
    </button>
  );
}
