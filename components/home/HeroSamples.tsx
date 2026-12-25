"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/base";
import JBlock from "@/components/ui/JBlock";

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
      <div className={`border-y ${dark ? "border-mist/15 bg-navy text-mist" : "border-navy/10 bg-white text-navy"}`}>
        <div className="wrap flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-5">
          <h2 id={`${id}-title`} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className={`mono ${dark ? "text-lime" : "text-blue"}`}>Sample {letter}</span>
            <span className="display-serif text-2xl md:text-3xl">{name}</span>
          </h2>
          <p className={`max-w-xl text-sm leading-relaxed ${dark ? "text-mist/70" : "text-navy/65"}`}>{description}</p>
          <p className={`mono w-full sm:w-auto ${dark ? "text-lime" : "text-blue"}`}>Choose this direction → tell Muse “{letter}”</p>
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
        <span aria-hidden className="btn-dot" />
        Start a project <span className="arrow">→</span>
      </Link>
      <Link href="/work" className={`btn btn-ghost ${dark ? "border-mist/40 text-mist" : ""}`}>
        {secondary}
      </Link>
    </div>
  );
}

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`eyebrow flex items-center gap-2.5 ${dark ? "text-mist/80" : "text-navy/70"}`}>
      <span aria-hidden className={`h-1.5 w-1.5 shrink-0 rounded-full ${dark ? "bg-lime" : "bg-blue"}`} />
      {children}
    </p>
  );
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
    <figure className="rounded-[24px] bg-white p-2 shadow-[0_40px_80px_-40px_rgba(10,28,56,.55)]">
      <div className={`relative w-full overflow-hidden rounded-[18px] bg-navy ${tall ? "aspect-[16/10]" : "aspect-video"}`}>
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
            className="group absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-navy/10 text-left text-white"
            aria-label="Play the Jaslinda Agency welcome film, sound off"
          >
            <span className="absolute bottom-5 left-5 flex items-center gap-4 md:bottom-7 md:left-7">
              <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-lime text-navy shadow-xl transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg>
              </span>
              <span>
                <span className="display-serif block text-2xl">Watch the film</span>
                <span className="mono mt-1 block text-mist/80">Optional · sound off</span>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm text-navy/65">
        <span>{caption} Illustrative film — stock footage and AI voice-over, not footage of our studio or team.{failed ? " This browser can’t play the film; the poster above is a still from it." : ""}</span>
        <span className="mono text-blue">Jaslinda Agency</span>
      </figcaption>
    </figure>
  );
}

/** A real client website in a white browser frame — chrome bar, honest badge. */
function ProjectCard({ project, className = "", eager = false, decorative = false }: { project: HeroProject; className?: string; eager?: boolean; decorative?: boolean }) {
  const cardClass = `group block overflow-hidden rounded-[20px] border border-navy/10 bg-white text-navy shadow-[0_30px_60px_-32px_rgba(10,28,56,.45)] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className}`;
  const inner = (
    <>
      <span className="flex items-center gap-2 border-b border-navy/10 bg-white px-3.5 py-2.5">
        <span aria-hidden className="flex shrink-0 gap-1.5">
          <span className="h-2 w-2 rounded-full bg-navy/25" />
          <span className="h-2 w-2 rounded-full bg-blue" />
          <span className="h-2 w-2 rounded-full bg-lime" />
        </span>
        <span title={`${project.title} · ${project.sector}`} className="min-w-0 flex-1 truncate rounded-full bg-mist px-3 py-1 text-[11px] font-medium text-navy/60">
          {project.title} · {project.sector}
        </span>
      </span>
      <span className="relative block aspect-[16/10] overflow-hidden bg-mist">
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
          <span className="mt-0.5 block break-words text-sm leading-snug text-navy/60">{project.sector}</span>
        </span>
        <span className="mono shrink-0 rounded-full bg-lime px-2.5 py-1 text-navy">Client work</span>
        <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-navy/15 text-sm transition-all duration-500 group-hover:bg-navy group-hover:text-lime motion-reduce:transition-none">→</span>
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
 * Real client cards staggered around the J block — shared by Sample B and the
 * homepage hero. Only the homepage instance passes `priority`, so exactly one
 * image on the page (the lead hero card, the likely LCP element) is eager +
 * fetchPriority="high"; every other card image is lazy + low priority.
 */
function EditorialCards({ projects, priority = false }: { projects: HeroProject[]; priority?: boolean }) {
  const [lead, second, third] = [projects[5] ?? projects[0], projects[1] ?? projects[0], projects[2] ?? projects[0]];
  if (!lead) return null;
  return (
    <div className="relative" aria-label="Real client portfolio">
      {/* Lead card is inset from the left so the J block sits in the empty
          column beside it — inside the hero, clear of the fixed header and
          never over card text. Everything is in normal flow, so no card can
          be clipped by the header or by a fixed-height container. */}
      <div className="relative">
        <ProjectCard project={lead} className="relative z-[1] ml-auto sm:w-[86%] lg:w-[82%]" eager={priority} />
        <div aria-hidden className="pointer-events-none absolute left-0 top-3 z-[2] hidden h-20 w-20 -rotate-6 sm:block lg:h-[4.5rem] lg:w-[4.5rem] xl:h-24 xl:w-24">
          <JBlock className="h-full w-full" />
        </div>
      </div>
      <div className="mt-5 grid items-start gap-5 sm:grid-cols-2">
        {second && <ProjectCard project={second} />}
        {third && <ProjectCard project={third} className="sm:mt-8" />}
      </div>
      <p className="eyebrow mt-5 text-navy/55">Real client websites · no invented results</p>
    </div>
  );
}

export type HeroServiceChip = { label: string; href: string; accent?: string };

/**
 * Homepage hero — short professional heading, long description, department
 * chips, real client portfolio cards, honest stats. The welcome film follows
 * as an opt-in navy band (poster, play button, sound off, never autoplay).
 */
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
      <section className="blueprint-light relative overflow-hidden bg-mist pb-16 pt-[calc(var(--header-h)+2.5rem)] text-navy md:pb-20 md:pt-[calc(var(--header-h)+3.5rem)]" aria-label="Jaslinda Agency">
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="display-serif mt-7 max-w-[11ch] text-[clamp(3rem,6vw,5.25rem)] leading-[0.98]">
              Built to be <span className="accent-word">chosen.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy/70">{statement}</p>
            <p className="mt-5 flex max-w-xl items-start gap-2.5 text-[15px] font-medium leading-relaxed text-navy/80">
              <span aria-hidden className="mt-[0.45em] h-2 w-2 shrink-0 rounded-full bg-lime ring-1 ring-navy/20" />
              For service businesses and growing brands that need more than one digital discipline done well.
            </p>
            <div className="mt-7"><Ctas /></div>
            <ul className="mt-7 flex max-w-xl flex-wrap gap-2" aria-label="What we do">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="chip-accent mono inline-flex items-center gap-2 rounded-full px-3.5 py-2"
                    style={{ ["--chip" as string]: s.accent ?? "#2451E6" }}
                  >
                    <span aria-hidden className="chip-dot h-1.5 w-1.5 shrink-0 rounded-full" />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
            <dl className="mt-9 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
              {[
                [String(clientCount), "real client projects"],
                [String(sampleCount), "labelled samples & concepts"],
                ["10", "departments, one studio"],
              ].map(([n, label], i) => (
                <div key={label} className="rounded-[20px] border border-navy/10 bg-white p-4 shadow-[0_18px_36px_-24px_rgba(10,28,56,.35)] sm:p-5">
                  <dt className="sr-only">{label}</dt>
                  <dd className="display-serif flex items-baseline gap-2 text-4xl leading-none sm:text-5xl">
                    {n}
                    <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${i === 1 ? "bg-blue" : "bg-lime"}`} />
                  </dd>
                  <dd className="mt-2 text-[13px] leading-snug text-navy/60">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-6 lg:pl-4">
            <EditorialCards projects={projects} priority />
          </div>
        </div>
      </section>

      {/* Welcome film — proof a visitor can choose to watch, never a gate. */}
      <section className="blueprint relative overflow-hidden bg-navy py-14 text-mist md:py-20" aria-label="Welcome film">
        <div className="wrap relative grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow dark>The welcome film</Eyebrow>
            <h2 className="display-serif mt-6 max-w-[12ch] text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.02]">
              See the studio <span className="serif-i text-lime">in motion.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-mist/75">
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
      description="The showreel feeling, disciplined: refined type, the film as a framed object, and real client work moving beneath the offer."
    >
      <div className="blueprint relative overflow-hidden bg-navy pb-28 pt-14 text-mist md:pb-32 md:pt-20">
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow dark>Websites + automation for service businesses</Eyebrow>
            <h3 className="display-serif mt-7 max-w-[11ch] text-[clamp(2.75rem,5.4vw,4.9rem)] leading-[0.98]">
              Websites that <span className="serif-i text-lime">win work.</span>
            </h3>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-mist/75">
              Jaslinda is a creative technology studio for service businesses. We design premium websites with a clear offer and an easy booking or enquiry path, then connect the automation behind them — replies, reminders and follow-up — so visitors understand what you do, trust what they see, and actually get in touch while you are busy doing the work.
            </p>
            <div className="mt-9"><Ctas dark /></div>
            <p className="mono mt-9 text-mist/60">7 real client projects · samples labelled honestly</p>
          </div>
          <div className="lg:col-span-6 lg:pl-4">
            <FilmFrame video={video} caption="Our welcome film — proof you can choose to watch." />
          </div>
        </div>

        <div className="relative mt-16 md:mt-20">
          <div className="wrap mb-5 flex items-baseline justify-between gap-6">
            <p className="mono text-mist/65">Selected real client work</p>
            <Link href="/work" className="mono text-mist underline underline-offset-4">Full portfolio</Link>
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
          <p className="wrap mono mt-7 leading-relaxed text-mist/55">
            {projects.map((p) => p.title).join("  ·  ")}
          </p>
        </div>
      </div>
    </SampleShell>
  );
}

/** Sample B — editorial split on mist. Chosen for the homepage (see HomepageHero). */
export function HeroSampleB({ projects }: SampleProps) {
  return (
    <SampleShell
      id="sample-b"
      letter="B"
      name="Editorial split"
      description="A magazine cover for the agency: calm mist space, serif-and-sans type, and real client websites staggered like printed plates."
      dark={false}
    >
      <div className="blueprint-light relative overflow-hidden bg-mist pb-28 pt-14 text-navy md:pb-32 md:pt-20">
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Jaslinda Agency · Creative technology studio</Eyebrow>
            <h3 className="display-serif mt-7 max-w-[11ch] text-[clamp(2.9rem,5.4vw,4.9rem)] leading-[0.98]">
              Built to be <span className="accent-word">chosen.</span>
            </h3>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-navy/70">
              A beautiful website is only the beginning. Jaslinda pairs premium design with the systems behind it — clear services, simple booking and enquiry routes, and thoughtful automation that replies and follows up — so a service business does not just look established online, it turns attention into real conversations and booked work.
            </p>
            <div className="mt-9"><Ctas /></div>
            <dl className="mt-9 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
              {[["7", "real client projects"], ["15", "labelled samples"], ["1", "shared brief"]].map(([n, label]) => (
                <div key={label} className="rounded-[20px] border border-navy/10 bg-white p-4 shadow-[0_18px_36px_-24px_rgba(10,28,56,.35)] sm:p-5">
                  <dt className="sr-only">{label}</dt>
                  <dd className="display-serif text-4xl leading-none sm:text-5xl">{n}</dd>
                  <dd className="mt-2 text-[13px] leading-snug text-navy/60">{label}</dd>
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
      description="Quiet confidence: centred type, thin rules, the film framed like artwork, and a restrained strip of real portfolio thumbnails."
    >
      <div className="blueprint relative overflow-hidden bg-navy pb-32 pt-16 text-mist md:pt-24">
        <div className="wrap relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mono flex items-center justify-center gap-4 text-mist/70">
              <span aria-hidden className="h-px w-10 bg-mist/30" />
              Websites · Automation · Creative technology
              <span aria-hidden className="h-px w-10 bg-mist/30" />
            </p>
            <h3 className="display-serif mt-8 text-[clamp(2.75rem,5vw,4.75rem)] leading-[1.0]">
              Made to be
              <span className="serif-i block text-lime">remembered.</span>
            </h3>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-mist/75">
              Creative thinking, digital execution. Jaslinda designs premium websites for service businesses and connects them to booking, enquiry and follow-up automation — work that is felt, found and used, with real client projects below and every sample honestly labelled, so you can judge the standard before you ever speak to us.
            </p>
            <div className="mt-9 flex justify-center"><Ctas dark secondary="View the portfolio" /></div>
          </div>

          <div className="mx-auto mt-14 max-w-4xl md:mt-16">
            <FilmFrame video={video} caption="Welcome film · optional, sound off until you choose it" tall />
          </div>

          <div className="mt-14 border-t border-mist/15 pt-7 md:mt-16">
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
              <p className="mono text-mist/65">Real client portfolio</p>
              <p className="mono text-mist/50">7 client projects · concepts labelled separately</p>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link href={`/work/${project.slug}`} className="group block" aria-label={`${project.title} — real client project`}>
                    <span className="block aspect-[4/3] overflow-hidden rounded-[16px] border border-mist/15 bg-white">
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
                    <span className="mt-2.5 block break-words text-sm font-semibold leading-snug text-mist/85">{project.title}</span>
                    <span className="block break-words text-xs leading-snug text-mist/55">{project.sector}</span>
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
