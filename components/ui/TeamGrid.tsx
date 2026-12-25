import Link from "next/link";
import type { Department, TeamMember } from "@/lib/types";
import DeptMedia from "@/components/ui/DeptMedia";
import { asset } from "@/lib/base";

/* Legacy department accents remapped onto the current palette. */
const accentOf = (a: string) =>
  a.toUpperCase() === "#F2471B" ? "#2451E6" : a.toUpperCase() === "#C6F432" ? "#C8E64A" : a;

/**
 * Shows real, published team members. Until profiles are added, it presents the
 * specialist disciplines honestly — no invented names, faces or credentials.
 * Cards are explicit white/navy so they read correctly on mist, white and
 * navy sections alike; text outside the cards inherits the section colour.
 */
export default function TeamGrid({ members, departments, limit }: { members: TeamMember[]; departments: Department[]; limit?: number }) {
  if (members.length) {
    const list = limit ? members.slice(0, limit) : members;
    return (
      <ul className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4" data-stagger>
        {list.map((m) => {
          const d = departments.find((x) => x.slug === m.department);
          const accent = d ? accentOf(d.theme.accent) : "#2451E6";
          return (
            <li key={m.slug} className="h-full">
              <Link
                href={`/team/${m.slug}`}
                className="card group flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-24px_rgba(10,28,56,.32)]"
                data-cursor="Profile"
              >
                <span aria-hidden className="h-1 shrink-0" style={{ background: `linear-gradient(90deg, ${accent}, transparent 85%)` }} />
                <div className="relative aspect-[3/4] overflow-hidden bg-navy">
                  {m.photo ? (
                    <img src={asset(m.photo)} alt={`Portrait of ${m.name}`} loading="lazy" className="h-full w-full object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  ) : (
                    <span aria-hidden className="serif-i grid h-full w-full place-items-center text-7xl text-mist/85">{m.name.charAt(0)}</span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="text-lg font-semibold leading-tight text-navy">{m.name}</p>
                  <p className="mt-1 text-sm text-slate">{m.role}</p>
                  {d && (
                    <p className="mono mt-4 flex items-center gap-2 text-[0.65rem] text-slate">
                      <span aria-hidden className="h-2 w-2 shrink-0 rounded-full" style={{ background: accent, boxShadow: `0 0 0 3px ${accent}30` }} />
                      {d.number} — {d.shortName}
                    </p>
                  )}
                </div>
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
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5" data-stagger>
        {seats.map((d) => {
          const accent = accentOf(d.theme.accent);
          return (
            <li key={d.slug} className="h-full">
              <Link
                href={`/services/${d.slug}`}
                className="card group flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-24px_rgba(10,28,56,.32)]"
                data-cursor={d.shortName}
              >
                <span aria-hidden className="h-1 shrink-0" style={{ background: `linear-gradient(90deg, ${accent}, transparent 85%)` }} />
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <DeptMedia slug={d.slug} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/45 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="mono flex items-center gap-2 text-[0.65rem] text-slate">
                    <span aria-hidden className="h-2 w-2 shrink-0 rounded-full" style={{ background: accent, boxShadow: `0 0 0 3px ${accent}30` }} />
                    {d.number}
                  </p>
                  <p className="mt-2 text-lg font-semibold leading-tight text-navy">{d.shortName} specialists</p>
                  <p className="mono mt-auto pt-4 text-[0.6rem] text-slate">Profiles coming soon</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 max-w-2xl text-sm opacity-70">Individual team profiles — with photographs, specialisms and portfolio highlights — are being prepared and will appear here as each team member approves theirs.</p>
    </div>
  );
}
