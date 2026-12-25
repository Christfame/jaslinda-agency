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
      <div className={`border-y ${dark ? "border-paper/15 bg-ink text-paper" : "border-ink/15 bg-paper text-ink"}`}>
        <div className="wrap flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-5">
          <h2 id={`${id}-title`} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="mono text-vermilion">Sample {letter}</span>
            <span className="display text-2xl tracking-[-0.03em] md:text-3xl">{name}</span>
          </h2>
          <p className={`max-w-xl text-sm leading-relaxed ${dark ? "text-paper/70" : "text-ink/70"}`}>{description}</p>
          <p className="mono w-full text-vermilion sm:w-auto">Choose this direction → tell Muse “{letter}”</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function Ctas({ dark = true, secondary = "See real client work" }: { dark?: boolean; secondary?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link href="/contact" className="btn btn-solid">
        Start a project <span className="arrow">→</span>
      </Link>
      <Link href="/work" className={`ulink py-3 font-semibold ${dark ? "text-paper" : "text-ink"}`}>
        {secondary}
      </Link>
    </div>
  );
}

function Eyebrow({ children, dark = true }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`mono flex items-center gap-3 ${dark ? "text-paper/80" : "text-ink/70"}`}>
      <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-vermilion" />
      {children}
    </p>
  );
}

function FilmFrame({ video, caption, tall = false }: { video: HeroVideo; caption: string; tall?: boolean }) {
  const videoEl = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [src, setSrc] = useState(video.src);
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches && video.srcMobile) setSrc(video.srcMobile);
  }, [video.srcMobile]);

  const play = () => {
    setPlaying(true);
    requestAnimationFrame(() => void videoEl.current?.play().catch(() => setPlaying(false)));
  };

  return (
    <figure className="overflow-hidden rounded-[20px] border border-paper/20 bg-ink-2 shadow-[0_50px_100px_-50px_rgba(0,0,0,.9)]">
      <div className={`relative w-full ${tall ? "aspect-[16/10]" : "aspect-video"}`}>
        <video
          ref={videoEl}
          className="absolute inset-0 h-full w-full object-cover"
          src={asset(src)}
          poster={asset(video.poster) || undefined}
          muted
          playsInline
          preload="none"
          controls={playing}
          onEnded={() => setPlaying(false)}
          aria-label="Jaslinda Agency welcome film"
        />
        {!playing && (
          <button
            type="button"
            onClick={play}
            className="group absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10 text-left text-paper"
            aria-label="Play the Jaslinda Agency welcome film, sound off"
          >
            <span className="absolute bottom-5 left-5 flex items-center gap-4 md:bottom-7 md:left-7">
              <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-paper text-ink shadow-xl transition-transform duration-500 group-hover:scale-105">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg>
              </span>
              <span>
                <span className="display block text-2xl tracking-[-0.03em]">Watch the film</span>
                <span className="mono mt-1 block text-paper/75">Optional · sound off</span>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 text-sm text-paper/70">
        <span>{caption}</span>
        <span className="mono text-paper/50">Jaslinda Agency</span>
      </figcaption>
    </figure>
  );
}

function ProjectCard({ project, className = "", eager = false, decorative = false }: { project: HeroProject; className?: string; eager?: boolean; decorative?: boolean }) {
  const cardClass = `group block overflow-hidden rounded-[18px] border border-paper/15 bg-ink-2 text-paper shadow-[0_35px_70px_-35px_rgba(0,0,0,.85)] ${className}`;
  const inner = (
    <>
      <span className="relative block aspect-[16/10] overflow-hidden">
        <img
          src={asset(project.image)}
          alt={`${project.title} website`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
        />
        <span className="mono absolute left-3 top-3 rounded-full bg-ink/75 px-3 py-1.5 text-paper backdrop-blur">Client work</span>
      </span>
      <span className="flex items-baseline justify-between gap-4 px-4 py-3.5">
        <span className="min-w-0">
          <strong className="block truncate text-[0.95rem]">{project.title}</strong>
          <span className="mt-0.5 block truncate text-sm text-paper/60">{project.sector}</span>
        </span>
        <span aria-hidden className="shrink-0 text-vermilion transition-transform duration-500 group-hover:translate-x-1">→</span>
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

/** Real client cards stacked like printed plates — shared by Sample B and the homepage hero. */
function EditorialCards({ projects }: { projects: HeroProject[] }) {
  const [lead, second, third] = [projects[5] ?? projects[0], projects[1] ?? projects[0], projects[2] ?? projects[0]];
  if (!lead) return null;
  return (
    <div className="relative lg:min-h-[620px]" aria-label="Real client portfolio">
      <div className="grid gap-5 sm:grid-cols-2 lg:block">
        <ProjectCard project={lead} className="sm:col-span-2 lg:absolute lg:right-0 lg:top-0 lg:w-[78%] lg:rotate-[1.5deg]" eager />
        {second && <ProjectCard project={second} className="lg:absolute lg:bottom-0 lg:left-0 lg:w-[58%] lg:-rotate-[2deg]" />}
        {third && <ProjectCard project={third} className="lg:absolute lg:bottom-10 lg:right-2 lg:w-[46%] lg:rotate-[2.5deg]" />}
      </div>
      <p className="mono mt-6 text-ink/55 lg:absolute lg:-bottom-10 lg:left-2 lg:mt-0">Real client websites · no invented results</p>
    </div>
  );
}

export type HeroServiceChip = { label: string; href: string };

/**
 * Homepage hero — the chosen Sample B editorial split, adapted to cover every
 * department: short professional heading, long description, service chips,
 * real client portfolio cards, honest stats. The welcome film follows as an
 * opt-in section (poster, play button, sound off, never autoplay).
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
      <section className="env-paper grain relative overflow-hidden pb-20 pt-[calc(var(--header-h)+2.5rem)] md:pb-28 md:pt-[calc(var(--header-h)+4rem)]" aria-label="Jaslinda Agency">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-vermilion/10 blur-3xl" />
        <div className="wrap relative z-[3] grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow dark={false}>{eyebrow}</Eyebrow>
            <h1 className="mt-8 max-w-[12ch] text-[clamp(2.7rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              Built to be <span className="serif-i font-normal">chosen.</span>
            </h1>
            <div aria-hidden className="mt-9 h-px w-24 bg-vermilion" />
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75">{statement}</p>
            <ul className="mt-8 flex max-w-xl flex-wrap gap-2" aria-label="What we do">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="mono inline-block rounded-full border border-ink/20 px-3.5 py-2 text-ink/75 transition-colors duration-300 hover:border-vermilion hover:text-vermilion"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-9"><Ctas dark={false} /></div>
            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-ink/15 pt-6">
              {[
                [String(clientCount), "real client projects"],
                [String(sampleCount), "labelled samples & concepts"],
                ["10", "departments, one studio"],
              ].map(([n, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="display text-4xl tracking-[-0.04em]">{n}</dd>
                  <dd className="mt-1 text-sm leading-snug text-ink/60">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-6">
            <EditorialCards projects={projects} />
          </div>
        </div>
      </section>

      {/* Welcome film — proof a visitor can choose to watch, never a gate. */}
      <section className="env-ink relative overflow-hidden py-16 md:py-20" aria-label="Welcome film">
        <div aria-hidden className="pointer-events-none absolute -right-48 -top-56 h-[32rem] w-[32rem] rounded-full bg-vermilion/15 blur-3xl" />
        <div className="wrap relative z-[3] grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>The welcome film</Eyebrow>
            <h2 className="mt-6 max-w-[12ch] text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              See the studio <span className="serif-i font-normal">in motion.</span>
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
      description="The showreel feeling, disciplined: refined type, the film as a framed object, and real client work moving beneath the offer."
    >
      <div className="env-ink grain relative overflow-hidden pb-28 pt-14 md:pb-32 md:pt-20">
        <div aria-hidden className="pointer-events-none absolute -right-48 -top-56 h-[36rem] w-[36rem] rounded-full bg-vermilion/15 blur-3xl" />
        <div className="wrap relative z-[3] grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Websites + automation for service businesses</Eyebrow>
            <h3 className="display mt-7 max-w-[11ch] text-[clamp(2.65rem,5.2vw,4.75rem)] leading-[0.98] tracking-[-0.04em]">
              Websites that <span className="serif-i font-normal tracking-[-0.02em]">win work.</span>
            </h3>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/75">
              Jaslinda is a creative technology studio for service businesses. We design premium websites with a clear offer and an easy booking or enquiry path, then connect the automation behind them — replies, reminders and follow-up — so visitors understand what you do, trust what they see, and actually get in touch while you are busy doing the work.
            </p>
            <div className="mt-9"><Ctas /></div>
            <p className="mono mt-9 text-paper/60">7 real client projects · samples labelled honestly</p>
          </div>
          <div className="lg:col-span-6 lg:pl-4">
            <FilmFrame video={video} caption="Our welcome film — proof you can choose to watch." />
          </div>
        </div>

        <div className="relative z-[3] mt-16 md:mt-20">
          <div className="wrap mb-5 flex items-baseline justify-between gap-6">
            <p className="mono text-paper/65">Selected real client work</p>
            <Link href="/work" className="ulink mono text-paper">Full portfolio</Link>
          </div>
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
            <div className="marquee gap-5 pr-5" style={{ ["--dur" as string]: "58s" }}>
              {marquee.map((project, i) => (
                <div key={`${project.slug}-${i}`} aria-hidden={i >= projects.length} className="w-[78vw] max-w-[340px] shrink-0 sm:w-[340px]">
                  <ProjectCard project={project} eager={i === 0} decorative={i >= projects.length} />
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

/** Sample B — editorial split on paper. Chosen for the homepage (see HomepageHero). */
export function HeroSampleB({ projects }: SampleProps) {
  return (
    <SampleShell
      id="sample-b"
      letter="B"
      name="Editorial split"
      description="A magazine cover for the agency: calm cream space, serif-and-sans type, and real client websites stacked like printed plates."
      dark={false}
    >
      <div className="env-paper grain relative overflow-hidden pb-28 pt-14 md:pb-32 md:pt-20">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-vermilion/10 blur-3xl" />
        <div className="wrap relative z-[3] grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow dark={false}>Jaslinda Agency · Creative technology studio</Eyebrow>
            <h3 className="mt-8 max-w-[12ch] text-[clamp(2.7rem,5vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              Built to be <span className="serif-i font-normal">chosen.</span>
            </h3>
            <div aria-hidden className="mt-9 h-px w-24 bg-vermilion" />
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75">
              A beautiful website is only the beginning. Jaslinda pairs premium design with the systems behind it — clear services, simple booking and enquiry routes, and thoughtful automation that replies and follows up — so a service business does not just look established online, it turns attention into real conversations and booked work.
            </p>
            <div className="mt-9"><Ctas dark={false} /></div>
            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-ink/15 pt-6">
              {[["7", "real client projects"], ["15", "labelled samples"], ["1", "shared brief"]].map(([n, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="display text-4xl tracking-[-0.04em]">{n}</dd>
                  <dd className="mt-1 text-sm leading-snug text-ink/60">{label}</dd>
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
      <div className="env-ink relative overflow-hidden pb-32 pt-16 md:pt-24">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[54rem] -translate-x-1/2 rounded-full bg-vermilion/10 blur-3xl" />
        <div className="wrap relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mono flex items-center justify-center gap-4 text-paper/70">
              <span aria-hidden className="h-px w-10 bg-paper/30" />
              Websites · Automation · Creative technology
              <span aria-hidden className="h-px w-10 bg-paper/30" />
            </p>
            <h3 className="mt-8 text-[clamp(2.6rem,4.8vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.04em]">
              Made to be
              <span className="serif-i block font-normal">remembered.</span>
            </h3>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-paper/72">
              Creative thinking, digital execution. Jaslinda designs premium websites for service businesses and connects them to booking, enquiry and follow-up automation — work that is felt, found and used, with real client projects below and every sample honestly labelled, so you can judge the standard before you ever speak to us.
            </p>
            <div className="mt-9 flex justify-center"><Ctas secondary="View the portfolio" /></div>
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
                    <span className="block aspect-[4/3] overflow-hidden rounded-xl border border-paper/15 bg-ink-2">
                      <img
                        src={asset(project.mobileImage || project.image)}
                        alt={`${project.title} website`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top opacity-90 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                      />
                    </span>
                    <span className="mt-2.5 block truncate text-sm font-semibold text-paper/85">{project.title}</span>
                    <span className="block truncate text-xs text-paper/55">{project.sector}</span>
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
