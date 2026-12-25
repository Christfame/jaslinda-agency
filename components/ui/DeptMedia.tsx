"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/base";

/**
 * Real-footage loop for a department (licensed Mixkit stock; screens show real
 * client sites or our own working samples). Muted, looping, decorative.
 *
 * Graceful degradation (same diagnosis as ProjectMedia): the department
 * films are standard H.264 MP4s with faststart moov and a poster JPG each
 * (verified with ffprobe), but browsers without an H.264 decoder showed
 * native "Unable to play media" UI. The poster is therefore always rendered
 * underneath, codec support is checked before any src is set, playback
 * errors unmount the video, and the video stays transparent until it is
 * actually playing — failure degrades to the still poster, never to a
 * broken player. This media is decorative (aria-hidden, surrounding text
 * carries the meaning), so no visible label is added here.
 *
 * Performance/behaviour preserved: poster lazy/low-priority, video
 * preload="none" with src deferred until near the viewport, pause
 * off-screen, muted loop. Reduced-motion and data-saver visitors get the
 * still poster; a manual pause is respected and not auto-resumed.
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
  const wrapEl = useRef<HTMLDivElement>(null);
  const videoEl = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [status, setStatus] = useState<"poster" | "playing" | "unavailable" | "still">("poster");
  const [posterOk, setPosterOk] = useState(true);
  const inView = useRef(false);
  const userPaused = useRef(false);
  const programmaticPause = useRef(false);

  useEffect(() => {
    const probe = document.createElement("video");
    if (probe.canPlayType('video/mp4; codecs="avc1.64001F"') === "") { setStatus("unavailable"); return; }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    if (reduced || saveData) setStatus("still");
  }, []);

  useEffect(() => {
    const el = wrapEl.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      inView.current = true;
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inView.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            setNear(true);
            const v = videoEl.current;
            if (v?.getAttribute("src") && !userPaused.current) void v.play().catch(() => {});
          } else {
            const v = videoEl.current;
            if (v && !v.paused) {
              programmaticPause.current = true;
              v.pause();
            }
          }
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playable = status !== "unavailable" && status !== "still";
  // Callers position/size this media through className (absolute tiles,
  // aspect-square, hover scale…). The wrapper takes those classes so the
  // poster and video can stack inside it; only add `relative` when the
  // caller has not already positioned the element absolutely.
  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className);

  return (
    <div
      ref={wrapEl}
      aria-hidden
      className={`${positioned ? "" : "relative"} overflow-hidden bg-black ${className}`}
    >
      {posterOk && (
        <img
          src={poster}
          alt=""
          aria-hidden
          width={720}
          height={720}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          onError={() => setPosterOk(false)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {playable && near && (
        <video
          ref={(el) => {
            videoEl.current = el;
            // React's muted prop does not reliably set the property;
            // muted autoplay depends on it, so set it directly.
            if (el) { el.muted = true; el.defaultMuted = true; }
          }}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
          style={{ opacity: status === "playing" ? 1 : 0 }}
          src={asset(`/media/dept/${slug}.mp4`)}
          width={720}
          height={720}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          onCanPlay={() => {
            if (inView.current && !userPaused.current) void videoEl.current?.play().catch(() => {});
          }}
          onPlaying={() => setStatus("playing")}
          onPause={() => {
            if (!programmaticPause.current && document.visibilityState === "visible" && status === "playing") {
              userPaused.current = true;
            }
            programmaticPause.current = false;
          }}
          onError={() => setStatus("unavailable")}
        />
      )}
    </div>
  );
}
