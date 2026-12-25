import Link from "next/link";
import type { Project } from "@/lib/types";
import ProjectMedia from "@/components/ui/ProjectMedia";
import { displayHost, liveLinkLabel } from "@/lib/labels";

type P = Pick<Project, "slug" | "title" | "subtitle" | "summary" | "art" | "type" | "url" | "images" | "video" | "videoVertical"> & { typeLabel: string; category: string };

/**
 * Featured work on the navy band: a staggered grid of white browser-frame
 * cards (no pinned horizontal scroll). Real client projects lead, in the
 * order passed in; concepts follow with their honest label. Media stays
 * lazy/deferred inside ProjectMedia.
 */
export default function HorizontalWork({ projects }: { projects: P[] }) {
  const clientCount = projects.filter((p) => p.type === "client").length;
  return (
    <div className="wrap relative">
      <div className="mb-10 grid items-end gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="eyebrow flex items-center gap-2.5 text-mist/80">
            <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
            03 / 08 · Real client work first
          </p>
          <h2 data-split className="display-serif mt-6 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0]">
            Work that <span className="serif-i text-lime">shows,</span> not tells.
          </h2>
        </div>
        <div className="md:col-span-5">
          <p data-reveal="fade" className="max-w-md leading-relaxed text-mist/75">
            All {clientCount} of our real client websites come first — open the case study, or visit the live site. A couple of clearly labelled concepts from our other departments follow.
          </p>
          <Link href="/work" className="btn btn-ghost mt-6 border-mist/40 text-mist">
            Full portfolio <span className="arrow">→</span>
          </Link>
        </div>
      </div>

      <div className="grid items-start gap-5 md:grid-cols-2 lg:gap-x-6 lg:gap-y-10 lg:pb-6" data-stagger>
        {projects.map((p, i) => {
          const lead = i === 0;
          const client = p.type === "client";
          return (
            <article
              key={p.slug}
              className={`group ${lead ? "md:col-span-2" : ""} ${!lead && i % 2 === 0 ? "lg:translate-y-6" : ""}`}
            >
              <div className="overflow-hidden rounded-[24px] border border-mist/10 bg-white text-navy shadow-[0_36px_72px_-40px_rgba(0,0,0,.7)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                {/* Browser chrome */}
                <div className="flex flex-wrap items-center gap-2 border-b border-navy/10 px-4 py-3">
                  <span aria-hidden className="flex shrink-0 gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-navy/25" />
                    <span className="h-2 w-2 rounded-full bg-blue" />
                    <span className="h-2 w-2 rounded-full bg-lime" />
                  </span>
                  <span title={p.url ? displayHost(p.url) : `${p.title} · ${p.subtitle}`} className="min-w-0 flex-1 basis-40 truncate rounded-full bg-mist px-3.5 py-1 text-xs font-medium text-navy/60">
                    {p.url ? displayHost(p.url) : `${p.title} · ${p.subtitle}`}
                  </span>
                  <span
                    className={`mono shrink-0 rounded-full px-2.5 py-1 text-center leading-snug ${
                      client ? "bg-lime text-navy" : "border border-navy/25 text-navy/70"
                    }`}
                  >
                    {p.typeLabel}
                    {client ? "" : " · not client work"}
                  </span>
                </div>

                <Link
                  href={`/work/${p.slug}`}
                  data-cursor="View"
                  className={`relative block overflow-hidden bg-mist ${lead ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[16/10]"}`}
                  aria-label={`${p.title} — read the case study`}
                >
                  <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none">
                    <ProjectMedia p={p} top />
                  </div>
                </Link>

                <div className="flex items-start justify-between gap-5 p-5 sm:p-6">
                  <div className="min-w-0">
                    <p className="mono break-words leading-relaxed text-navy/55">
                      {String(i + 1).padStart(2, "0")} · {p.category} · {p.subtitle}
                    </p>
                    <h3 className="display-serif mt-2 break-words text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.05]">
                      <Link href={`/work/${p.slug}`} className="underline-offset-4 hover:underline">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-navy/65">{p.summary}</p>
                    {/* Separate from the case-study links above — never nested. */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                      <Link href={`/work/${p.slug}`} className="mono text-blue underline-offset-4 hover:underline">
                        Read the case study →
                      </Link>
                      {p.url && (
                        <a href={p.url} target="_blank" rel="noreferrer" className="mono text-navy/70 underline-offset-4 hover:text-blue hover:underline">
                          {liveLinkLabel(p.url)} · {displayHost(p.url)} ↗
                        </a>
                      )}
                    </div>
                  </div>
                  <Link
                    href={`/work/${p.slug}`}
                    aria-label={`${p.title} — read the case study`}
                    className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-navy/20 text-lg transition-all duration-500 group-hover:-rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-navy motion-reduce:transition-none"
                  >
                    →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
