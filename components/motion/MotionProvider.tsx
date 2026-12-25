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

/**
 * Fail-safe visibility, server-rendered with the page so it applies at first
 * paint — before hydration, before GSAP, even if this bundle never runs.
 *
 * globals.css pre-hides split headings (`visibility:hidden`) and fade
 * reveals (`opacity:0`) under `html.js`, on the assumption that JS will
 * reveal them promptly. When JS is slow, blocked, or errors, that left
 * inner-page headings blank or fragmented. Headings must never depend on
 * animation to be readable, so this override (higher specificity, later in
 * the document) keeps everything visible by default; the effects below only
 * add motion as an enhancement once they are actually running.
 */
const FAILSAFE_CSS = `
html.js body [data-split]:not(.is-split) { visibility: visible; }
html.js body [data-reveal="fade"]:not(.is-in) { opacity: 1; }
[data-split].is-done .w { overflow: visible; }
[data-split].is-done .wi { will-change: auto; }
`;

/** Force every animated node back to its natural, readable state. */
function forceVisible(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-split]").forEach((node) => {
    node.classList.add("is-split", "is-done");
    node.style.removeProperty("visibility");
    node.style.removeProperty("opacity");
    node.style.removeProperty("transform");
    node.querySelectorAll<HTMLElement>(".wi").forEach((wi) => {
      wi.style.removeProperty("transform");
      wi.style.removeProperty("opacity");
      wi.style.removeProperty("visibility");
    });
  });
  root.querySelectorAll<HTMLElement>("[data-reveal='fade']").forEach((node) => {
    node.classList.add("is-in");
    node.style.removeProperty("opacity");
    node.style.removeProperty("transform");
  });
  root.querySelectorAll<HTMLElement>("[data-stagger] > *").forEach((node) => {
    node.style.removeProperty("opacity");
    node.style.removeProperty("transform");
  });
}

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [reduced, setReduced] = useState(false);
  const firstPath = useRef(true);
  const lenisRef = useRef<Lenis | null>(null);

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
    lenisRef.current = l;
    setLenis(l);
    (window as unknown as { __lenis?: Lenis }).__lenis = l;
    return () => { gsap.ticker.remove(tick); l.destroy(); lenisRef.current = null; };
  }, []);

  /* ── Navigation: immediate, non-blocking ───────────────────
     A page change should feel instant; reduced-motion visitors get
     exactly the same behaviour. */
  const navigate = useCallback((href: string) => {
    const url = new URL(BASE_PATH + href, window.location.href);
    if (url.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "") && url.search === window.location.search) {
      if (url.hash) document.querySelector(url.hash)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      return;
    }
    router.push(href);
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

  /* ── On each route: reset scroll, run reveals as enhancement ──
     Rules that keep headings readable no matter what:
     • Nothing is hidden by CSS or by this effect before an animation is
       actually about to play (no pre-hiding below-fold headings either —
       they are split only when they approach the viewport).
     • If JS arrived late, the visitor may already be reading the heading,
       so the intro animation is skipped instead of hiding and replaying it.
     • Reduced motion: no splitting at all, text stays exactly as authored.
     • Every animation clears its inline styles on completion, and a
       watchdog force-clears anything still transformed after a few
       seconds (interrupted tween, mis-measured trigger, route change).
     • Any error in setup falls back to plain visible content. */
  useEffect(() => {
    if (!firstPath.current) lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    if (!firstPath.current && !window.location.hash) window.scrollTo(0, 0);
    const isFirst = firstPath.current;
    firstPath.current = false;

    const reduce = prefersReducedMotion();
    if (reduce) {
      forceVisible();
      return;
    }

    // On first load, if hydration took a while the heading has already been
    // on screen; don't blank it to play an intro. Client-side navigations
    // are instant, so their intros can always run.
    const lateArrival = isFirst && performance.now() > 900;

    let ctx: ReturnType<ReturnType<typeof registerGsap>["gsap"]["context"]> | undefined;
    // Nodes this run actually transformed. Cleanup restores only these —
    // by cleanup time the DOM already shows the next page, whose headings
    // must not be marked done before their own effect runs.
    const touched = new Set<HTMLElement>();
    let watchdog = 0;
    let refresh = 0;
    try {
      const { gsap, ScrollTrigger } = registerGsap();
      ctx = gsap.context(() => {
        document.querySelectorAll<HTMLElement>("[data-split]").forEach((node) => {
          const immediate = node.dataset.split === "load";
          const rect = node.getBoundingClientRect();
          const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;

          const play = () => {
            if (node.classList.contains("is-done")) return;
            touched.add(node);
            const words = splitWords(node);
            if (!words.length) { node.classList.add("is-done"); return; }
            gsap.fromTo(words, { yPercent: 110, rotate: 4 }, {
              yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger: 0.045,
              delay: immediate ? Number(node.dataset.delay ?? 0.15) : 0,
              overwrite: "auto",
              onComplete: () => {
                gsap.set(words, { clearProps: "transform,opacity,visibility" });
                node.classList.add("is-done");
              },
            });
          };

          if (immediate || inView) {
            // Already readable and (on a slow first load) already being
            // read: leave it exactly as it is.
            if (lateArrival && inView) { node.classList.add("is-split", "is-done"); return; }
            play();
          } else {
            // Below the fold: leave the authored text untouched until it
            // approaches, then split + rise. If the trigger never fires,
            // the plain heading simply scrolls into view.
            ScrollTrigger.create({
              trigger: node, start: "top 88%", once: true,
              onEnter: play,
            });
          }
        });

        document.querySelectorAll<HTMLElement>("[data-reveal='fade']").forEach((node) => {
          const rect = node.getBoundingClientRect();
          const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
          if (lateArrival && inView) { node.classList.add("is-in"); return; }
          touched.add(node);
          gsap.fromTo(node, { opacity: 0, y: 36 }, {
            opacity: 1, y: 0, duration: 1.1, ease: "expo.out", delay: Number(node.dataset.delay ?? 0),
            // Only pre-hide once the trigger is armed for below-fold items;
            // in-view items animate immediately either way.
            immediateRender: !inView,
            scrollTrigger: inView ? undefined : { trigger: node, start: "top 90%", once: true },
            onStart: () => node.classList.add("is-in"),
            onComplete: () => gsap.set(node, { clearProps: "transform,opacity" }),
          });
        });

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
          const rect = node.getBoundingClientRect();
          const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
          if (lateArrival && inView) return;
          touched.add(node);
          gsap.fromTo(node.children, { opacity: 0, y: 30 }, {
            opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.06,
            immediateRender: !inView,
            scrollTrigger: inView ? undefined : { trigger: node, start: "top 88%", once: true },
            onComplete: () => gsap.set(node.children, { clearProps: "transform,opacity" }),
          });
        });
      });
      refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);
      // Watchdog: whatever is still mid-transform after this point gets
      // restored to its natural state. Below-fold scroll reveals that have
      // not triggered yet carry no inline transform (immediateRender is
      // off / splitting is deferred), so this cannot spoil them; it only
      // rescues headings an interrupted animation left clipped.
      watchdog = window.setTimeout(() => {
        document.querySelectorAll<HTMLElement>("[data-split]:not(.is-done)").forEach((node) => {
          const rect = node.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            node.querySelectorAll<HTMLElement>(".wi").forEach((wi) => {
              wi.style.removeProperty("transform");
              wi.style.removeProperty("opacity");
            });
            node.classList.add("is-split", "is-done");
          }
        });
      }, 4000);
    } catch {
      // Animation is an enhancement; content is not. Never let a motion
      // error take the headings with it.
      forceVisible();
    }

    return () => {
      window.clearTimeout(refresh);
      window.clearTimeout(watchdog);
      // Reverting kills tweens/triggers for the outgoing page. It must not
      // leave transformed words behind, so restore the nodes this run
      // touched (only those — the DOM may already show the next page).
      touched.forEach((node) => {
        node.classList.add("is-split", "is-done", "is-in");
        node.style.removeProperty("opacity");
        node.style.removeProperty("transform");
        node.querySelectorAll<HTMLElement>(".wi, :scope > *").forEach((el) => {
          el.style.removeProperty("transform");
          el.style.removeProperty("opacity");
        });
      });
      ctx?.revert();
    };
  }, [pathname]);

  const scrollTo = useCallback((target: string | number | HTMLElement) => {
    const l = lenisRef.current;
    if (l) l.scrollTo(target as never, { duration: 1.4, offset: 0 });
    else if (typeof target === "number") window.scrollTo({ top: target, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    else (typeof target === "string" ? document.querySelector(target) : target)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, []);

  return (
    <MotionContext.Provider value={{ lenis, reduced, navigate, scrollTo }}>
      <style dangerouslySetInnerHTML={{ __html: FAILSAFE_CSS }} />
      {children}
    </MotionContext.Provider>
  );
}
