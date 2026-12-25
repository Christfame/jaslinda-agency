import Link from "next/link";
import type { Project } from "@/lib/types";
import ProjectMedia from "@/components/ui/ProjectMedia";
import TypeBadge from "./TypeBadge";

/**
 * Portfolio card: explicit white card (readable on white, neutral and
 * black bands alike), framed media, solid honest label,
 * display title. Text never sits over the imagery.
 */
export default function ProjectCard({ project: p, categoryLabel, size = "md" }: { project: Project; categoryLabel?: string; size?: "md" | "lg" }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      className="card group block h-full bg-white p-2 text-black ring-1 ring-black/10 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-24px_rgba(0,0,0,.32)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      data-cursor="View"
    >
      <div className={`relative overflow-hidden bg-neutral-100 ${size === "lg" ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05] motion-reduce:transition-none">
          {/* Decorative here: the link already carries the project title and
              subtitle below, so the preview gets an empty alt. The aspect
              box above reserves layout space (no CLS) while media lazy-loads. */}
          <ProjectMedia p={p} alt="" top />
        </div>
        <TypeBadge type={p.type} className="absolute left-3 top-3" />
      </div>
      <div className="flex items-start justify-between gap-4 px-3 pb-3 pt-4">
        <div className="min-w-0">
          <h3 className="display text-[1.65rem] leading-[1.08] text-black">{p.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
            {categoryLabel ? `${categoryLabel} · ` : ""}
            {p.subtitle}
          </p>
        </div>
        <span
          aria-hidden
          className="mt-1 grid h-10 w-10 shrink-0 place-items-center border border-black/15 text-black transition-all duration-500 group-hover:-rotate-45 group-hover:border-black group-hover:bg-black group-hover:text-white motion-reduce:transition-none"
        >
          →
        </span>
      </div>
    </Link>
  );
}
