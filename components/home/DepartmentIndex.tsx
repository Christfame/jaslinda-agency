"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Department } from "@/lib/types";
import DeptMedia from "@/components/ui/DeptMedia";
import { registerGsap } from "@/lib/motion";

type D = Pick<Department, "slug" | "number" | "name" | "shortName" | "tagline" | "theme" | "motif"> & { count: number; top: string[] };

/** Large typographic index. Desktop: a floating art panel follows the pointer. Touch: rows expand. */
export default function DepartmentIndex({ departments }: { departments: D[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = preview.current, ul = list.current;
    if (!el || !ul || !window.matchMedia("(pointer: fine)").matches) return;
    const { gsap } = registerGsap();
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    const move = (e: PointerEvent) => { xTo(e.clientX + 32); yTo(e.clientY - 160); };
    ul.addEventListener("pointermove", move);
    return () => ul.removeEventListener("pointermove", move);
  }, []);

  const d = active !== null ? departments[active] : null;
  return (
    <div className="relative">
      <ul ref={list} onMouseLeave={() => setActive(null)} className="border-t border-current/15">
        {departments.map((dep, i) => {
          const open = expanded === i;
          return (
            <li key={dep.slug} className="group border-b border-current/15" onMouseEnter={() => setActive(i)}>
              <div className="flex items-center">
                <Link
                  href={`/services/${dep.slug}`}
                  data-cursor="Explore"
                  className={`flex min-w-0 flex-1 items-baseline gap-3 py-5 pr-3 transition-[opacity,color] duration-500 md:gap-8 md:py-7 ${active !== null && active !== i ? "md:opacity-25" : ""}`}
                >
                  <span className="mono w-6 shrink-0 md:w-8" style={{ color: dep.theme.accent === "#0D0C0A" ? undefined : dep.theme.accent }}>{dep.number}</span>
                  <span className="display min-w-0 text-[clamp(1.55rem,5.2vw,5.4rem)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:group-hover:translate-x-6">
                    {dep.shortName}
                  </span>
                  <span className="serif-i ml-auto hidden max-w-xs text-right text-xl opacity-0 transition-opacity duration-500 group-hover:opacity-70 lg:block">{dep.tagline}</span>
                  <span className="mono hidden shrink-0 opacity-50 md:block">{dep.count} services</span>
                </Link>
                <button
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-current/25 md:hidden"
                  aria-expanded={open}
                  aria-label={`${open ? "Hide" : "Show"} ${dep.shortName} details`}
                  onClick={() => setExpanded(open ? null : i)}
                >
                  <span className={`transition-transform duration-500 ${open ? "rotate-45" : ""}`}>+</span>
                </button>
              </div>
              <div className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="mb-6 flex gap-4 rounded-2xl p-4" style={{ background: dep.theme.bg, color: dep.theme.fg }}>
                    <DeptMedia slug={dep.slug} still={!open} className="h-24 w-24 shrink-0 rounded-xl" />
                    <div>
                      <p className="serif-i text-lg leading-tight">{dep.tagline}</p>
                      <p className="mt-2 text-sm opacity-70">{dep.top.join(" · ")}</p>
                      <Link href={`/services/${dep.slug}`} className="mono mt-3 inline-block" style={{ color: dep.theme.accent }}>View department →</Link>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div
        ref={preview}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden h-[320px] w-[280px] overflow-hidden rounded-2xl shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)] transition-[opacity,transform,clip-path] duration-500 md:block ${d ? "opacity-100" : "opacity-0"}`}
        style={{ background: d?.theme.bg, color: d?.theme.fg, clipPath: d ? "inset(0 0 0 0 round 16px)" : "inset(40% 40% 40% 40% round 16px)" }}
      >
        {d && (
          <div className="relative h-full">
            <DeptMedia key={d.slug} slug={d.slug} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${d.theme.bg} 10%, transparent 55%)` }} />
            <div className="absolute inset-x-5 bottom-5">
              <span className="mono" style={{ color: d.theme.accent }}>{d.number} — {d.count} services</span>
              <p className="mt-2 text-sm opacity-90">{d.top.join(" · ")}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
