"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/base";

export type HeroProject = {
  slug: string;
  title: string;
  sector: string;
  image: string;
  mobileImage?: string;
};

export type HeroVideo = { src: string; srcMobile: string; poster: string; hasAudio: boolean };

type SampleProps = { projects: HeroProject[]; video: HeroVideo };

function SampleShell({
  id,
  letter,
  name,
  description,
  dark = true,
  children,
}: {
  id: string;
  letter: string;
  name: string;
  description: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20">
      <div className={`border-y ${dark ? "border-paper/15 bg-ink text-paper" : "border-ink/10 bg-paper-2 text-ink"}`}>
        <div className="wrap flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-5">
          <h2 id={`${id}-title`} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className={`mono ${dark ? "text-paper/70" : "text-stone"}`}>Sample {letter}</span>
            <span className="display text-2xl md:text-3xl">{name}</span>
          </h2>
          <p className={`max-w-xl text-sm leading-relaxed ${dark ? "text-paper/70" : "text-ink/65"}`}>{description}</p>
          <p className={`mono w-full sm:w-auto ${dark ? "text-paper/70" : "text-stone"}`}>Choose this direction → tell Muse “{letter}”</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function Ctas({ dark = false, secondary = "See real client work" }: { dark?: boolean; secondary?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link href="/contact" className="btn btn-solid">
        Start a project <span className="arrow">→</span>
      </Link>
      <Link href="/work" className={`btn btn-ghost ${dark ? "border-paper/40 text-paper" : ""}`}>
        {secondary}
      </Link>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function FilmFrame({ video, caption, tall = false }: { video: HeroVideo; caption: string; tall?: boolean }) {
  const videoEl = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [src, setSrc] = useState(video.src);
  // Performance: neither the poster nor the film itself is fetched until the
  // frame is near the viewport (poster) / the visitor presses play (film),
  // so neither competes with the hero LCP image. preload="none" alone is
  // only a hint; deferring src/poster guarantees no download.
  const [near, setNear] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches && video.srcMobile) setSrc(video.srcMobile);
  }, [video.srcMobile]);

  useEffect(() => {
    const el = videoEl.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const play = () => {
    // Codec-less browsers (open-source Chromium) paint native
    // "Unable to play media" UI; keep the poster + honest note instead.
    const probe = document.createElement("video");
    if (!probe.canPlayType('video/mp4; codecs="avc1.64001F"')) { setFailed(true); return; }
    setPlaying(true);
    if (started) {
      // Replay after the film ended: src is already set, play directly.
      void videoEl.current?.play().catch(() => setPlaying(false));
    } else {
      setStarted(true);
    }
  };

  // Once started, src is set; begin playback (also covers replay after end
  // via the native controls, which keep working as before).
  useEffect(() => {
    if (started) void videoEl.current?.play().catch(() => setPlaying(false));
  }, [started]);

  return (
    <figure className="overflow-hidden rounded-[14px] bg-paper-2 shadow-[0_40px_80px_-40px_rgba(10,10,10,.55)]">
      <span aria-hidden className="block h-1.5 w-full bg-ink" />
      <div className="p-2">
      <div className={`relative w-full overflow-hidden rounded-[8px] bg-ink ${tall ? "aspect-[16/10]" : "aspect-video"}`}>
        <video
          ref={videoEl}
          className="absolute inset-0 h-full w-full object-cover"
          src={started ? asset(src) : undefined}
          poster={near ? asset(video.poster) || undefined : undefined}
          width={1600}
          height={900}
          muted
          playsInline
          preload="none"
          controls={playing}
          onEnded={() => setPlaying(false)}
          onError={() => { setFailed(true); setPlaying(false); }}
          aria-label="Jaslinda Agency welcome film"
        />
        {!playing && (
          <button
            type="button"
            onClick={play}
            className="group absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/10 text-left text-paper"
            aria-label="Play the Jaslinda Agency welcome film, sound off"
          >
            <span className="absolute bottom-5 left-5 flex items-center gap-4 md:bottom-7 md:left-7">
              <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-[10px] bg-paper text-ink shadow-xl transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg>
              </span>
              <span>
                <span className="display block text-2xl">Watch the film</span>
                <span className="mono mt-1 block text-paper/80">Optional · sound off</span>
              </span>
            </span>
          </button>
        )}
      </div>
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm text-ink/65">
        <span>{caption} Illustrative film — stock footage and AI voice-over, not footage of our studio or team.{failed ? " This browser can’t play the film; the poster above is a still from it." : ""}</span>
        <span className="mono text-stone">Jaslinda Agency</span>
      </figcaption>
    </figure>
  );
}

/** A real client website in a squared browser frame — chrome bar, honest badge. */
function ProjectCard({ project, className = "", eager = false, decorative = false }: { project: HeroProject; className?: string; eager?: boolean; decorative?: boolean }) {
  const cardClass = `group block overflow-hidden rounded-[14px] border border-ink/10 bg-paper-2 text-ink shadow-[0_30px_60px_-32px_rgba(10,10,10,.45)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className}`;
  const inner = (
    <>
      <span className="flex items-center gap-2 border-b border-ink/10 bg-paper-2 px-3.5 py-2.5">
        <span aria-hidden className="flex shrink-0 gap-1.5">
          <span className="h-2 w-2 rounded-[2px] bg-ink" />
          <span className="h-2 w-2 rounded-[2px] bg-ink/45" />
          <span className="h-2 w-2 rounded-[2px] bg-ink/20" />
        </span>
        <span className="min-w-0 flex-1 break-words rounded-[6px] bg-sand px-3 py-1 text-[11px] font-medium leading-snug text-ink/60">
          {project.title} · {project.sector}
        </span>
      </span>
      <span className="relative block aspect-[16/10] overflow-hidden bg-sand">
        <img
          src={asset(project.image)}
          alt={decorative ? "" : `${project.title} website`}
          width={1440}
          height={900}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "low"}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </span>
      <span className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3.5">
        <span className="min-w-0 flex-1 basis-40">
          <strong className="block break-words text-[0.95rem] font-semibold leading-snug">{project.title}</strong>
          <span className="mt-0.5 block break-words text-sm leading-snug text-ink/60">{project.sector}</span>
        </span>
        <span className="mono shrink-0 rounded-[6px] bg-ink px-2.5 py-1 text-paper">Client work</span>
        <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-[8px] border border-ink/15 text-sm transition-all duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-paper motion-reduce:transition-none">→</span>
      </span>
    </>
  );
  return decorative ? (
    <div className={cardClass} aria-hidden>{inner}</div>
  ) : (
    <Link href={`/work/${project.slug}`} className={cardClass} aria-label={`${project.title} — real client project case study`}>
      {inner}
    </Link>
  );
}

/**
 * Real client cards under a black rule — shared by Sample B and the
 * homepage hero. Only the homepage instance passes `priority`, so exactly one
 * image on the page (the lead hero card, the likely LCP element) is eager +
 * fetchPriority="high"; every other card image is lazy + low priority.
 * Everything sits in normal flow, header-clear, with no fixed heights, so no
 * card or caption can be clipped.
 */
function EditorialCards({ projects, priority = false }: { projects: HeroProject[]; priority?: boolean }) {
  const [lead, second, third] = [projects[5] ?? projects[0], projects[1] ?? projects[0], projects[2] ?? projects[0]];
  if (!lead) return null;
  return (
    <div className="relative" aria-label="Real client portfolio">
      <div className="mb-4 flex items-center gap-4">
        <p className="eyebrow shrink-0">Real client work</p>
        <span aria-hidden className="h-[3px] min-w-0 flex-1 bg-ink" />
      </div>
      <ProjectCard project={lead} eager={priority} />
      <div className="mt-5 grid items-start gap-5 sm:grid-cols-2">
        {second && <ProjectCard project={second} />}
        {third && <ProjectCard project={third} />}
      </div>
      <p className="eyebrow mt-5">Real client websites · no invented results</p>
    </div>
  );
}

export type HeroServiceChip = { label: string; href: string };

/**
 * Homepage opening sequence, in two acts (user correction, 2026-12-25):
 * 1. IntroTitle — a brief full-screen black title screen: giant white
 *    JASLINDA + spaced AGENCY, shown first, once per browser session,
 *    then it slides up to reveal the hero. It is NOT part of the hero.
 * 2. The hero itself — sharp black cinematic scene, welcome film as a
 *    deferred, muted, black-and-white background (poster first; the film
 *    only loads after idle, never with sound, never for reduced-motion /
 *    data-saver visitors), short heading, long description, both CTAs,
 *    department chips and honest stats. No giant word in the hero.
 * The intro is decorative (aria-hidden), skippable by click/tap/key/
 * scroll, absent for reduced-motion, and CSS-failsafe hidden even if
 * JS never runs — the hero is fully in the DOM underneath for SEO.
 * Real client cards and the opt-in full film follow below the hero.
 */
function IntroTitle({ poster }: { poster: string }) {
  const [gone, setGone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    // Once per session: the inline head script adds .intro-seen before
    // first paint when sessionStorage says so (CSS hides the overlay);
    // mirror that here so we never lock scroll or replay it.
    let seen = document.documentElement.classList.contains("intro-seen");
    try { seen = seen || !!sessionStorage.getItem("jaslinda-intro-seen"); } catch { /* ignore */ }
    if (seen) { setGone(true); return; }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setGone(true); return; }
    try { sessionStorage.setItem("jaslinda-intro-seen", "1"); } catch { /* private mode: intro simply shows each load */ }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dismiss = () => {
      setLeaving((was) => {
        if (!was) timers.current.push(window.setTimeout(() => setGone(true), 500));
        return true;
      });
    };
    const onKey = () => dismiss();
    const onWheel = () => dismiss();
    const onTouch = () => dismiss();
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    // Reveal ~0.9s, hold, slide up at 1.65s, gone by ~2.25s.
    timers.current.push(window.setTimeout(dismiss, 1650));
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouch);
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  // Restore scroll the moment the intro starts leaving, not after.
  useEffect(() => {
    if (!leaving) return;
    document.body.style.overflow = "";
    const t = window.setTimeout(() => setGone(true), 650);
    return () => window.clearTimeout(t);
  }, [leaving]);

  if (gone) return null;
  return (
    <div
      aria-hidden
      onPointerDown={() => setLeaving(true)}
      className={`intro-overlay fixed inset-0 z-[90] flex flex-col overflow-hidden bg-ink text-paper transition-transform duration-[600ms] ease-[cubic-bezier(.76,0,.24,1)] motion-reduce:transition-none ${leaving ? "-translate-y-full" : ""}`}
    >
      {/* Very dark B/W atmosphere only — the word is the picture. */}
      <img src={asset(poster)} alt="" width={1600} height={900} loading="eager" fetchPriority="high" decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale contrast-125 brightness-[0.6]" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/70" />
      <div className="wrap relative z-10 flex w-full flex-1 flex-col pb-8 pt-8 md:pb-10 md:pt-10">
        <div className="intro-fade flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
          <p className="mono text-paper/70">Creative technology studio</p>
          <p className="mono hidden text-paper/50 sm:block">10 departments · One studio</p>
        </div>
        <div className="my-auto py-10">
          <div className="overflow-hidden">
            <p className="intro-word display select-none whitespace-nowrap text-[clamp(3.1rem,14.2vw,13rem)] leading-[0.85] tracking-[-0.045em] text-paper">
              JASLINDA
            </p>
          </div>
          <div className="mt-4 flex items-center gap-5 md:mt-5">
            <span className="intro-rule h-[3px] min-w-0 flex-1 bg-paper" />
            <span className="intro-fade-late mono text-[0.8rem] tracking-[0.55em] text-paper">Agency</span>
            <span className="intro-rule h-[3px] w-10 shrink-0 bg-paper/40" />
          </div>
        </div>
        <div className="intro-fade-late flex items-center justify-between gap-6">
          <p className="mono text-paper/50">Built to be chosen.</p>
          <p className="mono text-paper/40">Tap to skip</p>
        </div>
      </div>
    </div>
  );
}

function HeroBackdrop({ video }: { video: HeroVideo }) {
  const videoEl = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  // Load the background film late and only when it costs the visitor
  // nothing they did not choose: after idle, muted, no reduced-motion,
  // no data-saver, and only in browsers that can actually decode it.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    const probe = document.createElement("video");
    if (!probe.canPlayType('video/mp4; codecs="avc1.64001F"')) return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const chosen = mobile && video.srcMobile ? video.srcMobile : video.src;
    let idle = 0;
    const timer = window.setTimeout(() => setSrc(asset(chosen)), 900);
    if ("requestIdleCallback" in window) {
      idle = window.requestIdleCallback(() => setSrc(asset(chosen)), { timeout: 2500 });
    }
    return () => {
      window.clearTimeout(timer);
      if (idle && "cancelIdleCallback" in window) window.cancelIdleCallback(idle);
    };
  }, [video.src, video.srcMobile]);

  // Play only while the opening is on screen; pause the moment it leaves.
  useEffect(() => {
    const el = videoEl.current;
    if (!el || !src || failed) return;
    if (typeof IntersectionObserver === "undefined") {
      void el.play().catch(() => {});
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) void el.play().catch(() => {});
          else el.pause();
        }
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src, failed]);

  // Purely atmospheric: low opacity + blur so any text frames inside the
  // film dissolve into illegible texture behind the crisp hero copy
  // (the giant JASLINDA belongs to the intro title screen only).
  // hero-drift's scale(1.04→1.14) covers the blur bleed at the edges.
  const treatment = "hero-drift absolute inset-0 h-full w-full object-cover opacity-30 blur-[5px] grayscale contrast-125 brightness-[0.65]";
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-ink">
      {/* Poster is the first paint and the reduced-motion / data-saver /
          codec-less fallback: a sharp black-and-white still. */}
      <img
        src={asset(video.poster)}
        alt=""
        width={1600}
        height={900}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className={treatment}
      />
      {src && !failed && (
        <video
          ref={videoEl}
          className={treatment}
          src={src}
          poster={asset(video.poster) || undefined}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          onError={() => setFailed(true)}
        />
      )}
      {/* Legibility: a strong black veil overall, deepest at the foot
          where the offer sits and at the left where the heading sits,
          so the blurred film never competes with the hero copy. */}
      <div className="absolute inset-0 bg-ink/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/35 to-ink/60" />
    </div>
  );
}

export function HomepageHero({
  projects,
  video,
  eyebrow,
  statement,
  services,
  clientCount,
  sampleCount,
}: {
  projects: HeroProject[];
  video: HeroVideo;
  eyebrow: string;
  statement: string;
  services: HeroServiceChip[];
  clientCount: number;
  sampleCount: number;
}) {
  return (
    <>
      <IntroTitle poster={video.poster} />
      <section className="env-ink relative flex min-h-svh flex-col overflow-hidden" aria-label="Jaslinda Agency">
        <HeroBackdrop video={video} />
        <div className="wrap relative z-10 flex w-full flex-1 flex-col pb-8 pt-[calc(var(--header-h)+1.75rem)] md:pb-10">
          {/* Tiny labels, sharp rules — the frame around the brand word. */}
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
            <Eyebrow>{eyebrow}</Eyebrow>
            <p className="mono hidden text-paper/70 sm:block">10 departments · Real client work first</p>
          </div>

          <div className="mt-auto pt-16 md:pt-24">
            <div aria-hidden className="flex items-center gap-5">
              <span className="h-[3px] w-14 shrink-0 bg-paper" />
              <span className="mono text-paper/70">Websites · AI · Video · Branding · Marketing · Publishing</span>
            </div>
            <div className="mt-8 grid gap-x-10 gap-y-9 md:mt-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h1 className="display max-w-[10ch] text-[clamp(3.4rem,7.2vw,6.75rem)] leading-[0.95]">
                  Built to be <span className="accent-word">chosen.</span>
                </h1>
                <p className="mt-6 max-w-md border-l-[3px] border-paper pl-4 text-[15px] font-medium leading-relaxed text-paper/90">
                  For service businesses and growing brands that need more than one digital discipline done well.
                </p>
                <div className="mt-8"><Ctas dark /></div>
              </div>
              <div className="lg:col-span-6 lg:pl-6">
                <p className="max-w-2xl text-[1.05rem] leading-relaxed text-paper/85 md:text-lg">{statement}</p>
                <dl className="mt-7 grid max-w-2xl grid-cols-3 border-t border-paper/25">
                  {[
                    [String(clientCount), "real client projects"],
                    [String(sampleCount), "labelled samples & concepts"],
                    ["10", "departments, one studio"],
                  ].map(([n, label]) => (
                    <div key={label} className="border-r border-paper/15 py-4 pr-3 last:border-r-0 sm:pr-5">
                      <dt className="sr-only">{label}</dt>
                      <dd className="display text-4xl leading-none sm:text-5xl">{n}</dd>
                      <dd className="mt-2 text-[13px] leading-snug text-paper/65">{label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2" aria-label="What we do">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="chip-accent mono inline-flex items-center gap-2 rounded-[8px] px-3.5 py-2">
                    <span aria-hidden className="chip-dot h-2 w-2 shrink-0 rounded-[2px]" />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t border-paper/20 pt-5">
              <a href="#intro" className="group inline-flex items-center gap-3 text-paper">
                <span aria-hidden className="grid h-10 w-10 place-items-center rounded-[8px] border border-paper/40 transition-colors duration-300 group-hover:bg-paper group-hover:text-ink motion-reduce:transition-none">↓</span>
                <span className="mono">Scroll — tour the studio</span>
              </a>
              <p className="mono max-w-md text-right leading-relaxed text-paper/55">
                Background film: illustrative stock footage, not our studio or team
              </p>
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 z-10 h-1.5 bg-paper" />
      </section>

      {/* Real client work, immediately after the opening. */}
      <section className="ruled relative overflow-hidden bg-paper py-14 text-ink md:py-20" aria-label="Real client work">
        <div className="wrap relative grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Proof before promises</Eyebrow>
            <h2 className="display mt-6 max-w-[12ch] text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.02]">
              Real client work, <span className="accent-word">first.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">
              Live websites for real businesses, shown before every sample and concept — and every sample is
              labelled honestly, so you can judge the standard before you ever speak to us.
            </p>
            <Link href="/work" className="btn btn-ghost mt-7">See all real client work <span className="arrow">→</span></Link>
          </div>
          <div className="lg:col-span-8 lg:pl-4">
            <EditorialCards projects={projects} />
          </div>
        </div>
      </section>

      {/* Welcome film — the full film, opt-in with sound, never a gate. */}
      <section className="env-ink ruled relative overflow-hidden py-14 md:py-20" aria-label="Welcome film">
        <div className="wrap relative grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>The welcome film</Eyebrow>
            <h2 className="display mt-6 max-w-[12ch] text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.02]">
              See the studio <span className="accent-word">in motion.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/75">
              Websites, video, branding, automation and publishing — one team, one brief, one standard. Watch the film when you want the showreel; the offer above is the short version.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FilmFrame video={video} caption="Our welcome film — optional, sound off until you choose it." />
          </div>
        </div>
      </section>
    </>
  );
}

/** Sample A — cinematic, portfolio-led. Ready to lift onto the homepage. */
export function HeroSampleA({ projects, video }: SampleProps) {
  const marquee = [...projects, ...projects];
  return (
    <SampleShell
      id="sample-a"
      letter="A"
      name="Cinematic portfolio"
      description="The showreel feeling, disciplined: bold Archivo type on black, the film as a framed object, and real client work moving beneath the offer."
    >
      <div className="env-ink ruled relative overflow-hidden pb-28 pt-14 md:pb-32 md:pt-20">
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Websites + automation for service businesses</Eyebrow>
            <h3 className="display mt-7 max-w-[11ch] text-[clamp(2.75rem,5.4vw,4.9rem)] leading-[0.98]">
              Websites that <span className="accent-word">win work.</span>
            </h3>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/75">
              Jaslinda is a creative technology studio for service businesses. We design premium websites with a clear offer and an easy booking or enquiry path, then connect the automation behind them — replies, reminders and follow-up — so visitors understand what you do, trust what they see, and actually get in touch while you are busy doing the work.
            </p>
            <div className="mt-9"><Ctas dark /></div>
            <p className="mono mt-9 text-paper/60">7 real client projects · samples labelled honestly</p>
          </div>
          <div className="lg:col-span-6 lg:pl-4">
            <FilmFrame video={video} caption="Our welcome film — proof you can choose to watch." />
          </div>
        </div>

        <div className="relative mt-16 md:mt-20">
          <div className="wrap mb-5 flex items-baseline justify-between gap-6">
            <p className="mono text-paper/65">Selected real client work</p>
            <Link href="/work" className="mono text-paper underline underline-offset-4">Full portfolio</Link>
          </div>
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
            <div className="marquee gap-5 pr-5" style={{ ["--dur" as string]: "58s" }}>
              {marquee.map((project, i) => (
                <div key={`${project.slug}-${i}`} aria-hidden={i >= projects.length} className="w-[78vw] max-w-[340px] shrink-0 sm:w-[340px]">
                  {/* Samples page only — never eager; the homepage lead card is the sole high-priority image. */}
                  <ProjectCard project={project} decorative={i >= projects.length} />
                </div>
              ))}
            </div>
          </div>
          <p className="wrap mono mt-7 leading-relaxed text-paper/55">
            {projects.map((p) => p.title).join("  ·  ")}
          </p>
        </div>
      </div>
    </SampleShell>
  );
}

/** Sample B — editorial split on white. Chosen for the homepage (see HomepageHero). */
export function HeroSampleB({ projects }: SampleProps) {
  return (
    <SampleShell
      id="sample-b"
      letter="B"
      name="Editorial split"
      description="A magazine cover for the agency: white space, bold Archivo type, a black rule, and real client websites in squared browser frames."
      dark={false}
    >
      <div className="ruled relative overflow-hidden bg-paper pb-28 pt-14 text-ink md:pb-32 md:pt-20">
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Jaslinda Agency · Creative technology studio</Eyebrow>
            <h3 className="display mt-7 max-w-[11ch] text-[clamp(2.9rem,5.4vw,4.9rem)] leading-[0.98]">
              Built to be <span className="accent-word">chosen.</span>
            </h3>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/70">
              A beautiful website is only the beginning. Jaslinda pairs premium design with the systems behind it — clear services, simple booking and enquiry routes, and thoughtful automation that replies and follows up — so a service business does not just look established online, it turns attention into real conversations and booked work.
            </p>
            <div className="mt-9"><Ctas /></div>
            <dl className="mt-9 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
              {[["7", "real client projects"], ["15", "labelled samples"], ["1", "shared brief"]].map(([n, label], i) => (
                <div key={label} className="rounded-[14px] border border-ink/10 bg-paper-2 p-4 shadow-[0_18px_36px_-24px_rgba(10,10,10,.35)] sm:p-5">
                  <dt className="sr-only">{label}</dt>
                  <dd className="display flex items-baseline gap-2 text-4xl leading-none sm:text-5xl">
                    {n}
                    <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-[2px] ${["bg-ink", "bg-ink/50", "bg-ink/25"][i]}`} />
                  </dd>
                  <dd className="mt-2 text-[13px] leading-snug text-ink/60">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <EditorialCards projects={projects} />
          </div>
        </div>
      </div>
    </SampleShell>
  );
}

/** Sample C — dark luxury minimal. Ready to lift onto the homepage. */
export function HeroSampleC({ projects, video }: SampleProps) {
  return (
    <SampleShell
      id="sample-c"
      letter="C"
      name="Dark luxury minimal"
      description="Quiet confidence: centred bold type on black, thin rules, the film framed like artwork, and a restrained strip of real portfolio thumbnails."
    >
      <div className="env-ink ruled relative overflow-hidden pb-32 pt-16 md:pt-24">
        <div className="wrap relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mono flex items-center justify-center gap-4 text-paper/70">
              <span aria-hidden className="h-px w-10 bg-paper/30" />
              Websites · Automation · Creative technology
              <span aria-hidden className="h-px w-10 bg-paper/30" />
            </p>
            <h3 className="display mt-8 text-[clamp(2.75rem,5vw,4.75rem)] leading-[1.0]">
              Made to be
              <span className="accent-word block">remembered.</span>
            </h3>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-paper/75">
              Creative thinking, digital execution. Jaslinda designs premium websites for service businesses and connects them to booking, enquiry and follow-up automation — work that is felt, found and used, with real client projects below and every sample honestly labelled, so you can judge the standard before you ever speak to us.
            </p>
            <div className="mt-9 flex justify-center"><Ctas dark secondary="View the portfolio" /></div>
          </div>

          <div className="mx-auto mt-14 max-w-4xl md:mt-16">
            <FilmFrame video={video} caption="Welcome film · optional, sound off until you choose it" tall />
          </div>

          <div className="mt-14 border-t border-paper/15 pt-7 md:mt-16">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
              <p className="mono text-paper/65">Real client portfolio</p>
              <p className="mono text-paper/50">7 client projects · concepts labelled separately</p>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link href={`/work/${project.slug}`} className="group block" aria-label={`${project.title} — real client project`}>
                    <span className="block aspect-[4/3] overflow-hidden rounded-[10px] border border-paper/15 bg-paper-2">
                      <img
                        src={asset(project.mobileImage || project.image)}
                        alt={`${project.title} website`}
                        width={800}
                        height={600}
                        loading="lazy"
                        fetchPriority="low"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                      />
                    </span>
                    <span className="mt-2.5 block break-words text-sm font-semibold leading-snug text-paper/85">{project.title}</span>
                    <span className="block break-words text-xs leading-snug text-paper/55">{project.sector}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SampleShell>
  );
}
