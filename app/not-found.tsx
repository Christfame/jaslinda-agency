import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Page Not Found",
  description: "This page does not exist. Browse Jaslinda Agency services, real client work, or start a project.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="env-paper relative overflow-hidden pb-[14vh] pt-[calc(var(--header-h)+12vh)]">
      <div className="wrap relative">
        <p className="eyebrow mb-8">
          404 · Page not found
        </p>
        {/* Plain authored heading — visible at first paint, no reveal needed. */}
        <h1 className="display max-w-4xl text-[clamp(2.8rem,8.5vw,8rem)] leading-[0.98] text-ink">
          That page <span className="accent-word">isn&apos;t here.</span>
        </h1>
        <div aria-hidden className="spectrum-bar mt-10 max-w-xl" />
        <p className="lede mt-8 max-w-2xl text-ink/75">
          The link may be old or mistyped. Explore 245 services across 10 departments, see 7 real client
          projects with samples labelled honestly, or tell us what you need.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/services" className="btn btn-solid">Browse services <span className="arrow">→</span></Link>
          <Link href="/work" className="btn btn-ghost text-ink">See real client work</Link>
          <Link href="/contact" className="btn btn-ghost text-ink">Start a project</Link>
        </div>
        <ul className="mt-14 grid gap-3 text-sm sm:grid-cols-3" aria-label="Popular destinations">
          {[
            ["01", "Services", "All 10 departments, A–Z.", "/services"],
            ["02", "Work", "Real client projects first.", "/work"],
            ["03", "Contact", "Start a project in three steps.", "/contact"],
          ].map(([n, title, body, href]) => (
            <li key={n}>
              <Link href={href} className="card block p-5 transition-transform duration-500 hover:-translate-y-1 motion-reduce:transition-none">
                <span className="mono text-vermilion">{n}</span>
                <strong className="mt-2 block text-lg text-ink">{title}</strong>
                <span className="mt-1 block leading-relaxed text-ink/65">{body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
