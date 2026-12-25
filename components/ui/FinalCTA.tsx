import Link from "next/link";
import Magnetic from "@/components/motion/Magnetic";

/** Department needs, each carrying its spectrum colour as a chip tick. */
const NEEDS = [
  ["Websites", "#F2471B"],
  ["AI agents & automation", "#7CF2C4"],
  ["Video", "#FF8A3D"],
  ["Branding", "#E23B6B"],
  ["Social & marketing", "#F4C06A"],
  ["E-commerce", "#1F6B4A"],
  ["Publishing & editing", "#9C2B1E"],
  ["SEO & strategy", "#2F6FED"],
  ["Virtual assistance", "#FF8A3D"],
  ["Travel & hospitality", "#7CF2C4"],
] as const;

/** Spectrum columns — the studio's colour coding as a quiet backdrop motif. */
const COLUMNS = ["#F2471B", "#FF8A3D", "#F4C06A", "#7CF2C4", "#1F6B4A", "#2F6FED", "#E23B6B", "#9C2B1E"];

const TRUST = [
  "Real client work shown first",
  "Samples labelled honestly",
  "One brief across every department",
] as const;

export default function FinalCTA({ headline = "Have an idea? Let's make something remarkable.", button = "Start a project", service }: { headline?: string; button?: string; service?: string }) {
  const [q, rest] = headline.includes("?") ? [headline.split("?")[0] + "?", headline.split("?").slice(1).join("?").trim()] : ["", headline];
  const href = service ? `/contact?service=${encodeURIComponent(service)}` : "/contact";
  return (
    <section className="surface-paper section-pad-sm relative overflow-hidden">
      <div className="wrap relative">
        <div className="card-ink relative overflow-hidden rounded-[14px]">
          <span aria-hidden className="spectrum-bar block h-2 w-full" />
          <div aria-hidden className="pointer-events-none absolute bottom-0 right-10 hidden items-end gap-2.5 lg:flex">
            {COLUMNS.map((c, i) => (
              <span key={c + i} className="w-5 rounded-t-[4px] opacity-90" style={{ background: c, height: `${5 + ((i * 37) % 9)}rem` }} />
            ))}
          </div>
          <div className="relative max-w-3xl p-7 md:p-12 lg:max-w-[42rem]">
            <p className="eyebrow">{service ? "Enquire" : "Start a project"}</p>
            <h2 className="mt-6">
              {q && <span data-split className="accent-word block text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.05]">{q}</span>}
              <span data-split className="display mt-2 block text-[clamp(2.7rem,6.5vw,5.6rem)] leading-[0.98] text-paper">{rest}</span>
            </h2>

            {!service && (
              <div className="mt-8">
                <p className="mono mb-4 text-paper/60">What do you need?</p>
                <ul className="flex max-w-2xl flex-wrap gap-2.5">
                  {NEEDS.map(([label, tick]) => (
                    <li key={label}>
                      <Link
                        href={`/contact?service=${encodeURIComponent(`${label} (general)`)}`}
                        className="chip border-paper/25 bg-ink-2 text-paper hover:border-vermilion"
                        style={{ ["--chip" as string]: tick }}
                      >
                        <span aria-hidden className="chip-dot h-2 w-2 rounded-[2px]" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2.5 text-sm text-paper/70">
              {TRUST.map((t, i) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ background: COLUMNS[i * 3] }} />
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.4}>
                <Link href={href} data-cursor="Let's go" className="btn btn-solid !px-8 !py-4 text-base">
                  {button}
                  <span className="arrow">→</span>
                </Link>
              </Magnetic>
              <Magnetic strength={0.5}>
                <Link
                  href={href}
                  aria-label={`${button} — go to the contact page`}
                  className="group grid h-14 w-14 place-items-center rounded-[10px] border border-paper/25 bg-vermilion text-xl text-paper shadow-[0_16px_32px_-18px_rgba(23,18,14,.5)] transition-colors duration-300 hover:bg-paper-2 hover:text-ink"
                >
                  <span aria-hidden className="transition-transform duration-500 group-hover:rotate-45">↗</span>
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
