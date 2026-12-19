import { asset } from "@/lib/base";

/**
 * Real-footage loop for a department (licensed Mixkit stock; screens show real
 * client sites or our own working samples). Muted, looping, decorative.
 */
export default function DeptMedia({ slug, className = "", still = false }: { slug: string; className?: string; still?: boolean }) {
  const poster = asset(`/media/dept/${slug}.jpg`);
  if (still) return <img src={poster} alt="" aria-hidden className={`object-cover ${className}`} loading="lazy" />;
  return (
    <video className={`object-cover ${className}`} src={asset(`/media/dept/${slug}.mp4`)} poster={poster}
      autoPlay muted loop playsInline preload="metadata" aria-hidden />
  );
}
