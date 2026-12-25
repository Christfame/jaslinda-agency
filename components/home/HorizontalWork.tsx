"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "@/lib/types";
import ProjectMedia from "@/components/ui/ProjectMedia";
import { displayHost, liveLinkLabel } from "@/lib/labels";

type P = Pick<Project, "slug" | "title" | "subtitle" | "summary" | "art" | "type" | "url" | "images" | "video" | "videoVertical"> & { typeLabel: string; category: string };

type Filter = "all" | "client" | "concept";

/**
 * The work shelf: real client projects slide horizontally on black —
 * scroll-snap, drag, arrow buttons and a progress bar — with honestly
 * labelled concepts behind a filter. Every project stays in the DOM
 * (filters only hide cards via `hidden`), so search engines and no-JS
 * visitors still see the full, honestly labelled set. Media stays
 * lazy/deferred inside ProjectMedia.
 */
export default function HorizontalWork({ projects }: { projects: P[] }) {
  const clientCount = projects.filter((p) => p.type === "client").length;
  const conceptCount = projects.length - clientCount;
  const [filter, setFilter] = useState<Filter>("all");
  const [progress, setProgress] = useState(0);
  const shelf = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startX: number; startScroll: number; moved: boolean } | null>(null);

  const visible = useMemo(
    () => projects.filter((p) => filter === "all" || (filter === "client" ? p.type === "client" : p.type !== "client")),
    [projects, filter],
  );

  const updateProgress = () => {
    const el = shelf.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0);
  };

  useEffect(() => {
    shelf.current?.scrollTo({ left: 0 });
    updateProgress();
  }, [filter]);

  const nudge = (dir: 1 | -1) => {
    const el = shelf.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 720), behavior: reduced ? "auto" : "smooth" });
  };

  const filters: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "All work", count: projects.length },
    { key: "client", label: "Client work", count: clientCount },
    { key: "concept", label: "Concepts & samples", count: conceptCount },
  ];

  return (
    <div className="relative">
      <div className="wrap relative">
        <div className="mb-8 grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow">Real client work first</p>
            <h2 data-split className="display mt-6 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0]">
              Work that <span className="accent-word">shows,</span> not tells.
            </h2>
          </div>
          <div className="md:col-span-5">
            <p data-reveal="fade" className="max-w-md leading-relaxed text-paper/75">
              Slide through all {clientCount} of our real client websites — open the case study, or visit the live
              site. Concepts and samples from our other departments are labelled as exactly that, never dressed up as
              client work.
            </p>
            <Link href="/work" className="btn btn-ghost mt-6 border-paper/40 text-paper">
              Full portfolio <span className="arrow">→</span>
            </Link>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter work">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={`mono rounded-[8px] border px-4 py-2.5 transition-colors duration-300 motion-reduce:transition-none ${
                  filter === f.key
                    ? "border-paper bg-paper text-ink"
                    : "border-paper/35 text-paper/80 hover:border-paper hover:text-paper"
                }`}
              >
                {f.label} · {f.count}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => nudge(-1)} aria-label="Scroll work shelf back" className="icon-btn border-paper/35 text-paper">
              ←
            </button>
            <button type="button" onClick={() => nudge(1)} aria-label="Scroll work shelf forward" className="icon-btn border-paper/35 text-paper">
              →
            </button>
          </div>
        </div>
      </div>

      <div
        ref={shelf}
        onScroll={updateProgress}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          drag.current = { startX: e.clientX, startScroll: shelf.current?.scrollLeft ?? 0, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          const el = shelf.current;
          if (!d || !el) return;
          const dx = e.clientX - d.startX;
          if (Math.abs(dx) > 6) d.moved = true;
          if (d.moved) el.scrollLeft = d.startScroll - dx;
        }}
        onPointerUp={() => window.setTimeout(() => (drag.current = null), 0)}
        onPointerLeave={() => (drag.current = null)}
        onClickCapture={(e) => {
          if (drag.current?.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className="shelf flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:gap-6"
        aria-label="Portfolio shelf — scroll sideways"
      >
        {projects.map((p) => {
          const client = p.type === "client";
          const show = visible.includes(p);
          return (
            <article
              key={p.slug}
              hidden={!show}
              className="group w-[86vw] max-w-[560px] shrink-0 snap-start sm:w-[70vw] lg:w-[44vw] xl:w-[620px]"
            >
              <div className="flex h-full flex-col overflow-hidden rounded-[14px] border border-paper/10 bg-paper-2 text-ink shadow-[0_36px_72px_-40px_rgba(0,0,0,.7)]">
                <div className="flex flex-wrap items-center gap-2 border-b border-ink/10 px-4 py-3">
                  <span aria-hidden className="flex shrink-0 gap-1.5">
                    <span className="h-2 w-2 rounded-[2px] bg-ink" />
                    <span className="h-2 w-2 rounded-[2px] bg-ink/45" />
                    <span className="h-2 w-2 rounded-[2px] bg-ink/20" />
                  </span>
                  <span className="min-w-0 flex-1 basis-40 break-words rounded-[6px] bg-sand px-3.5 py-1 text-xs font-medium leading-snug text-ink/60">
                    {p.url ? displayHost(p.url) : `${p.title} · ${p.subtitle}`}
                  </span>
                  <span
                    className={`mono shrink-0 rounded-[6px] px-2.5 py-1 text-center leading-snug ${
                      client ? "bg-ink text-paper" : "border border-ink/25 text-ink/70"
                    }`}
                  >
                    {p.typeLabel}
                    {client ? "" : " · not client work"}
                  </span>
                </div>

                <Link
                  href={`/work/${p.slug}`}
                  data-cursor="View"
                  draggable={false}
                  className="relative block aspect-[16/10] overflow-hidden bg-sand"
                  aria-label={`${p.title} — read the case study`}
                >
                  <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none">
                    <ProjectMedia p={p} top />
                  </div>
                </Link>

                <div className="flex flex-1 items-start justify-between gap-5 p-5 sm:p-6">
                  <div className="min-w-0">
                    <p className="mono break-words leading-relaxed text-stone">
                      {p.category} · {p.subtitle}
                    </p>
                    <h3 className="display mt-2 break-words text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.05]">
                      <Link href={`/work/${p.slug}`} className="underline-offset-4 hover:underline">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink/65">{p.summary}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                      <Link href={`/work/${p.slug}`} className="mono text-ink underline underline-offset-4 hover:no-underline">
                        Read the case study →
                      </Link>
                      {p.url && (
                        <a href={p.url} target="_blank" rel="noreferrer" className="mono text-ink/70 underline-offset-4 hover:text-ink hover:underline">
                          {liveLinkLabel(p.url)} · {displayHost(p.url)} ↗
                        </a>
                      )}
                    </div>
                  </div>
                  <Link
                    href={`/work/${p.slug}`}
                    aria-label={`${p.title} — read the case study`}
                    className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-[8px] border border-ink/20 text-lg transition-all duration-500 group-hover:-rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-paper motion-reduce:transition-none"
                  >
                    →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="wrap relative mt-6" aria-hidden>
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-paper/20">
          <div
            className="h-full bg-paper transition-[width] duration-200 ease-out motion-reduce:transition-none"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
        <p className="mono mt-3 text-paper/60">Drag, scroll or use the arrows — {visible.length} shown</p>
      </div>
    </div>
  );
}
