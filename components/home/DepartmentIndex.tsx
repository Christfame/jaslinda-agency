import Link from "next/link";
import type { Department } from "@/lib/types";

type D = Pick<Department, "slug" | "number" | "name" | "shortName" | "tagline" | "theme" | "motif"> & { count: number; top: string[] };

/**
 * Staggered numbered department cards. Every department, its top services and
 * its count stay in the DOM; alternate columns sit lower on large screens and
 * two cards flip to navy for rhythm. Single column, no overlap, on mobile.
 */
export default function DepartmentIndex({ departments }: { departments: D[] }) {
  return (
    <ul className="grid items-start gap-5 md:grid-cols-2 lg:gap-x-6 lg:gap-y-10 lg:pb-6" data-stagger>
      {departments.map((dep, i) => {
        const navy = i % 5 === 4;
        return (
          <li key={dep.slug} className={i % 2 === 1 ? "lg:translate-y-6" : ""}>
            <article
              className={`flex flex-col rounded-[24px] border p-6 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 hover:border-[var(--dept)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                navy
                  ? "blueprint border-mist/10 bg-navy text-mist shadow-[0_30px_60px_-32px_rgba(10,28,56,.6)]"
                  : "border-navy/10 bg-white text-navy shadow-[0_24px_48px_-32px_rgba(10,28,56,.35)] hover:shadow-[0_36px_64px_-36px_rgba(10,28,56,.45)]"
              } sm:p-7`}
              style={{ ["--dept" as string]: dep.theme.accent }}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <p className={`mono flex min-w-0 items-center gap-2.5 leading-relaxed ${navy ? "text-mist/70" : "text-navy/60"}`}>
                  <span aria-hidden className="h-2 w-2 shrink-0 rounded-full" style={{ background: dep.theme.accent, boxShadow: `0 0 0 4px ${dep.theme.accent}26` }} />
                  {dep.number} · {dep.name}
                </p>
                <span className={`mono shrink-0 rounded-full border px-2.5 py-1 ${navy ? "border-mist/25 text-mist/80" : "border-navy/15 text-navy/65"}`}>
                  {dep.count} services
                </span>
              </div>

              <h3 className="display-serif mt-5 text-[clamp(1.8rem,2.6vw,2.35rem)] leading-[1.02]">{dep.shortName}</h3>
              <p className={`mt-2 max-w-md leading-relaxed ${navy ? "text-mist/75" : "text-navy/65"}`}>{dep.tagline}</p>

              <ul className={`mt-5 grid gap-x-6 gap-y-2 border-t pt-5 text-[15px] sm:grid-cols-2 ${navy ? "border-mist/15" : "border-navy/10"}`}>
                {dep.top.map((s) => (
                  <li key={s} className="flex items-start gap-2.5">
                    <span aria-hidden className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${navy ? "bg-white/10 text-lime" : "bg-mist text-blue"}`}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M4 12.5l5 5L20 6.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className={navy ? "text-mist/85" : "text-navy/80"}>{s}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/services/${dep.slug}`}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 motion-reduce:transition-none ${
                    navy ? "bg-lime text-navy hover:bg-white" : "bg-navy text-white hover:bg-blue"
                  }`}
                  aria-label={`Explore ${dep.name} — all ${dep.count} services`}
                >
                  Explore <span aria-hidden>→</span>
                </Link>
                <Link
                  href={`/contact?department=${dep.slug}`}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300 motion-reduce:transition-none ${
                    navy ? "border-mist/35 text-mist hover:border-lime hover:text-lime" : "border-navy/25 text-navy hover:border-blue hover:text-blue"
                  }`}
                  aria-label={`Talk to us about ${dep.name}`}
                >
                  Talk to us
                </Link>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
