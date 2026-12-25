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
  const [failed, setFailed] = useState(false);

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
    if (!near) return;
    const probe = document.createElement("video");
    if (!probe.canPlayType('video/mp4; codecs="avc1.64001F"')) { setFailed(true); return; }
    void videoEl.current?.play().catch(() => {});
  }, [near]);

  return (
    <div className={`rounded-[20px] bg-navy p-2 shadow-[0_30px_60px_-36px_rgba(10,28,56,.6)] ${vertical ? "mx-auto max-w-[376px]" : ""}`}>
      {failed ? (
        <figure className="m-0">
          <img src={asset(`/samples/films/${id}.jpg`)} alt={`Still from the sample film for ${brand}`} width={vertical ? 720 : 1280} height={vertical ? 1280 : 720} loading="lazy" decoding="async" className="block w-full rounded-[14px] object-cover" style={{ aspectRatio: vertical ? "9 / 16" : "16 / 9" }} />
          <figcaption className="px-3 py-2 text-sm text-mist/80">Preview image · this browser can’t play the film.</figcaption>
        </figure>
      ) : (
      <video
        ref={videoEl}
        onError={() => setFailed(true)}
        className="block w-full rounded-[14px] bg-navy"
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
      )}
    </div>
  );
}

/** The book cover set with one cover featured large. */
export function CoversSample({ featured }: { featured: string }) {
  const main = COVERS.find((c) => c.id === featured) ?? COVERS[0];
  const rest = COVERS.filter((c) => c.id !== main.id);
  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="flex justify-center rounded-[20px] bg-mist px-6 py-10 [perspective:1600px]">
        <img
          src={asset(`/samples/covers/${main.id}.jpg`)}
          alt={`Cover design: ${main.title} by ${main.author}`}
          width={1000}
          height={1500}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className="w-[70%] max-w-[340px] rounded-[2px_6px_6px_2px] shadow-[30px_40px_60px_-20px_rgba(10,28,56,.55)] [transform:rotateY(-14deg)] motion-reduce:[transform:none]"
        />
      </div>
      <div>
        <p className="mono mb-2 flex items-center gap-2 text-blue"><span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime ring-1 ring-navy/20" />{main.genre}</p>
        <p className="display-serif text-[2rem] leading-[1.08] text-navy">{main.title} <span className="serif-i text-slate">— {main.author}</span></p>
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
                className="block w-full rounded-[3px] shadow-[0_16px_32px_-16px_rgba(10,28,56,.5)] ring-1 ring-navy/10"
              />
              <figcaption className="mono mt-2 text-[0.58rem] leading-tight text-slate">{c.genre}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
