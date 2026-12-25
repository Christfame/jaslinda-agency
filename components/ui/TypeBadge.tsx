import type { ProjectType } from "@/lib/types";
import { typeLabelMap } from "@/lib/labels";

/**
 * Honest portfolio label. Solid fill in both states so it stays readable
 * over any imagery: lime with navy text for real client work, navy with
 * mist text for concepts / demonstrations / samples.
 */
export default function TypeBadge({ type, className = "" }: { type: ProjectType; className?: string }) {
  const client = type === "client";
  return (
    <span
      className={`mono inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.62rem] shadow-[0_10px_24px_-12px_rgba(10,28,56,.55)] ring-1 ${
        client ? "bg-lime text-navy ring-navy/15" : "bg-navy text-mist ring-mist/25"
      } ${className}`}
    >
      <span aria-hidden className={`h-1.5 w-1.5 shrink-0 rounded-full ${client ? "bg-navy" : "bg-lime"}`} />
      {typeLabelMap[type]}
      {!client && <span className="opacity-75">· not client work</span>}
    </span>
  );
}
