import { asset } from "@/lib/base";
import type { Project } from "@/lib/types";
import ProjectArt from "@/components/art/ProjectArt";

/** Card/hero media for a project: muted looping video if it has one, else its first image, else generated art. */
export default function ProjectMedia({ p, alt = "", top = false }: { p: Pick<Project, "images" | "video" | "videoVertical" | "art">; alt?: string; top?: boolean }) {
  const img = p.images[0];
  if (p.video) {
    const poster = img ? asset(img) : undefined;
    if (p.videoVertical) return (
      <div className="relative h-full w-full overflow-hidden bg-black">
        {poster && <img src={poster} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" />}
        <video className="relative mx-auto h-full w-auto object-contain" src={asset(p.video)} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-label={alt} />
      </div>
    );
    return <video className="h-full w-full object-cover" src={asset(p.video)} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-label={alt} />;
  }
  if (img) return <img src={asset(img)} alt={alt} loading="lazy" className={`h-full w-full object-cover ${top ? "object-top" : ""}`} />;
  return <ProjectArt art={p.art} />;
}
