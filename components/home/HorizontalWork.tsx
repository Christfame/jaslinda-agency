"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/types";
import ProjectArt from "@/components/art/ProjectArt";
import { registerGsap, prefersReducedMotion } from "@/lib/motion";
import { asset } from "@/lib/base";

type P = Pick<Project, "slug" | "title" | "subtitle" | "summary" | "art" | "type" | "images"> & { typeLabel: string; category: string };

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
          <p className="mono mb-6 text-vermilion">Selected work</p>
          <h2 className="display fs-xl">Work that<br /><span className="serif-i font-normal tracking-normal">shows,</span> not tells.</h2>
          <p className="mt-6 max-w-sm text-paper/70">A cross-section of projects, concepts and demonstrations across our departments. Every concept is labelled — real client work is added as it&apos;s approved for publication.</p>
          <Link href="/work" className="btn btn-ghost mt-8 w-fit">Full portfolio <span className="arrow">→</span></Link>
        </div>
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            data-cursor="View"
            className="group relative flex w-[82vw] shrink-0 snap-center flex-col gap-5 min-[900px]:w-[56vw]"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]">
              <div data-art className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]">
                {p.images[0] ? <img src={asset(p.images[0])} alt="" className="h-full w-full object-cover" loading="lazy" /> : <ProjectArt art={p.art} />}
              </div>
              <span className="mono absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1.5 text-[0.62rem] text-paper backdrop-blur">{p.typeLabel}</span>
            </div>
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="mono mb-2 text-paper/50">{String(i + 1).padStart(2, "0")} · {p.category}</p>
                <h3 className="display text-[clamp(1.8rem,3.4vw,3.4rem)]">{p.title}</h3>
                <p className="mt-2 max-w-xl text-paper/70">{p.summary}</p>
              </div>
              <span className="mt-8 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-paper/25 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-vermilion group-hover:bg-vermilion group-hover:text-ink">→</span>
            </div>
          </Link>
        ))}
        <div className="w-[1vw] shrink-0" />
      </div>
      <div className="absolute inset-x-[var(--gutter)] bottom-8 hidden h-px bg-paper/15 min-[900px]:block"><div ref={bar} className="h-px origin-left scale-x-0 bg-vermilion" /></div>
    </div>
  );
}
