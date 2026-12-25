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
      <p className={`mono flex items-center gap-2.5 ${dark ? "text-mist/80" : "text-navy/70"}`}>
        <span aria-hidden className={`h-1.5 w-1.5 shrink-0 rounded-full ${dark ? "bg-lime" : "bg-blue"}`} />
        {eyebrow}
      </p>
      <h2 data-split className="display-serif mt-6 text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.02]">
        {title}
        {!/[.?!]$/.test(title) && <span aria-hidden className={dark ? "text-lime" : "text-blue"}>.</span>}
      </h2>
    </div>
  );
}

export type FaqSectionProps = {
  faqs: FaqItem[];
  eyebrow?: string;
  title?: string;
  /** Navy environment instead of white. Default: white. */
  dark?: boolean;
  /** Anchor id for the section. Default: "faq". */
  id?: string;
};

export function FaqSection({
  faqs,
  eyebrow = "Questions, answered",
  title = "Everything you'd ask first",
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
    <section
      id={id}
      aria-label={title}
      className={`relative overflow-hidden py-[12vh] ${dark ? "blueprint bg-navy text-mist" : "bg-white text-navy"}`}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <div className="wrap relative">
        <SectionHeading eyebrow={eyebrow} title={title} dark={dark} />

        <div
          className={`mt-14 rounded-[24px] border px-5 sm:px-8 lg:ml-[16.666%] lg:max-w-[66.666%] ${
            dark
              ? "border-mist/10 bg-navy-2 shadow-[0_36px_72px_-44px_rgba(0,0,0,.8)]"
              : "border-navy/10 bg-white shadow-[0_30px_60px_-40px_rgba(10,28,56,.4)]"
          }`}
        >
          {faqs.map((f, i) => (
            <details
              key={f.question}
              open={i === 0}
              className={`group ${i > 0 ? `border-t ${dark ? "border-mist/12" : "border-navy/10"}` : ""}`}
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 py-6 sm:gap-5 [&::-webkit-details-marker]:hidden">
                <span aria-hidden className={`mono shrink-0 ${dark ? "text-lime" : "text-blue"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="flex-1 text-lg font-semibold leading-snug tracking-tight sm:text-xl">{f.question}</h3>
                <span
                  aria-hidden
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg leading-none transition-all duration-500 group-open:rotate-45 group-open:bg-lime group-open:text-navy motion-reduce:transition-none ${
                    dark ? "bg-white/10 text-mist" : "bg-navy text-white"
                  }`}
                >
                  +
                </span>
              </summary>
              <div className="pb-7 pl-10 pr-2 sm:pl-12">
                <p className={`max-w-2xl leading-relaxed md:text-lg ${dark ? "text-mist/75" : "text-navy/70"}`}>{f.answer}</p>
              </div>
            </details>
          ))}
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
  /** Navy environment instead of mist. Default: mist. */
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
  title = "The short answers",
  dark = false,
  id = "answers",
}: AnswerCardsProps) {
  if (items.length === 0) return null;

  return (
    <section
      id={id}
      aria-label={title}
      className={`relative overflow-hidden py-[12vh] ${dark ? "blueprint bg-navy text-mist" : "blueprint-light bg-mist text-navy"}`}
    >
      <div className="wrap relative">
        <SectionHeading eyebrow={eyebrow} title={title} dark={dark} />

        <ul className={`mt-14 grid gap-5 sm:grid-cols-2 ${items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`} data-stagger>
          {items.map((item, i) => (
            <li
              key={item.question}
              className={`flex flex-col rounded-[24px] border p-7 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                i % 2 === 1 ? "lg:translate-y-8 lg:hover:translate-y-7" : ""
              } ${
                dark
                  ? "border-mist/10 bg-navy-2 shadow-[0_30px_60px_-40px_rgba(0,0,0,.8)]"
                  : "border-navy/10 bg-white shadow-[0_24px_48px_-36px_rgba(10,28,56,.4)]"
              }`}
            >
              <p className={`mono flex items-center gap-2.5 ${dark ? "text-lime" : "text-blue"}`}>
                <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-lime" : "bg-blue"}`} />
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="display-serif mt-5 text-[1.65rem] leading-[1.12]">{item.question}</h3>
              <p className={`mt-4 flex-1 leading-relaxed ${dark ? "text-mist/75" : "text-navy/70"}`}>{item.answer}</p>
              {item.href && (
                <Link
                  href={item.href}
                  className={`mono mt-6 inline-flex w-fit items-center gap-2 underline-offset-4 hover:underline ${dark ? "text-lime" : "text-blue"}`}
                >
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
