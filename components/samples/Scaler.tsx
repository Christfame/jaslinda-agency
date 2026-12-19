"use client";
import { useLayoutEffect, useRef, useState } from "react";

/** Renders children at a fixed design width and scales them to fit the container. */
export default function Scaler({ width = 1000, children }: { width?: number; children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [s, setS] = useState({ k: 1, h: 0 });
  useLayoutEffect(() => {
    const o = outer.current, i = inner.current;
    if (!o || !i) return;
    const fit = () => setS({ k: o.clientWidth / width, h: i.offsetHeight });
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(o); ro.observe(i);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={outer} className="relative w-full overflow-hidden" style={{ height: s.h ? s.h * s.k : undefined }}>
      <div ref={inner} style={{ width, transform: `scale(${s.k})`, transformOrigin: "0 0", position: s.h ? "absolute" : "relative", top: 0, left: 0 }}>
        {children}
      </div>
    </div>
  );
}
