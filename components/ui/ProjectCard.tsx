import Link from "next/link";
import type { Project } from "@/lib/types";
import ProjectArt from "@/components/art/ProjectArt";
import TypeBadge from "./TypeBadge";
import { asset } from "@/lib/base";

export default function ProjectCard({ project: p, categoryLabel, size = "md" }: { project: Project; categoryLabel?: string; size?: "md" | "lg" }) {
  return (
    <Link href={`/work/${p.slug}`} className="group block" data-cursor="View">
      <div className={`relative overflow-hidden rounded-[18px] ${size === "lg" ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]">
          {p.images[0] ? <img src={asset(p.images[0])} alt={`${p.title} preview`} loading="lazy" className="h-full w-full object-cover object-top" /> : <ProjectArt art={p.art} />}
        </div>
        <TypeBadge type={p.type} className="absolute left-3 top-3 bg-ink/60 text-paper backdrop-blur" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{p.title}</h3>
          <p className="mt-1 text-sm opacity-60">{categoryLabel ? `${categoryLabel} · ` : ""}{p.subtitle}</p>
        </div>
        <span className="mt-1 transition-transform duration-500 group-hover:-rotate-45">→</span>
      </div>
    </Link>
  );
}
