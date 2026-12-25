import type { ProjectType } from "@/lib/types";
import { typeLabelMap } from "@/lib/labels";

/**
 * Honest portfolio label. Solid fill in both states so it stays readable
 * over any imagery: white with black text for real client work, black with
 * white text (plus "not client work") for concepts / demos / samples.
 */
export default function TypeBadge({ type, className = "" }: { type: ProjectType; className?: string }) {
  const client = type === "client";
  return (
    <span
      className={`mono inline-flex items-center gap-2 px-3 py-1.5 text-[0.62rem] shadow-[0_10px_24px_-12px_rgba(0,0,0,.55)] ring-1 ${
        client ? "bg-white text-black ring-black/15" : "bg-black text-white ring-white/25"
      } ${className}`}
    >
      <span aria-hidden className={`h-1.5 w-1.5 shrink-0 ${client ? "bg-black" : "bg-white"}`} />
      {typeLabelMap[type]}
      {!client && <span className="opacity-75">· not client work</span>}
    </span>
  );
}
