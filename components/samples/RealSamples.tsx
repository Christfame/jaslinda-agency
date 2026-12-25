"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/base";
import { COVERS } from "@/lib/samples/real";
import { LiveSite } from "./LiveSite";

/** A full concept website, now a live clickable page. */
export function WebsiteSample({ id, url, brand }: { id: string; url: string; brand: string }) {
  return <LiveSite id={id} url={url} brand={brand} />;
}

/**
 * A rendered sample film, played muted on loop with controls.
 * Performance: preload="none" with poster/src deferred until near the
 * viewport, so a film below the fold downloads nothing; playback pauses
 * off-screen and only resumes if it was playing when it left (a manual
 * pause via the controls is respected).
 */
export function FilmSample({ id, vertical, brand }: { id: string; vertical?: boolean; brand: string }) {
  const videoEl = useRef<HTMLVideoElement>(null);
  const resumeOnReturn = useRef(true);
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
            if (el.getAttribute("src") && resumeOnReturn.current) void el.play().catch(() => {});
          } else {
            resumeOnReturn.current = !el.paused && !el.ended;
            if (!el.paused) el.pause();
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
    <div className={vertical ? "mx-auto max-w-[360px]" : ""}>
      <video
        ref={videoEl}
        className="block w-full rounded-xl bg-black shadow-2xl"
        style={{ aspectRatio: vertical ? "9 / 16" : "16 / 9" }}
        src={near ? asset(`/samples/films/${id}.mp4`) : undefined}
        poster={near ? asset(`/samples/films/${id}.jpg`) : undefined}
        width={vertical ? 720 : 1280}
        height={vertical ? 1280 : 720}
        muted
        loop
        playsInline
        controls
        preload="none"
        aria-label={`Sample film for ${brand}`}
      />
    </div>
  );
}

/** The book cover set with one cover featured large. */
export function CoversSample({ featured }: { featured: string }) {
  const main = COVERS.find((c) => c.id === featured) ?? COVERS[0];
  const rest = COVERS.filter((c) => c.id !== main.id);
  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="flex justify-center [perspective:1600px]">
        <img
          src={asset(`/samples/covers/${main.id}.jpg`)}
          alt={`Cover design: ${main.title} by ${main.author}`}
          width={1000}
          height={1500}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className="w-[70%] max-w-[340px] rounded-[2px_6px_6px_2px] shadow-[30px_40px_60px_-20px_rgba(0,0,0,.6)] [transform:rotateY(-14deg)]"
        />
      </div>
      <div>
        <p className="mono mb-1 text-xs opacity-70">{main.genre}</p>
        <p className="text-2xl">{main.title} <span className="opacity-60">— {main.author}</span></p>
        <div className="mt-6 grid grid-cols-4 gap-3 sm:gap-4">
          {rest.map((c) => (
            <figure key={c.id} className="m-0">
              <img
                src={asset(`/samples/covers/${c.id}.jpg`)}
                alt={`Cover design: ${c.title}`}
                width={1000}
                height={1500}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                className="block w-full shadow-lg"
              />
              <figcaption className="mono mt-2 text-[0.58rem] leading-tight opacity-70">{c.genre}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
