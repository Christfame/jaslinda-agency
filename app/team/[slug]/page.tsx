import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectCard from "@/components/ui/ProjectCard";
import FinalCTA from "@/components/ui/FinalCTA";
import { getDepartment, getProject, getTeam } from "@/lib/content";
import { asset } from "@/lib/base";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { ORG_ID, absoluteAsset, absoluteUrl, pageMetadata, webPageSchema } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  const team = getTeam();
  // Next requires at least one param for a static dynamic route; a placeholder 404s.
  return team.length ? team.map((m) => ({ slug: m.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = getTeam().find((x) => x.slug === slug);
  return m
    ? pageMetadata({ title: `${m.name} — ${m.role}`, description: m.bio, path: `/team/${m.slug}`, type: "profile", image: m.photo || undefined, imageAlt: `Portrait of ${m.name}` })
    : pageMetadata({ title: "Team profile", description: "Team profile not found.", path: "/team", noIndex: true });
}


export default async function MemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getTeam().find((x) => x.slug === slug);
  if (!m) notFound();
  const d = getDepartment(m.department);
  const highlights = m.highlights.map(getProject).filter(Boolean);
  return (
    <>
      <JsonLd data={[
        webPageSchema({ path: `/team/${m.slug}`, name: `${m.name} — ${m.role}`, description: m.bio, type: "ProfilePage" }),
        {
          "@type": "Person",
          "@id": `${absoluteUrl(`/team/${m.slug}`)}#person`,
          name: m.name,
          jobTitle: m.role,
          description: m.bio,
          url: absoluteUrl(`/team/${m.slug}`),
          worksFor: { "@id": ORG_ID },
          knowsAbout: [...m.specializations, ...m.skills],
          ...(m.photo ? { image: absoluteAsset(m.photo) } : {}),
          ...(m.links.some((l) => l.url) ? { sameAs: m.links.filter((l) => l.url).map((l) => l.url) } : {}),
        },
      ]} />

      {/* Profile — paper hero, framed portrait (honest initial placeholder
          until a real photograph is approved) */}
      <section className="env-paper relative overflow-hidden pb-[10vh] pt-[calc(var(--header-h)+10vh)]">
        <div className="wrap relative grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 md:col-span-5">
            <figure className="card m-0 p-2">
              <div className="relative aspect-[3/4] overflow-hidden bg-ink">
                {m.photo ? (
                  <img src={asset(m.photo)} alt={`Portrait of ${m.name}, ${m.role} at Jaslinda Agency`} width={900} height={1200} decoding="async" className="h-full w-full object-cover" />
                ) : (
                  <span aria-hidden className="display grid h-full w-full place-items-center text-[7rem] leading-none text-chartreuse">
                    {m.name.charAt(0)}
                  </span>
                )}
              </div>
              <figcaption className="mono flex items-center gap-2 px-3 py-3 text-stone">
                <span
                  aria-hidden
                  className="h-2 w-2 shrink-0 ring-1 ring-ink/15"
                  style={{ background: d ? d.theme.accent : "#F2471B" }}
                />
                {m.role}{d ? ` · ${d.shortName}` : ""}
              </figcaption>
            </figure>
          </div>
          <div className="col-span-12 flex flex-col justify-end md:col-span-7 md:pl-8">
            <Breadcrumbs crumbs={[{ name: "Team", path: "/team" }, { name: m.name, path: `/team/${m.slug}` }]} className="mb-6" />
            <Link href="/team" className="mono ulink mb-8 w-fit text-ink/70">← Team</Link>
            {d && (
              <p className="eyebrow">
                <span aria-hidden className="h-2 w-2 shrink-0" style={{ background: d.theme.accent }} />
                {d.number} — {d.name}
              </p>
            )}
            <h1 className="display mt-5 text-[clamp(2.8rem,6.5vw,6rem)] leading-[0.98]">{m.name}</h1>
            <p className="mt-4 text-[clamp(1.4rem,2.6vw,2.1rem)] font-semibold leading-snug tracking-tight text-vermilion">{m.role}</p>
            <p className="lede mt-8 max-w-xl text-ink/80">{m.bio}</p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div className="card p-6">
                <p className="mono mb-4 flex items-center gap-2 text-vermilion">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-chartreuse ring-1 ring-ink/20" />
                  Specialisations
                </p>
                <ul className="space-y-2 text-ink">
                  {m.specializations.map((s) => (
                    <li key={s} className="flex gap-2.5 leading-relaxed">
                      <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-vermilion" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card p-6">
                <p className="mono mb-4 flex items-center gap-2 text-vermilion">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-vermilion" />
                  Skills
                </p>
                <ul className="flex flex-wrap gap-2">
                  {m.skills.map((s) => (
                    <li key={s} className="mono inline-flex items-center gap-1.5 border border-ink/15 bg-paper px-3 py-1.5 text-[0.62rem] text-ink">
                      <span aria-hidden className="h-1.5 w-1.5 shrink-0" style={{ background: d ? d.theme.accent : "#F2471B" }} />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {m.links.some((l) => l.url) && (
              <div className="mt-8 flex flex-wrap gap-4">
                {m.links.filter((l) => l.url).map((l) => (
                  <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="mono ulink text-vermilion">{l.label} ↗</a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {highlights.length > 0 && (
        <section className="bg-paper-2 py-[10vh] text-ink">
          <div className="wrap">
            <p className="eyebrow">
              Portfolio
            </p>
            <h2 className="display mb-10 mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.0]">
              Portfolio <span className="accent-word">highlights</span>
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {highlights.map((p) => p && <ProjectCard key={p.slug} project={p} />)}
            </div>
          </div>
        </section>
      )}
      <FinalCTA />
    </>
  );
}
