"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/base";

type VideoCfg = { src: string; srcMobile: string; poster: string; hasAudio: boolean };

/**
 * Conversion-first hero: the offer, audience and primary CTA are the first frame.
 * The welcome film is proof a visitor can choose to watch — it never autoplays,
 * never covers the navigation, and never has to be skipped.
 */
export default function HeroFilm({
  eyebrow,
  headline,
  statement,
  video,
}: {
  eyebrow: string;
  headline: string;
  statement: string;
  video: VideoCfg;
}) {
  const videoEl = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoSrc, setVideoSrc] = useState("");
  const hasVideo = Boolean(video.src);

  useEffect(() => {
    if (!hasVideo) return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    setVideoSrc(asset(mobile && video.srcMobile ? video.srcMobile : video.src));
  }, [hasVideo, video.src, video.srcMobile]);

  useEffect(() => {
    const el = videoEl.current;
    if (!el) return;
    el.muted = muted;
    if (playing) void el.play().catch(() => setPlaying(false));
    else el.pause();
  }, [playing, muted, videoSrc]);

  return (
    <section className="env-ink relative overflow-hidden pb-14 pt-[calc(var(--header-h)+3.5rem)] md:pb-20" aria-label="Jaslinda Agency">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-vermilion/15 blur-3xl" />
      <div className="wrap relative">
        <p className="mono mb-6 flex items-center gap-3 text-paper/80">
          <span aria-hidden className="h-2 w-2 rounded-full bg-vermilion" />
          {eyebrow}
        </p>
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="display max-w-5xl text-[clamp(2.9rem,7.4vw,7.6rem)] leading-[0.94]">{headline}</h1>
            <p className="lede mt-7 max-w-2xl text-paper/80">{statement}</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn btn-solid">Start a project <span className="arrow">→</span></Link>
              <Link href="/work" className="ulink py-3 font-semibold text-paper">See our work</Link>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-paper/65">
              Real client websites are marked as client work in the portfolio. Samples and concept work are labelled honestly — no invented results.
            </p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-paper/15 bg-paper/15 text-sm lg:col-span-4" aria-label="What we build first">
            {[
              ["01", "A clear offer", "Visitors understand who it is for in seconds."],
              ["02", "An easy enquiry path", "Booking, contact and payment without dead ends."],
              ["03", "Follow-up that runs itself", "Replies, reminders and handover to a human."],
            ].map(([n, title, body]) => (
              <li key={n} className="bg-ink p-5">
                <span className="mono text-vermilion">{n}</span>
                <strong className="mt-2 block text-lg">{title}</strong>
                <span className="mt-1 block leading-relaxed text-paper/65">{body}</span>
              </li>
            ))}
          </ul>
        </div>

        {hasVideo && (
          <figure className="relative mt-14 overflow-hidden rounded-[24px] border border-paper/15 bg-ink-2">
            <div className="relative aspect-video max-h-[72svh] w-full">
              {videoSrc && (
                <video
                  ref={videoEl}
                  className="absolute inset-0 h-full w-full object-cover"
                  src={videoSrc}
                  poster={asset(video.poster) || undefined}
                  muted={muted}
                  playsInline
                  preload="none"
                  controls={playing}
                  onEnded={() => setPlaying(false)}
                  aria-label="Jaslinda Agency welcome film"
                />
              )}
              {!playing && (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="group absolute inset-0 grid place-items-center bg-ink/35 text-paper transition-colors hover:bg-ink/25 focus-visible:bg-ink/25"
                  aria-label="Play the Jaslinda Agency welcome film"
                >
                  <span className="flex flex-col items-center gap-4 px-6 text-center">
                    <span aria-hidden className="grid h-20 w-20 place-items-center rounded-full bg-vermilion text-ink shadow-2xl transition-transform group-hover:scale-105">
                      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg>
                    </span>
                    <span className="display text-3xl md:text-5xl">Watch the film</span>
                    <span className="mono text-paper/75">Optional · sound off until you choose it</span>
                  </span>
                </button>
              )}
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm text-paper/70">
              <span>Our welcome film — watch it when you want the showreel, not before you can read the offer.</span>
              {video.hasAudio && (
                <button type="button" onClick={() => setMuted((m) => !m)} className="mono rounded-full border border-paper/25 px-3 py-2 text-paper hover:border-paper" aria-pressed={!muted}>
                  Sound {muted ? "off" : "on"}
                </button>
              )}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
