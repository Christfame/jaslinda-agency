import type { Metadata } from "next";
import Link from "next/link";
import { HeroSampleA, HeroSampleB, HeroSampleC, type HeroProject } from "@/components/home/HeroSamples";
import { getProjects, getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hero samples",
  description: "Three premium homepage hero directions for Jaslinda Agency, using real client portfolio work.",
  robots: { index: false, follow: false },
};

export default function HeroSamplesPage() {
  const site = getSite();
  const projects: HeroProject[] = getProjects()
    .filter((p) => p.type === "client")
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      sector: p.subtitle.split("·")[0].trim(),
      image: p.images[0],
      mobileImage: p.images[1],
    }));

  return (
    <>
      <section className="env-ink pb-16 pt-[calc(var(--header-h)+3.5rem)] md:pb-20">
        <div className="wrap grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mono flex items-center gap-3 text-paper/75">
              <span aria-hidden className="h-2 w-2 rounded-full bg-vermilion" />
              Homepage hero · three directions
            </p>
            <h1 className="display mt-6 max-w-[12ch] text-[clamp(2.7rem,5.4vw,5rem)] leading-[0.98] tracking-[-0.04em]">
              Smaller type. <span className="serif-i font-normal">More</span> premium.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/75">
              Each sample keeps the offer clear in seconds, brings real client portfolio work into the first screen, and leaves the current homepage untouched until you choose.
            </p>
          </div>
          <nav className="lg:col-span-4" aria-label="Jump to a hero sample">
            <ul className="divide-y divide-paper/15 border-y border-paper/15">
              {[
                ["A", "Cinematic portfolio", "#sample-a"],
                ["B", "Editorial split", "#sample-b"],
                ["C", "Dark luxury minimal", "#sample-c"],
              ].map(([letter, name, href]) => (
                <li key={letter}>
                  <Link href={href} className="group flex items-baseline justify-between gap-6 py-4">
                    <span className="flex items-baseline gap-4">
                      <span className="mono text-vermilion">Sample {letter}</span>
                      <span className="font-semibold">{name}</span>
                    </span>
                    <span aria-hidden className="transition-transform duration-500 group-hover:translate-y-1">↓</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-paper/65">
              Scroll through all three, then tell Muse <strong className="text-paper">A</strong>, <strong className="text-paper">B</strong> or <strong className="text-paper">C</strong> — or mix elements, for example “B layout with A headline”.
            </p>
          </nav>
        </div>
      </section>

      <HeroSampleA projects={projects} video={site.hero.video} />
      <HeroSampleB projects={projects} video={site.hero.video} />
      <HeroSampleC projects={projects} video={site.hero.video} />

      <section className="env-paper pb-32 pt-16 md:pt-20" aria-labelledby="choose-hero">
        <div className="wrap grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mono text-vermilion">Your choice</p>
            <h2 id="choose-hero" className="mt-5 max-w-[14ch] text-[clamp(2.4rem,4.6vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              Which one feels like <span className="serif-i font-normal">Jaslinda?</span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">
              Tell Muse the letter in chat. The chosen sample becomes the homepage hero; the other two stay here for reference until you say to remove them.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            {["A", "B", "C"].map((letter) => (
              <Link key={letter} href={`#sample-${letter.toLowerCase()}`} className="btn btn-ghost">
                Review {letter} <span className="arrow">↑</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
