"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { SCENES, SCENE_DURATION } from "./filmScenes";
import Magnetic from "@/components/motion/Magnetic";
import { useMotion } from "@/components/motion/MotionProvider";
import { registerGsap, prefersReducedMotion } from "@/lib/motion";
import { asset } from "@/lib/base";

type VideoCfg = { src: string; srcMobile: string; poster: string; hasAudio: boolean };

const TOTAL = SCENES.length * SCENE_DURATION;

export default function HeroFilm({ eyebrow, statement, video }: { eyebrow: string; statement: string; video: VideoCfg }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const videoEl = useRef<HTMLVideoElement>(null);
  const clock = useRef(0);
  const [playing, setPlaying] = useState(true);
  const filmDone = useRef(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [scene, setScene] = useState(0);
  const [videoSrc, setVideoSrc] = useState("");
  const { scrollTo } = useMotion();
  const hasVideo = Boolean(video.src);

  /* Pick mobile or desktop source. */
  useEffect(() => {
    if (!hasVideo) return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    setVideoSrc(asset(mobile && video.srcMobile ? video.srcMobile : video.src));
  }, [hasVideo, video.src, video.srcMobile]);

  useEffect(() => { if (prefersReducedMotion()) setPlaying(false); }, []);

  /* ── Placeholder film renderer ─────────────────────────────── */
  useEffect(() => {
    if (hasVideo) return;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    let raf = 0, last = performance.now(), visible = true, w = 0, h = 0;
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(cv);

    const render = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
      if (playingRef.current && visible && !document.hidden) clock.current = (clock.current + dt) % TOTAL;
      const t = clock.current;
      const idx = Math.min(SCENES.length - 1, Math.max(0, Math.floor(t / SCENE_DURATION)));
      const p = (t % SCENE_DURATION) / SCENE_DURATION;
      const sc = SCENES[idx];
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#0D0C0A"; ctx.fillRect(0, 0, w, h);
      // Accent wash
      const g = ctx.createRadialGradient(w * 0.7, h * 0.4, 0, w * 0.7, h * 0.4, Math.max(w, h) * 0.7);
      g.addColorStop(0, sc.accent + "26"); g.addColorStop(1, "#0D0C0A00");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      // Kinetic outline word
      ctx.save();
      ctx.font = `800 ${Math.min(w, h) * 0.42}px "Archivo", sans-serif`;
      ctx.strokeStyle = "rgba(239,233,223,0.07)"; ctx.lineWidth = 1.2;
      ctx.strokeText(sc.word, w * 0.04 - p * w * 0.12, h * 0.42);
      ctx.restore();
      // Scene
      const fade = Math.min(1, p / 0.08, (1 - p) / 0.08);
      ctx.save();
      ctx.globalAlpha = fade;
      if (w < h) { ctx.translate(-0.12 * w, -0.2 * h); }
      sc.draw(ctx, w, h, p, now / 1000, sc.accent);
      ctx.restore();
      // Portrait screens: recede the scene so the headline stays legible.
      if (w < h) { ctx.fillStyle = "rgba(13,12,10,0.62)"; ctx.fillRect(0, 0, w, h); }
      // Wipe between scenes
      if (p > 0.94) { ctx.fillStyle = sc.accent; ctx.fillRect(0, 0, w * ((p - 0.94) / 0.06), h); }
      if (p < 0.06) { ctx.fillStyle = SCENES[(idx + SCENES.length - 1) % SCENES.length].accent; ctx.fillRect(w * (p / 0.06), 0, w, h); }
      setSceneThrottled(idx, t / TOTAL);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasVideo]);

  const playingRef = useRef(playing);
  useEffect(() => { playingRef.current = playing; }, [playing]);
  const lastUi = useRef(0);
  const setSceneThrottled = useCallback((idx: number, prog: number) => {
    const now = performance.now();
    if (now - lastUi.current < 120) return;
    lastUi.current = now;
    setScene(idx); setProgress(prog);
  }, []);

  /* ── Real video controls ──────────────────────────────────── */
  useEffect(() => {
    const v = videoEl.current;
    if (!v) return;
    if (playing) v.play().catch(() => setPlaying(false)); else v.pause();
  }, [playing, videoSrc]);
  useEffect(() => { if (videoEl.current) videoEl.current.muted = muted; }, [muted]);

  /* ── Scroll: film recedes into a framed card ─────────────── */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.to(stage.current, {
        clipPath: "inset(6% 4% 6% 4% round 28px)", scale: 0.96, ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-copy]", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: { trigger: section.current, start: "30% top", end: "bottom top", scrub: true } });
    }, section);
    return () => ctx.revert();
  }, []);

  const jump = (i: number) => { clock.current = i * SCENE_DURATION + 0.01; setScene(i); };
  const seekVideo = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoEl.current; if (!v || !v.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    v.currentTime = ((e.clientX - r.left) / r.width) * v.duration;
  };

  return (
    <section ref={section} className="env-ink relative h-[100svh] min-h-[640px]" aria-label="Welcome film">
      <div ref={stage} className="grain absolute inset-0 overflow-hidden" style={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}>
        {hasVideo ? (
          videoSrc && (
            <video
              ref={videoEl}
              className="absolute inset-0 h-full w-full object-cover"
              src={videoSrc}
              poster={asset(video.poster) || undefined}
              autoPlay muted playsInline loop preload="metadata"
              onTimeUpdate={(e) => {
                const v = e.currentTarget; setProgress(v.currentTime / (v.duration || 1));
                // Tell the AI guide the film has played through once.
                if (v.duration && v.currentTime > v.duration - 0.6 && !filmDone.current) { filmDone.current = true; window.dispatchEvent(new Event("jaslinda:film-done")); }
              }}
              aria-label="Welcome to Jaslinda Agency: a short film introducing our services"
            />
          )
        ) : (
          <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-label={`Placeholder welcome film. Now showing: ${SCENES[scene].label}`} role="img" />
        )}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(13,12,10,.55)_0%,transparent_22%,transparent_45%,rgba(13,12,10,.92)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(13,12,10,.75)_0%,transparent_55%)]" />
      </div>

      <div data-hero-copy className="wrap relative z-10 flex h-full flex-col justify-end pb-28 md:pb-32">
        <div className="mb-auto mt-[calc(var(--header-h)+1rem)] flex items-center justify-end gap-4 sm:justify-between">
          <span className="mono hidden text-paper/70 sm:inline">{eyebrow}</span>
          {!hasVideo && (
            <span className="mono rounded-full border border-paper/25 bg-ink/50 px-3 py-1.5 text-[0.62rem] text-paper/80 backdrop-blur" title="The final welcome video hasn't been supplied yet. Replace it in the CMS.">
              Placeholder film<span className="hidden sm:inline"> · final video pending</span>
            </span>
          )}
        </div>

        <p className="mono mb-4 flex items-center gap-3 text-paper/80" aria-live="polite">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: SCENES[scene].accent }} />
          {hasVideo ? (video.hasAudio && muted ? "Welcome film · turn the sound on below" : "Welcome film") : `${String(scene + 1).padStart(2, "0")} / ${String(SCENES.length).padStart(2, "0")} — ${SCENES[scene].label}`}
        </p>
        <h1>
          <span data-split="load" data-delay="0.1" className="serif-i block whitespace-nowrap text-[clamp(2.2rem,5vw,4.6rem)] leading-[1] text-paper/90">Welcome to</span>
          <span data-split="load" data-delay="0.25" className="hero-name display block text-[clamp(3.2rem,10.5vw,11rem)]">Jaslinda Agency</span>
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <p data-split="load" data-delay="0.5" className="lede max-w-xl text-paper/85 md:col-span-6">{statement}</p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <Magnetic><Link href="/services" className="btn btn-solid" data-cursor="Explore">Explore Our Capabilities <span className="arrow">→</span></Link></Magnetic>
            <Magnetic><Link href="/work" className="btn btn-ghost">Discover Our Work</Link></Magnetic>
            <Magnetic><Link href="/contact" className="btn btn-ghost">Start a Project</Link></Magnetic>
          </div>
        </div>
      </div>

      {/* Film controls */}
      <div className="wrap absolute inset-x-0 bottom-0 z-20 flex items-center gap-3 pb-6 md:gap-5">
        <button onClick={() => setPlaying((p) => !p)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-paper/30 bg-ink/40 backdrop-blur" aria-label={playing ? "Pause film" : "Play film"}>
          {playing ? <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><rect x="2" y="1" width="3" height="10" fill="currentColor" /><rect x="7" y="1" width="3" height="10" fill="currentColor" /></svg>
            : <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M2 1 L11 6 L2 11 Z" fill="currentColor" /></svg>}
        </button>
        <button
          onClick={() => setMuted((m) => !m)}
          disabled={!hasVideo || !video.hasAudio}
          title={hasVideo ? (muted ? "Unmute" : "Mute") : "The placeholder film has no soundtrack"}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-paper/30 bg-ink/40 backdrop-blur disabled:opacity-40"
          aria-label={muted ? "Unmute film" : "Mute film"}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
            <path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor" />
            {muted ? <path d="M11 6l4 4M15 6l-4 4" /> : <path d="M11.5 5.5a3.5 3.5 0 010 5M13 3.5a6 6 0 010 9" />}
          </svg>
        </button>
        {hasVideo ? (
          <div className="relative h-6 flex-1 cursor-pointer" onClick={seekVideo} role="slider" aria-label="Film progress" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} tabIndex={0}>
            <div className="absolute inset-x-0 top-1/2 h-px bg-paper/25" />
            <div className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-vermilion" style={{ width: `${progress * 100}%` }} />
          </div>
        ) : (
          <div className="flex flex-1 gap-1.5" role="tablist" aria-label="Film chapters">
            {SCENES.map((s, i) => (
              <button key={s.label} role="tab" aria-selected={i === scene} aria-label={`Chapter ${i + 1}: ${s.label}`} onClick={() => jump(i)} className="group relative h-6 flex-1">
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-paper/20 transition-colors group-hover:bg-paper/40" />
                <span className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2" style={{ background: s.accent, width: i < scene ? "100%" : i === scene ? `${((progress * TOTAL - i * SCENE_DURATION) / SCENE_DURATION) * 100}%` : "0%" }} />
              </button>
            ))}
          </div>
        )}
        <button onClick={() => scrollTo("#intro")} className="mono hidden shrink-0 items-center gap-2 text-paper/80 hover:text-paper sm:flex" data-cursor="Scroll">
          Skip film <span aria-hidden>↓</span>
        </button>
      </div>
    </section>
  );
}
