"use client";

import { BASE_PATH } from "@/lib/base";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { registerGsap, prefersReducedMotion, splitWords } from "@/lib/motion";

type Ctx = {
  lenis: Lenis | null;
  reduced: boolean;
  navigate: (href: string) => void;
  scrollTo: (target: string | number | HTMLElement) => void;
};
const MotionContext = createContext<Ctx>({ lenis: null, reduced: false, navigate: () => {}, scrollTo: () => {} });
export const useMotion = () => useContext(MotionContext);

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [reduced, setReduced] = useState(false);
  const curtain = useRef<HTMLDivElement>(null);
  const curtainLabel = useRef<HTMLSpanElement>(null);
  const transitioning = useRef(false);
  const firstPath = useRef(true);

  /* ── Smooth scroll ─────────────────────────────────────────── */
  useEffect(() => {
    const { gsap, ScrollTrigger } = registerGsap();
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) return;
    const l = new Lenis({ lerp: 0.11, wheelMultiplier: 1, touchMultiplier: 1.4 });
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(l);
    (window as unknown as { __lenis?: Lenis }).__lenis = l;
    return () => { gsap.ticker.remove(tick); l.destroy(); };
  }, []);

  /* ── Page transitions (intercept every internal link) ─────── */
  const navigate = useCallback((href: string) => {
    if (transitioning.current) return;
    const { gsap } = registerGsap();
    const el = curtain.current;
    const url = new URL(BASE_PATH + href, window.location.href);
    if (url.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "") && url.search === window.location.search) {
      if (url.hash) document.querySelector(url.hash)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (prefersReducedMotion() || !el) { router.push(href); return; }
    transitioning.current = true;
    if (curtainLabel.current) {
      const seg = url.pathname.split("/").filter(Boolean);
      curtainLabel.current.textContent = seg.length ? seg[seg.length - 1].replace(/-/g, " ") : "Home";
    }
    gsap.set(el, { display: "flex", clipPath: "inset(100% 0% 0% 0%)" });
    gsap.to(el, {
      clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power4.inOut",
      onComplete: () => router.push(href),
    });
    gsap.fromTo(el.querySelector("[data-curtain-label]"), { yPercent: 110 }, { yPercent: 0, duration: 0.6, delay: 0.2, ease: "power4.out" });
  }, [router]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      const url = new URL(href, window.location.href);
      let path = url.pathname;
      if (BASE_PATH && (path === BASE_PATH || path.startsWith(BASE_PATH + "/"))) path = path.slice(BASE_PATH.length) || "/";
      if (url.origin !== window.location.origin || path.startsWith("/admin") || path.startsWith("/api") || /\.[a-z0-9]{2,5}$/i.test(path)) return;
      e.preventDefault();
      navigate(path + url.search + url.hash);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate]);

  /* ── On each route: reveal curtain, reset scroll, run reveals ── */
  useEffect(() => {
    const { gsap, ScrollTrigger } = registerGsap();
    const el = curtain.current;
    if (!firstPath.current) lenis?.scrollTo(0, { immediate: true, force: true });
    if (!firstPath.current && !window.location.hash) window.scrollTo(0, 0);
    firstPath.current = false;
    if (el && transitioning.current) {
      gsap.to(el, {
        clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "power4.inOut", delay: 0.05,
        onComplete: () => { gsap.set(el, { display: "none" }); transitioning.current = false; },
      });
    }

    const reduce = prefersReducedMotion();
    const introEnds = (window as unknown as { __jasIntro?: number }).__jasIntro ?? 0;
    const introDelay = Math.max(0, (introEnds - performance.now()) / 1000);
    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((node) => {
        const words = splitWords(node);
        if (reduce) return;
        const immediate = node.dataset.split === "load";
        gsap.fromTo(words, { yPercent: 110, rotate: 4 }, {
          yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger: 0.045,
          delay: immediate ? introDelay + Number(node.dataset.delay ?? 0.15) : 0,
          scrollTrigger: immediate ? undefined : { trigger: node, start: "top 88%", once: true },
        });
      });
      document.querySelectorAll<HTMLElement>("[data-reveal='fade']").forEach((node) => {
        if (reduce) { node.classList.add("is-in"); return; }
        gsap.fromTo(node, { opacity: 0, y: 36 }, {
          opacity: 1, y: 0, duration: 1.1, ease: "expo.out", delay: Number(node.dataset.delay ?? 0),
          scrollTrigger: { trigger: node, start: "top 90%", once: true },
          onStart: () => node.classList.add("is-in"),
        });
      });
      if (reduce) return;
      document.querySelectorAll<HTMLElement>("[data-reveal='clip']").forEach((node) => {
        gsap.fromTo(node, { clipPath: "inset(18% 12% 18% 12% round 24px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
          scrollTrigger: { trigger: node, start: "top 95%", end: "top 30%", scrub: true },
        });
      });
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((node) => {
        const amt = Number(node.dataset.parallax || 12);
        gsap.fromTo(node, { yPercent: -amt }, {
          yPercent: amt, ease: "none",
          scrollTrigger: { trigger: node.parentElement ?? node, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((node) => {
        gsap.fromTo(node.children, { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.06,
          scrollTrigger: { trigger: node, start: "top 88%", once: true },
        });
      });
    });
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => { window.clearTimeout(refresh); ctx.revert(); };
  }, [pathname, lenis]);

  const scrollTo = useCallback((target: string | number | HTMLElement) => {
    if (lenis) lenis.scrollTo(target as never, { duration: 1.4, offset: 0 });
    else if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
    else (typeof target === "string" ? document.querySelector(target) : target)?.scrollIntoView({ behavior: "smooth" });
  }, [lenis]);

  return (
    <MotionContext.Provider value={{ lenis, reduced, navigate, scrollTo }}>
      {children}
      <div
        ref={curtain}
        aria-hidden
        className="fixed inset-0 z-[90] hidden items-end bg-vermilion p-[var(--gutter)] text-ink"
        style={{ clipPath: "inset(100% 0% 0% 0%)" }}
      >
        <span className="block overflow-hidden">
          <span ref={curtainLabel} data-curtain-label className="display fs-xxl block capitalize" />
        </span>
      </div>
    </MotionContext.Provider>
  );
}
