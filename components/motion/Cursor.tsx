"use client";
import { useEffect, useRef, useState } from "react";
import { registerGsap } from "@/lib/motion";

/** Desktop-only custom cursor. Elements with data-cursor="Label" expand it. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    const el = dot.current;
    if (!el) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    const { gsap } = registerGsap();
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
    const move = (e: PointerEvent) => { xTo(e.clientX); yTo(e.clientY); };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button, [role=button], input, textarea, select, label");
      if (!t) { el.dataset.state = ""; setLabel(""); return; }
      if (t.matches("input, textarea, select")) { el.dataset.state = "hidden"; setLabel(""); return; }
      const l = t.dataset.cursor ?? "";
      el.dataset.state = l ? "label" : "hover";
      setLabel(l);
    };
    const leave = () => { el.dataset.state = "hidden"; };
    const enter = () => { el.dataset.state = ""; };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={dot} aria-hidden className={`cursor pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference ${enabled ? "" : "hidden"}`}>
      <div className="cursor-inner -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper text-ink">
        <span className="mono whitespace-nowrap">{label}</span>
      </div>
      <style>{`
        .cursor-inner{width:12px;height:12px;display:grid;place-items:center;transition:width .5s cubic-bezier(.16,1,.3,1),height .5s cubic-bezier(.16,1,.3,1),opacity .3s}
        .cursor-inner span{opacity:0;transition:opacity .3s;font-size:.62rem}
        .cursor[data-state=hover] .cursor-inner{width:54px;height:54px}
        .cursor[data-state=label] .cursor-inner{width:104px;height:104px}
        .cursor[data-state=label] .cursor-inner span{opacity:1}
        .cursor[data-state=hidden] .cursor-inner{opacity:0}
        .cursor[data-state=label]{mix-blend-mode:normal}
        .cursor[data-state=label] .cursor-inner{background:var(--color-vermilion)}
      `}</style>
    </div>
  );
}
