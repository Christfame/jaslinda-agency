"use client";
import { useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import ProjectArt from "@/components/art/ProjectArt";
import Link from "next/link";
import { typeLabelMap } from "@/lib/labels";
import { asset } from "@/lib/base";

type Cat = { slug: string; label: string };

/** Filterable editorial portfolio grid: category + work type. */
export default function WorkGrid({ projects, categories }: { projects: Project[]; categories: Cat[] }) {
  const [cat, setCat] = useState("all");
  const [type, setType] = useState<"all" | "client" | "other">("all");
  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c.slug, projects.filter((p) => p.categories.includes(c.slug)).length])), [projects, categories]);
  const list = projects.filter((p) => (cat === "all" || p.categories.includes(cat)) && (type === "all" || (type === "client" ? p.type === "client" : p.type !== "client")));
  const hasClient = projects.some((p) => p.type === "client");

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
          <Chip on={type === "all"} onClick={() => setType("all")}>Everything</Chip>
          <Chip on={type === "client"} onClick={() => setType("client")} disabled={!hasClient}>Client projects</Chip>
          <Chip on={type === "other"} onClick={() => setType("other")}>Concepts, demos & samples</Chip>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{list.length} projects shown</p>
      <ul className="grid grid-cols-12 gap-x-6 gap-y-16">
        {list.map((p, i) => {
          const big = i % 3 === 0;
          return (
            <li key={p.slug} className={`col-span-12 ${big ? "md:col-span-12 lg:col-span-8" : "md:col-span-6 lg:col-span-4"} ${i % 3 === 2 ? "lg:mt-24" : ""}`} style={{ animation: "floaty .6s ease-out" }}>
              <Link href={`/work/${p.slug}`} className="group block" data-cursor="View">
                <div className={`relative overflow-hidden rounded-[20px] ${big ? "aspect-[16/10]" : "aspect-[5/4]"}`}>
                  <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]">
                    {p.images[0] ? <img src={asset(p.images[0])} alt={`${p.title} preview`} loading="lazy" className="h-full w-full object-cover object-top" /> : <ProjectArt art={p.art} />}
                  </div>
                  <span className={`mono absolute left-3 top-3 rounded-full px-3 py-1.5 text-[0.6rem] backdrop-blur ${p.type === "client" ? "bg-vermilion text-ink" : "bg-ink/60 text-paper"}`}>{typeLabelMap[p.type]}</span>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h2 className={`${big ? "display text-[clamp(2rem,3.6vw,3.6rem)]" : "text-2xl font-semibold tracking-tight"}`}>{p.title}</h2>
                  <span className="mono shrink-0 opacity-50">{categories.find((c) => c.slug === p.categories[0])?.label}</span>
                </div>
                <p className="mt-2 max-w-2xl opacity-65">{p.summary}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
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
