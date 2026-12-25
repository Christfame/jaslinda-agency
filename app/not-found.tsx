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
    <section className="env-ink pb-[14vh] pt-[calc(var(--header-h)+14vh)]">
      <div className="wrap">
        <p className="mono mb-8 text-vermilion">404 — page not found</p>
        <h1 className="display fs-xxl">That page isn&apos;t here.</h1>
        <p className="lede mt-8 max-w-2xl text-paper/75">
          The link may be old or mistyped. Explore 245 services across 10 departments, see 7 real client
          projects with samples labelled honestly, or tell us what you need.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/services" className="btn btn-solid">Browse services <span className="arrow">→</span></Link>
          <Link href="/work" className="btn btn-ghost">See real client work</Link>
          <Link href="/contact" className="btn btn-ghost">Start a project</Link>
        </div>
      </div>
    </section>
  );
}
