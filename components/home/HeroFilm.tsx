"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/base";

type VideoCfg = { src: string; srcMobile: string; poster: string; hasAudio: boolean; note?: string };

/**
 * Conversion-first hero: the offer, audience and primary CTA are the first frame.
 * The welcome film is proof a visitor can choose to watch — it never autoplays,
 * never covers the navigation, and never has to be skipped. Its src is not
 * even set until the visitor presses play (poster only before that), and if
 * the browser cannot decode it, the poster stays with an honest message
 * instead of native broken-player UI.
 *
 * Honest labelling: content/site.json describes this film as licensed Mixkit
 * stock footage and music, real client and sample-site screens, kinetic
 * titles and an AI voice-over. The caption says so — it is an illustrative
 * welcome film, not footage of the studio or its people.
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
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoSrc, setVideoSrc] = useState("");
  const [failed, setFailed] = useState(false);
  const hasVideo = Boolean(video.src);
  const poster = video.poster ? asset(video.poster) : undefined;
  // Prefer the note recorded with the film in content metadata; fall back to
  // the same disclosure in plain words. Never present it as studio footage.
  const disclosure = video.note
    ? video.note.replace(/^welcome film:\s*/i, "")
    : "Licensed stock footage and music, real client and sample-site screens, kinetic titles and an AI voice-over.";

  useEffect(() => {
    const el = videoEl.current;
    if (!el || !started) return;
    el.muted = muted;
    if (playing) void el.play().catch(() => setPlaying(false));
    else el.pause();
  }, [started, playing, muted, videoSrc]);

  const start = () => {
    // Codec-less browsers (e.g. open-source Chromium without H.264) would
    // show "Unable to play media"; keep the poster and say so instead.
    const probe = document.createElement("video");
    if (probe.canPlayType('video/mp4; codecs="avc1.640028"') === "") {
      setFailed(true);
      return;
    }
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    setVideoSrc(asset(mobile && video.srcMobile ? video.srcMobile : video.src));
    setStarted(true);
    setPlaying(true);
  };

  return (
    <section className="env-paper ruled relative overflow-hidden pb-14 pt-[calc(var(--header-h)+3.5rem)] md:pb-20" aria-label="Jaslinda Agency">
      <div className="wrap relative">
        <p className="eyebrow mb-6">{eyebrow}</p>
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="display max-w-5xl text-[clamp(2.9rem,7.4vw,7.6rem)] leading-[0.98] text-ink">{headline}</h1>
            <p className="lede mt-7 max-w-2xl text-ink/75">{statement}</p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn btn-solid">Start a project <span className="arrow">→</span></Link>
              <Link href="/work" className="btn btn-ghost">See our work</Link>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/65">
              Real client websites are marked as client work in the portfolio. Samples and concept work are labelled honestly — no invented results.
            </p>
          </div>
          <ul className="grid gap-3 text-sm lg:col-span-4" aria-label="What we build first">
            {[
              ["#F2471B", "A clear offer", "Visitors understand who it is for in seconds."],
              ["#E23B6B", "An easy enquiry path", "Booking, contact and payment without dead ends."],
              ["#1F6B4A", "Follow-up that runs itself", "Replies, reminders and handover to a human."],
            ].map(([tick, title, body]) => (
              <li key={title} className="card p-5">
                <span aria-hidden className="block h-2.5 w-2.5 rounded-[2px]" style={{ background: tick }} />
                <strong className="mt-2 block text-lg text-ink">{title}</strong>
                <span className="mt-1 block leading-relaxed text-ink/65">{body}</span>
              </li>
            ))}
          </ul>
        </div>

        {hasVideo && (
          <figure className="card-ink relative mt-14 overflow-hidden rounded-[14px]">
            <span aria-hidden className="spectrum-bar block h-1.5 w-full" />
            <div className="relative aspect-video max-h-[72svh] w-full bg-ink">
              {poster && (
                <img
                  src={poster}
                  alt=""
                  aria-hidden
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              {started && videoSrc && !failed && (
                <video
                  ref={videoEl}
                  className="absolute inset-0 h-full w-full object-cover"
                  src={videoSrc}
                  poster={poster}
                  muted={muted}
                  playsInline
                  preload="none"
                  controls
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onEnded={() => { setPlaying(false); setStarted(false); }}
                  onError={() => { setFailed(true); setPlaying(false); }}
                  aria-label="Jaslinda Agency welcome film (illustrative: licensed stock footage, client and sample-site screens, AI voice-over)"
                />
              )}
              {!started && !failed && (
                <button
                  type="button"
                  onClick={start}
                  className="group absolute inset-0 grid place-items-center bg-ink/35 text-paper transition-colors hover:bg-ink/25 focus-visible:bg-ink/25"
                  aria-label="Play the Jaslinda Agency welcome film"
                >
                  <span className="flex flex-col items-center gap-4 px-6 text-center">
                    <span aria-hidden className="grid h-20 w-20 place-items-center rounded-[12px] bg-vermilion text-paper shadow-2xl transition-transform group-hover:scale-105 motion-reduce:transition-none">
                      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg>
                    </span>
                    <span className="display text-3xl md:text-5xl">Watch the film</span>
                    <span className="mono text-paper/85">Optional · sound off until you choose it</span>
                  </span>
                </button>
              )}
              {failed && (
                <div className="absolute inset-0 grid place-items-center bg-ink/55 px-6 text-center text-paper" role="status">
                  <p className="max-w-md leading-relaxed">
                    <span className="display block text-3xl">The film can&apos;t play in this browser.</span>
                    <span className="mt-3 block text-paper/85">You&apos;re seeing its poster instead — everything the film shows is also on this page and in our work.</span>
                  </p>
                </div>
              )}
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm leading-relaxed text-paper/80">
              <span className="max-w-3xl">
                <strong className="font-semibold text-paper">Illustrative welcome film.</strong>{" "}
                {disclosure.charAt(0).toUpperCase() + disclosure.slice(1)} It is not footage of our studio or team — watch it when you want the showreel, not before you can read the offer.
              </span>
              {video.hasAudio && started && !failed && (
                <button type="button" onClick={() => setMuted((m) => !m)} className="mono shrink-0 rounded-[8px] border border-paper/30 px-3 py-2 text-paper hover:border-vermilion hover:text-gold" aria-pressed={!muted}>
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
