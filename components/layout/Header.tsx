"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/nav";
import SiteLink from "@/components/ui/SiteLink";
import Logo from "./Logo";
import Magnetic from "@/components/motion/Magnetic";
import { useMotion } from "@/components/motion/MotionProvider";
import { registerGsap, prefersReducedMotion } from "@/lib/motion";

type DeptLink = { slug: string; number: string; shortName: string };

export default function Header({ departments, socials, email, phone, whatsapp }: { departments: DeptLink[]; socials: { label: string; url: string }[]; email: string; phone: string; whatsapp: string }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [hidden, setHidden] = useState(false);
  // Over the homepage's black cinematic opening (and over the black menu)
  // the header chrome inverts: transparent ground, white logo and controls.
  // Everywhere else it is the white bar, readable on white sections.
  const pathname = usePathname();
  // Start dark on the homepage so first paint already matches the black
  // opening; the scroll handler corrects it if the page loads mid-scroll.
  const [overHero, setOverHero] = useState(pathname === "/");
  const { lenis } = useMotion();
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => { setOpen(false); }, [pathname]);

  // Hide header on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const handler = () => {
      const y = window.scrollY;
      setOverHero(pathname === "/" && y < window.innerHeight * 0.82);
      if (y > 160 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y < 160) setHidden(false);
      last = y;
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [pathname]);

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

  const darkChrome = open || overHero;

  return (
    <>
      <header
        style={darkChrome ? ({ "--bg": "var(--color-ink)", "--fg": "var(--color-paper)", "--accent": "var(--color-paper)" } as React.CSSProperties) : undefined}
        className={`fixed inset-x-0 top-0 z-[80] transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${darkChrome ? "border-b border-transparent bg-transparent" : "border-b border-ink/10 bg-paper/85 backdrop-blur-xl"} ${hidden && !open ? "-translate-y-full" : ""}`}
      >
        <div aria-hidden className={`absolute inset-x-0 top-0 h-[3px] transition-colors duration-500 ${darkChrome ? "bg-paper" : "bg-ink"}`} />
        <div className={`wrap flex h-[var(--header-h)] items-center justify-between transition-colors duration-500 ${darkChrome ? "text-paper" : "text-ink"}`}>
          <Link href="/" aria-label="Jaslinda Agency — home" className="relative z-10 rounded-[10px] py-2 pr-2"><Logo /></Link>
          <div className="flex items-center gap-3">
            <Magnetic className="hidden md:inline-block">
              <Link href="/contact" className="btn btn-solid !py-3 text-[0.85rem]">
                Start a project <span className="arrow" aria-hidden>→</span>
              </Link>
            </Magnetic>
            <Magnetic>
              <button
                ref={button}
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="site-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className={`group grid h-12 w-12 place-items-center rounded-[10px] border backdrop-blur-md transition-colors duration-300 ${darkChrome ? "border-paper/40 bg-ink/30 text-paper hover:border-paper hover:bg-paper hover:text-ink" : "border-ink/25 bg-paper-2/80 text-ink shadow-[0_10px_24px_-14px_rgba(10,10,10,.45)] hover:border-ink hover:bg-ink hover:text-paper"}`}
              >
                <span className="relative block h-3 w-5" aria-hidden>
                  <span className={`absolute left-0 h-[2px] w-full bg-current transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-0.5"}`} />
                  <span className={`absolute left-0 h-[2px] w-full bg-current transition-all duration-500 ${open ? "top-1/2 -rotate-45" : "bottom-0.5 w-3/5 group-hover:w-full"}`} />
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
        className="env-ink ruled fixed inset-0 z-[75] hidden flex-col"
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
        data-lenis-prevent
      >
        <div className="wrap relative grid min-h-0 flex-1 content-start grid-cols-12 gap-x-6 gap-y-10 overflow-y-auto overscroll-contain pb-10 pt-[calc(var(--header-h)+1.5rem)]">
          <nav className="col-span-12 lg:col-span-7" aria-label="Main">
            <ol onMouseLeave={() => setHovered(null)}>
              {NAV.map((item, i) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href} className="overflow-hidden border-b border-paper/10">
                    <div data-mi>
                      <SiteLink
                        href={item.href}
                        onMouseEnter={() => setHovered(i)}
                        onFocus={() => setHovered(i)}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-center gap-4 py-2 transition-opacity duration-500 ${hovered !== null && hovered !== i ? "opacity-55" : ""}`}
                      >
                        <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-[2px] transition-transform duration-300 group-hover:scale-125 ${active ? "bg-paper" : "bg-paper/35"}`} />
                        <span className={`display text-[clamp(1.85rem,3.8vw,3rem)] leading-[1.02] transition-[transform,color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3 group-hover:text-paper group-focus-visible:text-paper ${active ? "text-paper underline decoration-2 underline-offset-8" : "text-paper/85"}`}>
                          {item.label}
                        </span>
                        {active && (
                          <span className="mono ml-auto shrink-0 rounded-[6px] border border-paper/50 px-2 py-1 text-paper">
                            Current
                          </span>
                        )}
                      </SiteLink>
                    </div>
                  </li>
                );
              })}
            </ol>
          </nav>
          <aside className="col-span-12 flex flex-col gap-6 lg:col-span-5 lg:border-l lg:border-paper/10 lg:pl-10">
            <div data-mf className="hidden lg:block">
              <p className="eyebrow mb-3">Menu</p>
              <p className="display min-h-[2.2em] text-3xl leading-tight text-paper/85">{hovered !== null ? NAV[hovered].note : "Where would you like to go?"}</p>
            </div>
            <div data-mf className="rounded-[14px] border border-paper/12 bg-ink-2 p-6">
              <p className="eyebrow mb-4">Departments</p>
              <ul className="grid grid-cols-1 gap-x-4 gap-y-2.5 text-sm min-[420px]:grid-cols-2">
                {departments.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/services/${d.slug}`} className="group inline-flex items-center gap-2 text-paper">
                      <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-paper/40 transition-all duration-300 group-hover:scale-125 group-hover:bg-paper" />
                      <span className="mono text-paper/45">{d.number}</span>
                      <span className="ulink">{d.shortName}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div data-mf className="env-paper mt-auto flex flex-col gap-3 rounded-[14px] p-6 text-sm">
              <p className="eyebrow">Start a project</p>
              <p className="display text-2xl leading-tight">Tell us what you are building.</p>
              {email && <a href={`mailto:${email}`} className="ulink w-fit break-all text-base font-medium text-ink">{email}</a>}
              {phone && <a href={`tel:${phone.replace(/\s/g, "")}`} className="ulink w-fit text-base font-medium text-ink">{phone}</a>}
              {whatsapp && <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="ulink w-fit text-base font-medium text-ink">WhatsApp: {whatsapp} ↗</a>}
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {socials.filter((s) => s.url).map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="ulink mono text-stone">{s.label}</a>)}
              </div>
              <Link href="/contact" className="btn btn-solid mt-2 w-fit">
                Start a project <span className="arrow" aria-hidden>→</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
