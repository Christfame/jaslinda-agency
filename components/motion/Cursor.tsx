"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Subtle cursor label: a small "Explore / View" pill that trails the
 * pointer only while hovering elements marked data-cursor. The native
 * cursor is never hidden or replaced, the pill is pointer-events-none,
 * and it stays off entirely for touch pointers and reduced motion.
 */
export default function Cursor() {
  const [label, setLabel] = useState("");
  const pill = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const raf = useRef(0);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const move = (e: PointerEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        if (pill.current) {
          pill.current.style.transform = `translate(${pos.current.x + 14}px, ${pos.current.y + 16}px)`;
        }
      });
      const target = (e.target as HTMLElement | null)?.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(target?.dataset.cursor ?? "");
    };
    const leave = () => setLabel("");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      ref={pill}
      aria-hidden
      className={`pointer-events-none fixed left-0 top-0 z-[90] mix-blend-difference transition-opacity duration-200 motion-reduce:hidden ${
        label ? "opacity-100" : "opacity-0"
      }`}
    >
      <span className="mono block whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-black">
        {label || "View"} →
      </span>
    </div>
  );
}
