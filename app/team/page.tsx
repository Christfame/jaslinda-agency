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
      <section className="env-ink pb-[8vh] pt-[calc(var(--header-h)+14vh)]">
        <div className="wrap">
          <Breadcrumbs crumbs={[{ name: "Team", path: "/team" }]} className="mb-8" />
          <p className="mono mb-8 text-vermilion">Our team</p>
          <h1 className="fs-xxl"><span data-split="load" className="display block">The people</span><span data-split="load" data-delay="0.2" className="serif-i block">behind the work.</span></h1>
          <p data-reveal="fade" className="lede mt-10 max-w-2xl text-paper/75">Jaslinda Agency is a collective of specialists organised into ten departments. Each person brings deep expertise in their field — and works alongside the others on every project.</p>
        </div>
      </section>
      <section className="env-ink pb-[14vh]">
        <div className="wrap">
          {byDept.length ? (
            <div className="space-y-20">
              {byDept.map(({ d, members }) => (
                <div key={d.slug}>
                  <p className="mono mb-8 border-b border-paper/15 pb-4" style={{ color: d.theme.accent }}>{d.number} — {d.name}</p>
                  <TeamGrid members={members} departments={departments} />
                </div>
              ))}
            </div>
          ) : (
            <TeamGrid members={[]} departments={departments} />
          )}
        </div>
      </section>
      <FinalCTA headline="Want to work with us? Tell us about your project." />
    </>
  );
}
