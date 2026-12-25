"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/types";
import ProjectMedia from "@/components/ui/ProjectMedia";
import { registerGsap, prefersReducedMotion } from "@/lib/motion";
import { displayHost, liveLinkLabel } from "@/lib/labels";

type P = Pick<Project, "slug" | "title" | "subtitle" | "summary" | "art" | "type" | "url" | "images" | "video" | "videoVertical"> & { typeLabel: string; category: string };

/** Pinned horizontal showcase on desktop; a native swipe rail on touch / small screens. */
export default function HorizontalWork({ projects }: { projects: P[] }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap, ScrollTrigger } = registerGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const tr = track.current!;
      const distance = () => tr.scrollWidth - window.innerWidth;
      const tween = gsap.to(tr, {
        x: () => -distance(), ease: "none",
        scrollTrigger: {
          trigger: section.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true,
          onUpdate: (self) => { if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`; },
        },
      });
      tr.querySelectorAll<HTMLElement>("[data-art]").forEach((art) => {
        gsap.fromTo(art, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: art, containerAnimation: tween, start: "left right", end: "center center", scrub: true } });
      });
      ScrollTrigger.refresh();
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={section} className="relative overflow-hidden min-[900px]:h-[100svh]">
      <div ref={track} className="flex h-full snap-x snap-mandatory items-center gap-5 overflow-x-auto px-[var(--gutter)] pb-10 min-[900px]:snap-none min-[900px]:gap-[4vw] min-[900px]:overflow-visible min-[900px]:pb-0" data-lenis-prevent-touch>
        <div className="flex w-[78vw] shrink-0 snap-start flex-col justify-center min-[900px]:w-[30vw]">
          <p className="mono mb-6 text-[#F4C06A]">Real client work first</p>
          <h2 className="display fs-xl">Work that<br /><span className="serif-i text-gradient-warm font-normal tracking-normal">shows,</span> not tells.</h2>
          <p className="mt-6 max-w-sm text-paper/70">All {projects.filter((p) => p.type === "client").length} of our real client websites come first — open the case study, or visit the live site. A couple of clearly labelled concepts from our other departments follow.</p>
          <Link href="/work" className="btn btn-ghost mt-8 w-fit">Full portfolio <span className="arrow">→</span></Link>
        </div>
        {projects.map((p, i) => {
          const accent = ["#F2471B", "#7CF2C4", "#F4C06A", "#FF8A3D", "#C6F432", "#FF8FB4", "#8FB4FF"][i % 7];
          return (
          <article
            key={p.slug}
            className="group relative flex w-[82vw] shrink-0 snap-center flex-col gap-5 min-[900px]:w-[56vw]"
            style={{ ["--work-accent" as string]: accent }}
          >
            <Link href={`/work/${p.slug}`} data-cursor="View" className="relative block aspect-[16/10] overflow-hidden rounded-[18px] border" style={{ borderColor: `${accent}55`, boxShadow: `0 30px 70px -40px ${accent}` }} aria-label={`${p.title} — read the case study`}>
              <div data-art className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]">
                <ProjectMedia p={p} />
              </div>
              <span className={`mono absolute left-4 top-4 rounded-full px-3 py-1.5 text-[0.62rem] ${p.type === "client" ? "text-ink" : "bg-ink/75 text-paper backdrop-blur"}`} style={p.type === "client" ? { background: accent } : undefined}>
                {p.typeLabel}{p.type === "client" ? "" : " · not client work"}
              </span>
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-1" style={{ background: `linear-gradient(90deg, ${accent}, transparent 80%)` }} />
            </Link>
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="mono mb-2 text-paper/50">{String(i + 1).padStart(2, "0")} · {p.category} · {p.subtitle}</p>
                <h3 className="display text-[clamp(1.8rem,3.4vw,3.4rem)]">
                  <Link href={`/work/${p.slug}`} className="ulink">{p.title}</Link>
                </h3>
                <p className="mt-2 max-w-xl text-paper/70">{p.summary}</p>
                {/* Separate from the case-study links above — never nested. */}
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Link href={`/work/${p.slug}`} className="ulink mono text-xs">Read the case study →</Link>
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noreferrer" className="ulink mono text-xs" style={{ color: accent }}>
                      {liveLinkLabel(p.url)} · {displayHost(p.url)} ↗
                    </a>
                  )}
                </div>
              </div>
              <Link href={`/work/${p.slug}`} aria-label={`${p.title} — read the case study`} className="mt-8 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-paper/25 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-[var(--work-accent)] group-hover:bg-[var(--work-accent)] group-hover:text-ink">→</Link>
            </div>
          </article>
          );
        })}
        <div className="w-[1vw] shrink-0" />
      </div>
      <div className="absolute inset-x-[var(--gutter)] bottom-8 hidden h-[3px] rounded-full bg-paper/15 min-[900px]:block"><div ref={bar} className="accent-rule h-[3px] origin-left scale-x-0 rounded-full" /></div>
    </div>
  );
}
