"use client";
import { useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import ProjectMedia from "@/components/ui/ProjectMedia";
import Link from "next/link";
import { displayHost, liveLinkLabel, typeLabelMap } from "@/lib/labels";

type Cat = { slug: string; label: string };

/**
 * Filterable portfolio, split honestly in two: real client work first,
 * then concepts / demonstrations / samples under their own heading.
 * Category and type filters apply to both sections; counts are exact.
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
    <div>
      <div className="mb-12 flex flex-col gap-5 border-y border-current/15 py-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <Chip on={cat === "all"} onClick={() => setCat("all")}>All work <sup>{projects.length}</sup></Chip>
          {categories.map((c) => (
            <Chip key={c.slug} on={cat === c.slug} onClick={() => setCat(c.slug)} disabled={!counts[c.slug]}>{c.label} <sup>{counts[c.slug]}</sup></Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by type">
          <span className="mono mr-2 opacity-50">Type</span>
          <Chip on={type === "all"} onClick={() => setType("all")}>Everything <sup>{projects.length}</sup></Chip>
          <Chip on={type === "client"} onClick={() => setType("client")} disabled={!clientTotal}>Real client work <sup>{clientTotal}</sup></Chip>
          <Chip on={type === "other"} onClick={() => setType("other")}>Concepts, demos &amp; samples <sup>{otherTotal}</sup></Chip>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{shown} projects shown</p>

      {shown === 0 && <p className="py-16 text-lg opacity-70">No projects match that filter yet. Try “All work”.</p>}

      {clients.length > 0 && (
        <section aria-labelledby="real-client-work">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mono mb-3 text-vermilion">Start here · {clients.length} of {clientTotal} shown</p>
              <h2 id="real-client-work" className="display text-[clamp(2.2rem,4.5vw,4.2rem)]">Real client work</h2>
            </div>
            <p className="max-w-md text-paper/70">Websites built for real businesses. Open a case study to see what was made and why — or visit the live site itself.</p>
          </div>
          <ul className="grid grid-cols-12 gap-x-6 gap-y-16">
            {clients.map((p, i) => (
              <ProjectCard key={p.slug} p={p} category={catLabel(p)} big={i === 0} />
            ))}
          </ul>
        </section>
      )}

      {others.length > 0 && (
        <section aria-labelledby="concepts-and-samples" className={clients.length ? "mt-[14vh] border-t border-paper/15 pt-[8vh]" : ""}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mono mb-3 text-paper/50">Not client work · {others.length} of {otherTotal} shown</p>
              <h2 id="concepts-and-samples" className="display text-[clamp(2rem,4vw,3.6rem)]">Concepts, demonstrations &amp; samples</h2>
            </div>
            <p className="max-w-md text-paper/70">Original pieces we made to show our approach in departments beyond web design. The brands are fictional; none of these implies a client relationship, testimonial or result.</p>
          </div>
          <ul className="grid grid-cols-12 gap-x-6 gap-y-16">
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
    <li
      className={`col-span-12 ${big ? "lg:col-span-12" : isClient ? "md:col-span-6" : "md:col-span-6 lg:col-span-4"}`}
      style={{ animation: "floaty .6s ease-out" }}
    >
      <Link href={`/work/${p.slug}`} className="group block" data-cursor="View">
        <div className={`relative overflow-hidden rounded-[20px] ${big ? "aspect-[16/8]" : isClient ? "aspect-[16/10]" : "aspect-[5/4]"}`}>
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]">
            <ProjectMedia p={p} alt={`${p.title} preview`} top />
          </div>
          <span className={`mono absolute left-3 top-3 rounded-full px-3 py-1.5 text-[0.6rem] backdrop-blur ${isClient ? "bg-vermilion text-ink" : "bg-ink/60 text-paper"}`}>
            {typeLabelMap[p.type]}{isClient ? "" : " · not client work"}
          </span>
        </div>
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <h3 className={big || isClient ? "display text-[clamp(1.9rem,3.2vw,3.2rem)]" : "text-2xl font-semibold tracking-tight"}>{p.title}</h3>
          <span className="mono shrink-0 opacity-50">{category}</span>
        </div>
        <p className="serif-i mt-1 text-paper/70">{p.subtitle}</p>
        <p className="mt-2 max-w-2xl opacity-65">{p.summary}</p>
      </Link>
      {/* Separate from the case-study link above — never nested inside it. */}
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href={`/work/${p.slug}`} className="ulink mono text-xs">Read the case study →</Link>
        {p.url && (
          <a href={p.url} target="_blank" rel="noreferrer" className="ulink mono text-xs text-vermilion">
            {liveLinkLabel(p.url)} · {displayHost(p.url)} ↗
          </a>
        )}
      </div>
    </li>
  );
}

function Chip({ on, onClick, children, disabled }: { on: boolean; onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} aria-pressed={on}
      className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors disabled:opacity-30 ${on ? "border-vermilion bg-vermilion text-ink" : "border-current/25 hover:border-current"}`}>
      {children}
    </button>
  );
}
