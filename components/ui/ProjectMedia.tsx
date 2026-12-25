"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/base";
import type { Project } from "@/lib/types";
import ProjectArt from "@/components/art/ProjectArt";

/**
 * Card/hero media for a project: muted looping video if it has one, else its
 * first image, else generated art.
 *
 * Performance: images are lazy/async/low-priority with intrinsic dimensions;
 * videos use preload="none" with poster and src deferred until the element
 * is near the viewport, and pause off-screen — so off-screen cards (e.g.
 * later panels in the horizontal work rail) download nothing. Visible
 * behaviour is unchanged: videos still autoplay muted on loop.
 * `alt` is meaningful only where the caller treats the media as content;
 * inside a labelled card link callers pass "" and the media is decorative.
 */
export default function ProjectMedia({ p, alt = "", top = false }: { p: Pick<Project, "images" | "video" | "videoVertical" | "art">; alt?: string; top?: boolean }) {
  const img = p.images[0];
  if (p.video) {
    const poster = img ? asset(img) : undefined;
    if (p.videoVertical) return <VerticalVideo src={asset(p.video)} poster={poster} alt={alt} />;
    return (
      <LazyVideo
        className="h-full w-full object-cover"
        src={asset(p.video)}
        poster={poster}
        alt={alt}
        width={1280}
        height={720}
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

function VerticalVideo({ src, poster, alt }: { src: string; poster?: string; alt: string }) {
  const [near, setNear] = useState(false);
  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {poster && near && (
        <img
          src={poster}
          alt=""
          aria-hidden
          width={720}
          height={1280}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
        />
      )}
      <LazyVideo
        className="relative mx-auto h-full w-auto object-contain"
        src={src}
        poster={poster}
        alt={alt}
        width={720}
        height={1280}
        onNear={() => setNear(true)}
      />
    </div>
  );
}

function LazyVideo({
  className,
  src,
  poster,
  alt,
  width,
  height,
  onNear,
}: {
  className: string;
  src: string;
  poster?: string;
  alt: string;
  width: number;
  height: number;
  onNear?: () => void;
}) {
  const videoEl = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const onNearRef = useRef(onNear);
  onNearRef.current = onNear;

  useEffect(() => {
    const el = videoEl.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      onNearRef.current?.();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setNear(true);
            onNearRef.current?.();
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
      className={className}
      src={near ? src : undefined}
      poster={near ? poster : undefined}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    />
  );
}
