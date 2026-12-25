import type { Metadata } from "next";
import TeamGrid from "@/components/ui/TeamGrid";
import FinalCTA from "@/components/ui/FinalCTA";
import { getDepartments, getTeam } from "@/lib/content";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Team — Specialists Across 10 Departments",
  description: "Jaslinda Agency is a collective of specialists organised into 10 departments — designers, developers, editors, writers, marketers, automation engineers, researchers and assistants sharing one brief.",
  path: "/team",
});


export default function TeamPage() {
  const team = getTeam();
  const departments = getDepartments();
  const byDept = departments.map((d) => ({ d, members: team.filter((m) => m.department === d.slug) })).filter((x) => x.members.length);
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/team", name: "Jaslinda Agency team", description: "Specialists across 10 departments at Jaslinda Agency.", type: "CollectionPage" })} />
      <section className="env-paper relative overflow-hidden pb-[8vh] pt-[calc(var(--header-h)+10vh)]">
        <div className="wrap relative">
          <Breadcrumbs crumbs={[{ name: "Team", path: "/team" }]} className="mb-8" />
          <p className="eyebrow">
            Our team
          </p>
          <h1 className="display mt-6 text-[clamp(3rem,8vw,7rem)] leading-[0.98]">
            The people
            <span className="accent-word block">behind the work.</span>
          </h1>
          <p className="lede mt-8 max-w-2xl text-ink/75">
            Jaslinda Agency is a collective of specialists organised into ten departments. Each person brings
            deep expertise in their field — and works alongside the others on every project.
          </p>
          <div aria-hidden className="spectrum-bar mt-10 max-w-xl" />
        </div>
      </section>
      <section className="bg-paper-2 pb-[14vh] pt-[8vh] text-ink">
        <div className="wrap">
          {byDept.length ? (
            <div className="space-y-20">
              {byDept.map(({ d, members }) => (
                <div key={d.slug}>
                  <div className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-b border-ink/10 pb-5">
                    <span aria-hidden className="h-2.5 w-2.5 shrink-0 translate-y-[-2px] ring-1 ring-ink/15" style={{ background: d.theme.accent }} />
                    <span className="mono text-vermilion">{d.number}</span>
                    <h2 className="display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02]">{d.name}</h2>
                  </div>
                  <TeamGrid members={members} departments={departments} />
                </div>
              ))}
            </div>
          ) : (
            <>
              <p className="eyebrow mb-8">
                Ten departments, one team
              </p>
              <TeamGrid members={[]} departments={departments} />
            </>
          )}
        </div>
      </section>
      <FinalCTA headline="Want to work with us? Tell us about your project." />
    </>
  );
}
