import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectCard from "@/components/ui/ProjectCard";
import FinalCTA from "@/components/ui/FinalCTA";
import { getDepartment, getProject, getTeam } from "@/lib/content";
import { themeVars } from "@/lib/theme";
import { asset } from "@/lib/base";

export const dynamicParams = false;
export function generateStaticParams() {
  const team = getTeam();
  // Next requires at least one param for a static dynamic route; a placeholder 404s.
  return team.length ? team.map((m) => ({ slug: m.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = getTeam().find((x) => x.slug === slug);
  return m ? { title: `${m.name} — ${m.role}`, description: m.bio } : {};
}

export default async function MemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getTeam().find((x) => x.slug === slug);
  if (!m) notFound();
  const d = getDepartment(m.department);
  const highlights = m.highlights.map(getProject).filter(Boolean);
  return (
    <div style={d ? themeVars(d.theme) : undefined} className={d ? "" : "env-ink"}>
      <section className="pb-[10vh] pt-[calc(var(--header-h)+10vh)]">
        <div className="wrap grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-5">
            <div className="aspect-[3/4] overflow-hidden rounded-[22px] bg-black/20">{m.photo && <img src={asset(m.photo)} alt={`Portrait of ${m.name}`} className="h-full w-full object-cover" />}</div>
          </div>
          <div className="col-span-12 flex flex-col justify-end md:col-span-7 md:pl-8">
            <Link href="/team" className="mono ulink mb-8 w-fit opacity-70">← Team</Link>
            {d && <p className="mono mb-4" style={{ color: d.theme.accent }}>{d.number} — {d.name}</p>}
            <h1 data-split="load" className="display fs-xl">{m.name}</h1>
            <p className="serif-i fs-m mt-3 opacity-85">{m.role}</p>
            <p className="lede mt-8 max-w-xl">{m.bio}</p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div><p className="mono mb-3 opacity-60">Specialisations</p><ul className="space-y-1">{m.specializations.map((s) => <li key={s}>{s}</li>)}</ul></div>
              <div><p className="mono mb-3 opacity-60">Skills</p><ul className="flex flex-wrap gap-2">{m.skills.map((s) => <li key={s} className="rounded-full border border-current/25 px-3 py-1 text-sm">{s}</li>)}</ul></div>
            </div>
            {m.links.some((l) => l.url) && <div className="mt-8 flex gap-4">{m.links.filter((l) => l.url).map((l) => <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="mono ulink">{l.label} ↗</a>)}</div>}
          </div>
        </div>
      </section>
      {highlights.length > 0 && (
        <section className="py-[10vh]"><div className="wrap"><h2 className="display fs-l mb-10">Portfolio highlights</h2><div className="grid gap-6 md:grid-cols-2">{highlights.map((p) => p && <ProjectCard key={p.slug} project={p} />)}</div></div></section>
      )}
      <FinalCTA />
    </div>
  );
}
