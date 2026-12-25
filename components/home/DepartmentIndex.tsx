import Link from "next/link";
import type { Department } from "@/lib/types";

type D = Pick<Department, "slug" | "number" | "name" | "shortName" | "tagline" | "theme" | "motif"> & { count: number; top: string[] };

/**
 * Colour-coded department cards on warm paper. Each department keeps its own
 * spectrum accent as a top rule, tick and hover border; every department, its
 * top services and its count stay in the DOM. Cards stretch to equal height
 * with actions pinned to the foot — no staggered offsets, no empty stretch.
 */
export default function DepartmentIndex({ departments }: { departments: D[] }) {
  return (
    <ul className="grid items-stretch gap-5 md:grid-cols-2 lg:gap-6" data-stagger>
      {departments.map((dep) => (
        <li key={dep.slug} className="h-full">
          <article
            className="flex h-full flex-col overflow-hidden rounded-[14px] border border-ink/10 bg-paper-2 text-ink shadow-[0_24px_48px_-32px_rgba(23,18,14,.35)] transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:border-[var(--dept)] hover:shadow-[0_36px_64px_-36px_rgba(23,18,14,.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            style={{ ["--dept" as string]: dep.theme.accent }}
          >
            <span aria-hidden className="block h-1.5 shrink-0" style={{ background: dep.theme.accent }} />
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <p className="mono flex min-w-0 items-center gap-2.5 leading-relaxed text-stone">
                  <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ background: dep.theme.accent }} />
                  {dep.name}
                </p>
                <span className="mono shrink-0 rounded-[6px] border border-ink/15 px-2.5 py-1 text-ink/65">
                  {dep.count} services
                </span>
              </div>

              <h3 className="display mt-5 text-[clamp(1.8rem,2.6vw,2.35rem)] leading-[1.02]">{dep.shortName}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-ink/65">{dep.tagline}</p>

              <ul className="mt-5 grid gap-x-6 gap-y-2 border-t border-ink/10 pt-5 text-[15px] sm:grid-cols-2">
                {dep.top.map((s) => (
                  <li key={s} className="flex items-start gap-2.5">
                    <span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[5px] bg-sand text-ink">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M4 12.5l5 5L20 6.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="text-ink/80">{s}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                <Link
                  href={`/services/${dep.slug}`}
                  className="inline-flex items-center gap-2 rounded-[8px] bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-300 hover:bg-vermilion motion-reduce:transition-none"
                  aria-label={`Explore ${dep.name} — all ${dep.count} services`}
                >
                  Explore <span aria-hidden>→</span>
                </Link>
                <Link
                  href={`/contact?department=${dep.slug}`}
                  className="inline-flex items-center gap-2 rounded-[8px] border border-ink/25 px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-vermilion hover:text-vermilion-deep motion-reduce:transition-none"
                  aria-label={`Talk to us about ${dep.name}`}
                >
                  Talk to us
                </Link>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
