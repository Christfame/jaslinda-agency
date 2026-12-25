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

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 data-split className="display mt-6 text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.02]">
        {title}
        {!/[.?!]$/.test(title) && <span aria-hidden className="text-vermilion">.</span>}
      </h2>
    </div>
  );
}

export type FaqSectionProps = {
  faqs: FaqItem[];
  eyebrow?: string;
  title?: string;
  /** Warm-ink environment instead of warm paper. Default: paper. */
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
      className={`section-pad relative overflow-hidden ${dark ? "env-ink ruled" : "surface-cream"}`}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />

      <div className="wrap relative grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow={eyebrow} title={title} />
        </div>

        <div
          className={`rounded-[14px] border px-5 sm:px-8 lg:col-span-8 ${
            dark
              ? "border-paper/10 bg-ink-2 shadow-[0_36px_72px_-44px_rgba(0,0,0,.8)]"
              : "border-ink/10 bg-paper-2 shadow-[0_30px_60px_-40px_rgba(23,18,14,.4)]"
          }`}
        >
          {faqs.map((f, i) => (
            <details
              key={f.question}
              open={i === 0}
              className={`group ${i > 0 ? `border-t ${dark ? "border-paper/12" : "border-ink/10"}` : ""}`}
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 py-6 sm:gap-5 [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="h-3 w-3 shrink-0 rounded-[2px]" style={{ background: ["#F2471B", "#FF8A3D", "#F4C06A", "#1F6B4A", "#2F6FED", "#E23B6B"][i % 6] }} />
                <h3 className="flex-1 text-lg font-semibold leading-snug tracking-tight sm:text-xl">{f.question}</h3>
                <span
                  aria-hidden
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-[8px] text-lg leading-none transition-all duration-500 group-open:rotate-45 group-open:bg-vermilion group-open:text-paper motion-reduce:transition-none ${
                    dark ? "bg-paper/10 text-paper" : "bg-ink text-paper"
                  }`}
                >
                  +
                </span>
              </summary>
              <div className="pb-7 pl-7 pr-2 sm:pl-8">
                <p className={`max-w-2xl leading-relaxed md:text-lg ${dark ? "text-paper/75" : "text-ink/70"}`}>{f.answer}</p>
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
  /** Warm-ink environment instead of warm paper. Default: paper. */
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
      className={`section-pad relative overflow-hidden ${dark ? "env-ink ruled" : "surface-paper ruled"}`}
    >
      <div className="wrap relative">
        <SectionHeading eyebrow={eyebrow} title={title} />

        <ul className={`mt-10 grid items-stretch gap-5 sm:grid-cols-2 ${items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`} data-stagger>
          {items.map((item, i) => (
            <li
              key={item.question}
              className={`flex h-full flex-col overflow-hidden rounded-[14px] border transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                dark
                  ? "border-paper/10 bg-ink-2 shadow-[0_30px_60px_-40px_rgba(0,0,0,.8)]"
                  : "border-ink/10 bg-paper-2 shadow-[0_24px_48px_-36px_rgba(23,18,14,.4)]"
              }`}
            >
              <span aria-hidden className="block h-1.5 shrink-0" style={{ background: ["#F2471B", "#E23B6B", "#1F6B4A", "#2F6FED"][i % 4] }} />
              <div className="flex flex-1 flex-col p-6">
              <h3 className="display text-[1.65rem] leading-[1.12]">{item.question}</h3>
              <p className={`mt-4 flex-1 leading-relaxed ${dark ? "text-paper/75" : "text-ink/70"}`}>{item.answer}</p>
              {item.href && (
                <Link
                  href={item.href}
                  className={`mono mt-6 inline-flex w-fit items-center gap-2 underline-offset-4 hover:underline ${dark ? "text-gold" : "text-vermilion-deep"}`}
                >
                  {item.linkLabel ?? "Read more"}
                  <span aria-hidden>→</span>
                </Link>
              )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default FaqSection;
