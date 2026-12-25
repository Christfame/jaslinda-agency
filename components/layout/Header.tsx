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

/* Legacy department accents remapped onto the current palette. */
const accentOf = (a: string) =>
  a.toUpperCase() === "#F2471B" ? "#2451E6" : a.toUpperCase() === "#C6F432" ? "#C8E64A" : a;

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
        className={`fixed inset-x-0 top-0 z-[80] border-b border-navy/10 bg-mist/80 backdrop-blur-xl transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${hidden && !open ? "-translate-y-full" : ""}`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between text-navy">
          <Link href="/" aria-label="Jaslinda Agency — home" className="relative z-10 rounded-full py-2 pr-2"><Logo /></Link>
          <div className="flex items-center gap-3">
            <Magnetic className="hidden md:inline-block">
              <Link href="/contact" className="btn btn-solid !py-3 text-[0.85rem]">
                <span aria-hidden className="btn-dot" />
                Let&rsquo;s talk
              </Link>
            </Magnetic>
            <Magnetic>
              <button
                ref={button}
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="site-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="group grid h-12 w-12 place-items-center rounded-full border border-navy/25 bg-white/70 text-navy shadow-[0_10px_24px_-14px_rgba(10,28,56,.45)] backdrop-blur-md transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-mist"
              >
                <span className="relative block h-3 w-5" aria-hidden>
                  <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-0.5"}`} />
                  <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ${open ? "top-1/2 -rotate-45" : "bottom-0.5 w-3/5 group-hover:w-full"}`} />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      <div
        ref={panel}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="blueprint-light fixed inset-0 z-[75] hidden flex-col"
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
        data-lenis-prevent
      >
        <div aria-hidden className="pointer-events-none absolute -right-32 top-16 h-80 w-80 rounded-full bg-blue/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -left-24 bottom-10 h-64 w-64 rounded-full bg-lime/25 blur-3xl" />
        <div className="wrap relative grid min-h-0 flex-1 content-start grid-cols-12 gap-x-6 gap-y-10 overflow-y-auto overscroll-contain pb-10 pt-[calc(var(--header-h)+1.5rem)]">
          <nav className="col-span-12 lg:col-span-7" aria-label="Main">
            <ol onMouseLeave={() => setHovered(null)}>
              {NAV.map((item, i) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href} className="overflow-hidden border-b border-navy/10">
                    <div data-mi>
                      <Link
                        href={item.href}
                        onMouseEnter={() => setHovered(i)}
                        onFocus={() => setHovered(i)}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-baseline gap-4 py-1 transition-[opacity,transform] duration-500 ${hovered !== null && hovered !== i ? "opacity-60" : ""}`}
                      >
                        <span className="mono w-8 shrink-0 text-blue">{String(i + 1).padStart(2, "0")}</span>
                        <span className={`display-serif text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.08] transition-[transform,color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3 group-hover:text-blue group-focus-visible:text-blue ${active ? "text-blue italic" : "text-navy group-hover:italic"}`}>
                          {item.label}
                        </span>
                        {active && (
                          <span className="mono ml-auto flex shrink-0 items-center gap-2 self-center text-slate">
                            <span aria-hidden className="h-2 w-2 rounded-full bg-lime ring-1 ring-navy/20" />
                            Current
                          </span>
                        )}
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ol>
          </nav>
          <aside className="col-span-12 flex flex-col gap-6 lg:col-span-5 lg:border-l lg:border-navy/10 lg:pl-10">
            <div data-mf className="hidden lg:block">
              <p className="eyebrow mb-3"><span aria-hidden className="dot" />Menu</p>
              <p className="serif-i min-h-[2.6em] text-3xl leading-tight text-navy/85">{hovered !== null ? NAV[hovered].note : "Where would you like to go?"}</p>
            </div>
            <div data-mf className="rounded-[24px] border border-navy/10 bg-white p-6 shadow-[0_24px_48px_-36px_rgba(10,28,56,.4)]">
              <p className="eyebrow mb-4"><span aria-hidden className="dot" />Departments</p>
              <ul className="grid grid-cols-1 gap-x-4 gap-y-2.5 text-sm min-[420px]:grid-cols-2">
                {departments.map((d) => {
                  const accent = accentOf(d.accent);
                  return (
                    <li key={d.slug}>
                      <Link href={`/services/${d.slug}`} className="group inline-flex items-center gap-2 text-navy">
                        <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-150" style={{ background: accent, boxShadow: `0 0 0 3px ${accent}2e` }} />
                        <span className="mono text-slate">{d.number}</span>
                        <span className="ulink">{d.shortName}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div data-mf className="mt-auto flex flex-col gap-3 rounded-[24px] bg-navy p-6 text-sm text-mist">
              <p className="eyebrow text-mist/75"><span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />Start a project</p>
              <p className="serif-i text-2xl leading-tight">Tell us what you are building.</p>
              {email && <a href={`mailto:${email}`} className="ulink w-fit break-all text-base text-mist">{email}</a>}
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {socials.filter((s) => s.url).map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="ulink mono text-mist/70">{s.label}</a>)}
              </div>
              <Link href="/contact" className="btn btn-solid mt-2 w-fit">
                <span aria-hidden className="btn-dot" />
                Start a project <span className="arrow">→</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
