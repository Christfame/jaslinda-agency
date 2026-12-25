"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/base";
import type { Project } from "@/lib/types";
import ProjectArt from "@/components/art/ProjectArt";

/**
 * Card/hero media for a project: muted looping video if it has one, else its
 * first image, else generated art.
 *
 * Why the poster-first structure: the concept films are standard H.264/AAC
 * MP4s (High profile, yuv420p, faststart moov — verified with ffprobe), but
 * some browsers ship without an H.264 decoder (open-source Chromium builds,
 * some embedded/review browsers). Those showed the native "Unable to play
 * media" broken-player UI because the <video> was the only thing rendered
 * and there was no error path. Now:
 *  • the poster image is always rendered underneath (lazy, low priority),
 *    so the card is never blank and never shows a broken player;
 *  • codec support is checked with canPlayType before any src is set, and
 *    playback errors unmount the video — both degrade to poster + a small
 *    honest label instead of broken-player chrome;
 *  • the video stays transparent until it is actually playing, so a slow
 *    or failed load can never paint native error UI over the poster.
 *
 * Performance/behaviour preserved: preload="none", src deferred until near
 * the viewport, pause off-screen, muted loop. Reduced-motion and
 * data-saver visitors get the still poster (no autoplay), and a manual
 * pause (media keys / browser UI) is respected — scrolling back into view
 * does not restart a video the visitor paused.
 * `alt` is meaningful only where the caller treats the media as content;
 * inside a labelled card link callers pass "" and the media is decorative.
 */
export default function ProjectMedia({ p, alt = "", top = false }: { p: Pick<Project, "images" | "video" | "videoVertical" | "art">; alt?: string; top?: boolean }) {
  const img = p.images[0];
  if (p.video) {
    const poster = img ? asset(img) : undefined;
    return (
      <LazyVideo
        src={asset(p.video)}
        poster={poster}
        alt={alt}
        vertical={Boolean(p.videoVertical)}
        top={top}
        fallbackArt={poster ? undefined : p.art}
      />
    );
  }
  if (img) {
    return (
      <img
        src={asset(img)}
        alt={alt}
        width={1440}
        height={900}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        className={`h-full w-full object-cover ${top ? "object-top" : ""}`}
      />
    );
  }
  return <ProjectArt art={p.art} />;
}

type Status = "poster" | "loading" | "playing" | "unavailable" | "still";

function LazyVideo({
  src,
  poster,
  alt,
  vertical,
  top,
  fallbackArt,
}: {
  src: string;
  poster?: string;
  alt: string;
  vertical: boolean;
  top: boolean;
  fallbackArt?: Project["art"];
}) {
  const wrapEl = useRef<HTMLDivElement>(null);
  const videoEl = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [status, setStatus] = useState<Status>("poster");
  const [posterOk, setPosterOk] = useState(true);
  const inView = useRef(false);
  const userPaused = useRef(false);
  const programmaticPause = useRef(false);

  // Decide up front whether this browser can play the film at all, and
  // whether autoplay is welcome. If not, never set a src: poster + label.
  useEffect(() => {
    const probe = document.createElement("video");
    const canPlay = probe.canPlayType('video/mp4; codecs="avc1.64001F"') !== "";
    if (!canPlay) { setStatus("unavailable"); return; }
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
  const showVideo = playable && near;

  return (
    <div ref={wrapEl} className="relative h-full w-full overflow-hidden bg-navy">
      {/* Poster / art underneath: the graceful state in every failure mode. */}
      {poster && posterOk ? (
        vertical ? (
          <>
            <img
              src={poster}
              alt=""
              aria-hidden
              width={720}
              height={1280}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              onError={() => setPosterOk(false)}
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
            />
            <img
              src={poster}
              alt={alt}
              width={720}
              height={1280}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              onError={() => setPosterOk(false)}
              className="absolute inset-0 mx-auto h-full w-auto object-contain"
            />
          </>
        ) : (
          <img
            src={poster}
            alt={alt}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            onError={() => setPosterOk(false)}
            className={`absolute inset-0 h-full w-full object-cover ${top ? "object-top" : ""}`}
          />
        )
      ) : fallbackArt ? (
        <div className="absolute inset-0" aria-hidden={alt ? undefined : true}>
          <ProjectArt art={fallbackArt} />
        </div>
      ) : null}

      {showVideo && (
        <video
          ref={(el) => {
            videoEl.current = el;
            // React's muted prop does not reliably set the property;
            // muted autoplay depends on it, so set it directly.
            if (el) { el.muted = true; el.defaultMuted = true; }
          }}
          className={
            vertical
              ? "relative mx-auto h-full w-auto object-contain transition-opacity duration-500"
              : "absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
          }
          style={{ opacity: status === "playing" ? 1 : 0 }}
          src={src}
          width={vertical ? 720 : 1280}
          height={vertical ? 1280 : 720}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          onCanPlay={() => {
            if (inView.current && !userPaused.current) {
              setStatus("loading");
              void videoEl.current?.play().catch(() => {});
            }
          }}
          onPlaying={() => setStatus("playing")}
          onPause={() => {
            // A pause we did not cause (and not a tab switch) is the
            // visitor's choice: do not auto-resume on scroll.
            if (!programmaticPause.current && document.visibilityState === "visible" && status === "playing") {
              userPaused.current = true;
            }
            programmaticPause.current = false;
          }}
          onError={() => setStatus("unavailable")}
        />
      )}

      {(status === "unavailable" || status === "still") && (
        <span className="mono absolute bottom-3 left-3 z-10 rounded-full bg-navy/75 px-3 py-1.5 text-[0.6rem] text-mist backdrop-blur">
          {status === "unavailable" ? "Preview image · video can't play in this browser" : "Still preview"}
        </span>
      )}
    </div>
  );
}
