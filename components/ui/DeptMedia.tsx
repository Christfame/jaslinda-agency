"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/base";

/**
 * Real-footage loop for a department (licensed Mixkit stock; screens show real
 * client sites or our own working samples). Muted, looping, decorative.
 *
 * Performance: the poster and video are only fetched once the element is
 * near the viewport (preload="none" + deferred src), playback pauses
 * off-screen, and width/height reserve the square box to avoid CLS.
 * Visible behaviour is unchanged: it still autoplays muted on loop.
 */
export default function DeptMedia({ slug, className = "", still = false }: { slug: string; className?: string; still?: boolean }) {
  const poster = asset(`/media/dept/${slug}.jpg`);
  if (still) {
    return (
      <img
        src={poster}
        alt=""
        aria-hidden
        className={`object-cover ${className}`}
        width={720}
        height={720}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
      />
    );
  }
  return <DeptVideo slug={slug} poster={poster} className={className} />;
}

function DeptVideo({ slug, poster, className }: { slug: string; poster: string; className: string }) {
  const videoEl = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = videoEl.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setNear(true);
            // src may already be set from a previous visit to the viewport.
            if (el.getAttribute("src")) void el.play().catch(() => {});
          } else if (!el.paused) {
            el.pause();
          }
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // First time it comes near: src/poster are now set, start the loop.
  useEffect(() => {
    if (near) void videoEl.current?.play().catch(() => {});
  }, [near]);

  return (
    <video
      ref={videoEl}
      className={`object-cover ${className}`}
      src={near ? asset(`/media/dept/${slug}.mp4`) : undefined}
      poster={near ? poster : undefined}
      width={720}
      height={720}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
    />
  );
}
