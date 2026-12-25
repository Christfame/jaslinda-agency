import Link from "next/link";
import Magnetic from "@/components/motion/Magnetic";
import JBlock from "@/components/ui/JBlock";

const NEEDS = [
  "Websites",
  "AI agents & automation",
  "Video",
  "Branding",
  "Social & marketing",
  "E-commerce",
  "Publishing & editing",
  "SEO & strategy",
  "Virtual assistance",
  "Travel & hospitality",
] as const;

const TRUST = [
  "Real client work shown first",
  "Samples labelled honestly",
  "One brief across every department",
] as const;

export default function FinalCTA({ headline = "Have an idea? Let's make something remarkable.", button = "Start a project", service }: { headline?: string; button?: string; service?: string }) {
  const [q, rest] = headline.includes("?") ? [headline.split("?")[0] + "?", headline.split("?").slice(1).join("?").trim()] : ["", headline];
  const href = service ? `/contact?service=${encodeURIComponent(service)}` : "/contact";
  return (
    <section className="blueprint-light section-pad-sm relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-blue/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-lime/25 blur-3xl" />
      <div className="wrap relative">
        <div className="card relative overflow-hidden rounded-[28px] p-7 md:p-12">
          <JBlock className="pointer-events-none absolute bottom-0 right-6 hidden h-56 w-auto rotate-3 opacity-95 lg:block xl:h-64" />
          <div className="relative max-w-3xl lg:max-w-[42rem]">
            <p className="eyebrow"><span aria-hidden className="dot" />{service ? "Enquire" : "Start a project"}</p>
            <h2 className="mt-6">
              {q && <span data-split className="serif-i block text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.05] text-blue">{q}</span>}
              <span data-split className="display-serif mt-2 block text-[clamp(2.7rem,6.5vw,5.6rem)] text-navy">{rest}</span>
            </h2>

            {!service && (
              <div className="mt-8">
                <p className="mono mb-4 text-slate">What do you need?</p>
                <ul className="flex max-w-2xl flex-wrap gap-2.5">
                  {NEEDS.map((label) => (
                    <li key={label}>
                      <Link href={`/contact?service=${encodeURIComponent(`${label} (general)`)}`} className="chip bg-white text-navy">
                        <span aria-hidden className="chip-dot" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2.5 text-sm text-slate">
              {TRUST.map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-lime ring-1 ring-navy/20" />
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.4}>
                <Link href={href} data-cursor="Let's go" className="btn btn-solid !px-8 !py-4 text-base">
                  <span aria-hidden className="btn-dot" />
                  {button}
                  <span className="arrow">→</span>
                </Link>
              </Magnetic>
              <Magnetic strength={0.5}>
                <Link
                  href={href}
                  aria-label={`${button} — go to the contact page`}
                  className="group grid h-14 w-14 place-items-center rounded-full border border-navy/15 bg-lime text-xl text-navy shadow-[0_16px_32px_-18px_rgba(10,28,56,.5)] transition-colors duration-300 hover:bg-navy hover:text-mist"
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
