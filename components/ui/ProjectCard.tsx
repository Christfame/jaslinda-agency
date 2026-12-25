import Link from "next/link";
import type { Project } from "@/lib/types";
import ProjectMedia from "@/components/ui/ProjectMedia";
import TypeBadge from "./TypeBadge";

export default function ProjectCard({ project: p, categoryLabel, size = "md" }: { project: Project; categoryLabel?: string; size?: "md" | "lg" }) {
  return (
    <Link href={`/work/${p.slug}`} className="group block" data-cursor="View">
      <div className={`relative overflow-hidden rounded-[18px] ${size === "lg" ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]">
          {/* Decorative here: the link already carries the project title and
              subtitle below, so the preview gets an empty alt. The aspect
              box above reserves layout space (no CLS) while media lazy-loads. */}
          <ProjectMedia p={p} alt="" top />
        </div>
        <TypeBadge type={p.type} className="absolute left-3 top-3 bg-ink/60 text-paper backdrop-blur" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{p.title}</h3>
          <p className="mt-1 text-sm opacity-60">{categoryLabel ? `${categoryLabel} · ` : ""}{p.subtitle}</p>
        </div>
        <span aria-hidden className="mt-1 transition-transform duration-500 group-hover:-rotate-45">→</span>
      </div>
    </Link>
  );
}
