import Link from "next/link";
import type { FaqItem } from "@/lib/faq";

/**
 * Answer-first SEO/AEO/GEO sections (server components, no client JS).
 *
 * FaqSection renders visible, accessible <details>/<summary> questions and
 * emits FAQPage JSON-LD generated from the exact same strings, so the
 * structured data always matches what a visitor can read on the page.
 * Render at most one FaqSection per page — duplicate FAQPage blocks for the
 * same questions are invalid. Content lives in lib/faq.ts; keep its honesty
 * rules when editing.
 *
 * AnswerCards is the companion pattern for pages that should lead with short
 * citable answers (and optional links onward) instead of an accordion. It
 * deliberately emits no structured data; pair it with FaqSection only when
 * the questions differ.
 */

// Department accent cycle (mirrors globals.css). `onPaper` variants are the
// darker, text-safe stops; `onInk` are the bright stops for dark sections.
const ACCENTS = [
  { onPaper: "#c9330d", onInk: "#ff8a3d" }, // vermilion / tangerine
  { onPaper: "#b81f52", onInk: "#e23b6b" }, // pink
  { onPaper: "#2f4bd7", onInk: "#7cf2c4" }, // azure / mint
  { onPaper: "#8a5a00", onInk: "#f4c06a" }, // gold
  { onPaper: "#1f6b4a", onInk: "#c6f432" }, // forest / lime
] as const;

const accentFor = (i: number, dark: boolean) => {
  const a = ACCENTS[i % ACCENTS.length];
  return dark ? a.onInk : a.onPaper;
};

function SectionHeading({
  eyebrow,
  title,
  dark,
}: {
  eyebrow: string;
  title: string;
  dark: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p className={`mono ${dark ? "text-gradient-light" : "text-gradient-brand"}`}>{eyebrow}</p>
      <h2 className="display fs-l mt-5">{title}</h2>
      <div aria-hidden className="accent-rule mt-8 h-[3px] w-28 rounded-full" />
    </div>
  );
}

export type FaqSectionProps = {
  faqs: FaqItem[];
  eyebrow?: string;
  title?: string;
  /** Ink environment instead of paper. Default: paper. */
  dark?: boolean;
  /** Anchor id for the section. Default: "faq". */
  id?: string;
};

export function FaqSection({
  faqs,
  eyebrow = "Questions, answered",
  title = "Everything you'd ask first.",
  dark = false,
  id = "faq",
}: FaqSectionProps) {
  if (faqs.length === 0) return null;

  // Built from the same objects rendered below — visible text and
  // structured data cannot drift apart. "<" is escaped so an answer can
  // never break out of the script element.
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }).replace(/</g, "\\u003c");

  return (
    <section id={id} aria-label={title} className={`relative overflow-hidden py-[12vh] ${dark ? "env-ink" : "env-paper"}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      {/* Soft department-colour glows, kept behind the text. */}
      <div aria-hidden className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#f2471b]/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#2f6fed]/10 blur-3xl" />

      <div className="wrap relative">
        <SectionHeading eyebrow={eyebrow} title={title} dark={dark} />

        <div className="mt-14 grid gap-x-16 lg:grid-cols-12">
          <div className={`lg:col-span-8 lg:col-start-3 border-t ${dark ? "border-paper/15" : "border-ink/12"}`}>
            {faqs.map((f, i) => (
              <details key={f.question} open={i === 0} className={`group border-b ${dark ? "border-paper/15" : "border-ink/12"}`}>
                <summary className="flex cursor-pointer list-none items-baseline gap-5 py-6 [&::-webkit-details-marker]:hidden">
                  <span aria-hidden className="mono shrink-0" style={{ color: accentFor(i, dark) }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="flex-1 text-xl font-semibold leading-snug tracking-tight md:text-2xl">{f.question}</h3>
                  <span
                    aria-hidden
                    className="grid h-9 w-9 shrink-0 translate-y-1 place-items-center rounded-full border text-lg leading-none transition-transform duration-500 group-open:rotate-45"
                    style={{ borderColor: accentFor(i, dark), color: accentFor(i, dark) }}
                  >
                    +
                  </span>
                </summary>
                <div className="pb-8 pl-12 pr-2 md:pl-14">
                  <p className={`max-w-2xl text-base leading-relaxed md:text-lg ${dark ? "text-paper/75" : "text-ink/75"}`}>{f.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export type AnswerCardItem = {
  question: string;
  answer: string;
  href?: string;
  linkLabel?: string;
};

export type AnswerCardsProps = {
  items: AnswerCardItem[];
  eyebrow?: string;
  title?: string;
  /** Ink environment instead of paper. Default: paper. */
  dark?: boolean;
  id?: string;
};

/**
 * Answer-first card grid: the short, citable answer leads, the question is
 * the label above it, and an optional link carries the reader deeper.
 * No structured data is emitted (see file header).
 */
export function AnswerCards({
  items,
  eyebrow = "In short",
  title = "The short answers.",
  dark = false,
  id = "answers",
}: AnswerCardsProps) {
  if (items.length === 0) return null;

  return (
    <section id={id} aria-label={title} className={`relative overflow-hidden py-[12vh] ${dark ? "env-ink" : "env-paper"}`}>
      <div aria-hidden className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#e23b6b]/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[#7cf2c4]/10 blur-3xl" />

      <div className="wrap relative">
        <SectionHeading eyebrow={eyebrow} title={title} dark={dark} />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li
              key={item.question}
              className={`relative flex flex-col overflow-hidden rounded-3xl border p-7 ${
                dark ? "border-paper/15 bg-ink-2" : "border-ink/10 bg-paper-2/50"
              }`}
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: accentFor(i, dark) }} />
              <h3 className="mono" style={{ color: accentFor(i, dark) }}>
                {item.question}
              </h3>
              <p className={`mt-4 flex-1 text-base leading-relaxed md:text-lg ${dark ? "text-paper/85" : "text-ink/85"}`}>{item.answer}</p>
              {item.href && (
                <Link href={item.href} className="ulink mt-6 inline-flex w-fit items-center gap-2 font-semibold">
                  {item.linkLabel ?? "Read more"}
                  <span aria-hidden>→</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default FaqSection;
