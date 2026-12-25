import Link from "next/link";
import type { Department, TeamMember } from "@/lib/types";
import DeptMedia from "@/components/ui/DeptMedia";
import { asset } from "@/lib/base";

/**
 * Shows real, published team members. Until profiles are added, it presents the
 * specialist disciplines honestly — no invented names, faces or credentials.
 */
export default function TeamGrid({ members, departments, limit }: { members: TeamMember[]; departments: Department[]; limit?: number }) {
  if (members.length) {
    const list = limit ? members.slice(0, limit) : members;
    return (
      <ul className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4" data-stagger>
        {list.map((m) => {
          const d = departments.find((x) => x.slug === m.department);
          return (
            <li key={m.slug}>
              <Link href={`/team/${m.slug}`} className="group block" data-cursor="Profile">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-ink-2">
                  {m.photo && <img src={asset(m.photo)} alt={`Portrait of ${m.name}`} loading="lazy" className="h-full w-full object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-105 group-hover:grayscale-0" />}
                  <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100" style={{ background: d?.theme.accent ?? "var(--color-vermilion)" }} />
                </div>
                <p className="mt-4 text-lg font-semibold">{m.name}</p>
                <p className="text-sm opacity-60">{m.role}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }
  const seats = limit ? departments.slice(0, limit) : departments;
  return (
    <div>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5" data-stagger>
        {seats.map((d) => (
          <li key={d.slug}>
            <Link href={`/services/${d.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border p-4" style={{ background: d.theme.bg, color: d.theme.fg, borderColor: `${d.theme.accent}66`, boxShadow: `0 24px 50px -34px ${d.theme.accent}` }} data-cursor={d.shortName}>
              <DeptMedia slug={d.slug} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${d.theme.bg} 8%, ${d.theme.bg}cc 30%, transparent 62%)` }} />
              <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${d.theme.accent}, transparent 82%)` }} />
              <div className="absolute inset-x-4 bottom-4">
                <p className="mono inline-flex items-center gap-2"><span aria-hidden className="h-2 w-2 rounded-full" style={{ background: d.theme.accent, boxShadow: `0 0 0 4px ${d.theme.accent}30` }} /><span style={{ color: `color-mix(in oklab, ${d.theme.accent} 68%, ${d.theme.fg})` }}>{d.number}</span></p>
                <p className="mt-1 text-lg font-semibold leading-tight">{d.shortName} specialists</p>
                <p className="mono mt-2 text-[0.6rem] opacity-60">Profiles coming soon</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-2xl text-sm opacity-60">Individual team profiles — with photographs, specialisms and portfolio highlights — are being prepared and will appear here as each team member approves theirs.</p>
    </div>
  );
}
