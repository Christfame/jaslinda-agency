"use client";
import { useEffect, useRef, useState } from "react";
import { registerGsap, prefersReducedMotion } from "@/lib/motion";

/** Short opening sequence, shown once per browser session. Never blocks longer than ~1.8s. */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("jas-intro") || prefersReducedMotion()) { setShow(false); return; }
    sessionStorage.setItem("jas-intro", "1");
    (window as unknown as { __jasIntro?: number }).__jasIntro = performance.now() + 1500;
    const { gsap } = registerGsap();
    const el = root.current!;
    const tl = gsap.timeline({ onComplete: () => setShow(false) });
    tl.fromTo(el.querySelectorAll("[data-l]"), { yPercent: 120 }, { yPercent: 0, duration: 0.7, ease: "expo.out", stagger: 0.04 })
      .fromTo(el.querySelector("[data-bar]"), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power3.inOut" }, 0.1)
      .fromTo(el.querySelector("[data-dot]"), { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(3)" }, 0.55)
      .to(el.querySelectorAll("[data-l]"), { yPercent: -120, duration: 0.5, ease: "expo.in", stagger: 0.02 }, 1.05)
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "power4.inOut" }, 1.25);
    const skip = () => tl.progress(1);
    window.addEventListener("keydown", skip, { once: true });
    return () => { tl.kill(); window.removeEventListener("keydown", skip); };
  }, []);

  if (!show) return null;
  const letters = "JASLINDA".split("");
  return (
    <div ref={root} className="fixed inset-0 z-[110] grid place-items-center bg-ink text-paper" style={{ clipPath: "inset(0% 0% 0% 0%)" }} aria-hidden>
      <div className="flex flex-col items-center gap-6">
        <div className="display flex overflow-hidden text-[clamp(3rem,12vw,10rem)] leading-none">
          {letters.map((l, i) => <span key={i} data-l className="inline-block">{l}</span>)}
          <span data-dot className="ml-[0.06em] inline-block self-end text-vermilion">.</span>
        </div>
        <div className="h-px w-48 origin-left bg-paper/30"><div data-bar className="h-px w-full origin-left bg-vermilion" /></div>
        <span className="mono overflow-hidden text-paper/60"><span data-l className="inline-block">Creative thinking · Digital execution</span></span>
      </div>
    </div>
  );
}
