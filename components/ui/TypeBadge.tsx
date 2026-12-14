import type { ProjectType } from "@/lib/types";
import { typeLabelMap } from "@/lib/labels";

export default function TypeBadge({ type, className = "" }: { type: ProjectType; className?: string }) {
  const client = type === "client";
  return (
    <span className={`mono inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.62rem] ${client ? "bg-vermilion text-ink" : "border border-current/30"} ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${client ? "bg-ink" : "bg-current opacity-60"}`} />
      {typeLabelMap[type]}
    </span>
  );
}
