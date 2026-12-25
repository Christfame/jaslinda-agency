"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/nav";
import Logo from "./Logo";
import Magnetic from "@/components/motion/Magnetic";
import { useMotion } from "@/components/motion/MotionProvider";
import { registerGsap, prefersReducedMotion } from "@/lib/motion";

type DeptLink = { slug: string; number: string; shortName: string; accent: string };

export default function Header({ departments, socials, email }: { departments: DeptLink[]; socials: { label: string; url: string }[]; email: string }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const { lenis } = useMotion();
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => { setOpen(false); }, [pathname]);

  // Hide header on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const handler = () => {
      const y = window.scrollY;
      if (y > 160 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y < 160) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const { gsap } = registerGsap();
    const reduce = prefersReducedMotion();
    if (open) {
      lenis?.stop();
      gsap.set(el, { display: "flex" });
      gsap.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: reduce ? 0 : 0.28, ease: "power4.inOut" });
      gsap.fromTo(el.querySelectorAll("[data-mi]"), { yPercent: 110 }, { yPercent: 0, duration: reduce ? 0 : 0.28, ease: "expo.out", stagger: 0.02, delay: 0 });
      gsap.fromTo(el.querySelectorAll("[data-mf]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: reduce ? 0 : 0.25, delay: 0, stagger: 0.05 });
      const first = el.querySelector<HTMLElement>("a");
      first?.focus({ preventScroll: true });
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    } else {
      lenis?.start();
      gsap.to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: reduce ? 0 : 0.25, ease: "power4.inOut", onComplete: () => { gsap.set(el, { display: "none" }); } });
    }
  }, [open, lenis]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${hidden && !open ? "-translate-y-full" : ""}`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between text-paper">
          <Link href="/" aria-label="Jaslinda Agency — home" className="relative z-10 rounded-full border border-paper/15 bg-ink px-4 py-2.5 text-paper shadow-[0_12px_32px_-16px_rgba(13,12,10,.65)]"><Logo /></Link>
        </div>
        <div className="wrap pointer-events-none absolute inset-0 flex items-center justify-end gap-3">
          <Magnetic className="pointer-events-auto hidden md:inline-block">
            <Link href="/contact" className="btn btn-solid !py-3 text-[0.85rem]">Start a project</Link>
          </Magnetic>
          <Magnetic className="pointer-events-auto">
            <button
              ref={button}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group flex h-12 items-center gap-3 rounded-full border border-paper/25 bg-ink/70 pl-5 pr-4 text-paper backdrop-blur-md"
            >
              <span className="mono">{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-5" aria-hidden>
                <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-0.5"}`} />
                <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ${open ? "top-1/2 -rotate-45" : "bottom-0.5 w-3/5 group-hover:w-full"}`} />
              </span>
            </button>
          </Magnetic>
        </div>
      </header>

      <div
        ref={panel}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="fixed inset-0 z-[75] hidden flex-col text-paper"
        style={{ clipPath: "inset(0% 0% 100% 0%)", background: "linear-gradient(150deg, #0D0C0A 0%, #10131F 55%, #0E2A2B 115%)" }}
        data-lenis-prevent
      >
        <div className="wrap grid flex-1 grid-cols-12 gap-6 overflow-y-auto pb-8 pt-[calc(var(--header-h)+2rem)]">
          <nav className="col-span-12 lg:col-span-8" aria-label="Main">
            <ol onMouseLeave={() => setHovered(null)}>
              {NAV.map((item, i) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href} className="overflow-hidden border-b border-paper/10">
                    <div data-mi>
                      <Link
                        href={item.href}
                        onMouseEnter={() => setHovered(i)}
                        onFocus={() => setHovered(i)}
                        className={`group flex items-baseline gap-4 py-1.5 transition-[opacity,transform] duration-500 md:py-2 ${hovered !== null && hovered !== i ? "opacity-75" : ""}`}
                      >
                        <span className="mono w-8 shrink-0" style={{ color: ["#F2471B", "#7CF2C4", "#F4C06A", "#FF8FB4", "#8FB4FF", "#C6F432", "#FF8A3D"][i % 7] }}>{String(i + 1).padStart(2, "0")}</span>
                        <span className="display text-[clamp(2.2rem,6.4vw,5.6rem)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-4">
                          {item.label}
                        </span>
                        {active && <span className="mono ml-auto self-center text-paper/75">Current</span>}
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ol>
          </nav>
          <aside className="col-span-12 flex flex-col justify-between gap-10 lg:col-span-4 lg:pl-8">
            <div data-mf className="hidden min-h-[6rem] lg:block">
              <p className="serif-i text-3xl leading-tight text-paper/90">{hovered !== null ? NAV[hovered].note : "Where would you like to go?"}</p>
            </div>
            <div data-mf>
              <p className="mono mb-4 text-paper/75">Departments</p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {departments.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/services/${d.slug}`} className="group inline-flex items-center gap-2">
                      <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-150" style={{ background: d.accent, boxShadow: `0 0 0 3px ${d.accent}2e` }} />
                      <span className="mono" style={{ color: `color-mix(in oklab, ${d.accent} 72%, white)` }}>{d.number}</span>
                      <span className="ulink">{d.shortName}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div data-mf className="flex flex-col gap-3 text-sm">
              {email && <a href={`mailto:${email}`} className="ulink w-fit text-lg">{email}</a>}
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {socials.filter((s) => s.url).map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="ulink mono">{s.label}</a>)}
              </div>
              <Link href="/contact" className="btn btn-solid mt-2 w-fit md:hidden">Start a project <span className="arrow">→</span></Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
