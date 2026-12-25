/**
 * Jaslinda's own mark: four ascending spectrum bars (the departments,
 * rising) beside the Archivo wordmark with its vermilion full stop.
 * The wordmark inherits the current colour, so it stays visible on
 * warm paper and on warm ink alike.
 */
const BARS = [
  { color: "#F2471B", height: "0.55rem" },
  { color: "#FF8A3D", height: "0.8rem" },
  { color: "#E9A93D", height: "1.05rem" },
  { color: "#1F6B4A", height: "1.3rem" },
];

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-end gap-2.5 whitespace-nowrap ${className}`}>
      <span aria-hidden className="flex items-end gap-[3px] pb-[3px]">
        {BARS.map((b) => (
          <span
            key={b.color}
            className="w-[4px] rounded-[1px]"
            style={{ background: b.color, height: b.height }}
          />
        ))}
      </span>
      <span className="display text-[1.55rem] leading-none tracking-[-0.05em]">
        Jaslinda<span className="text-vermilion">.</span>
      </span>
      <span
        className="mono hidden pb-[3px] text-[0.6rem] tracking-[0.22em] sm:inline"
        style={{ color: "color-mix(in oklab, currentColor 58%, transparent)" }}
      >
        Agency
      </span>
    </span>
  );
}
