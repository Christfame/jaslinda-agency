/**
 * Jaslinda's mark is the wordmark itself: "Jaslinda." in Archivo with
 * AGENCY set beside it in spaced capitals. No bars, no letter sculpture.
 * It inherits the current colour, so it is black on white and white on
 * black alike; AGENCY sits at reduced strength against the name.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-baseline gap-2.5 whitespace-nowrap ${className}`}>
      <span className="display text-[1.55rem] leading-none tracking-[-0.05em]">
        Jaslinda.
      </span>
      <span
        className="mono hidden text-[0.6rem] tracking-[0.22em] sm:inline"
        style={{ color: "color-mix(in oklab, currentColor 58%, transparent)" }}
      >
        Agency
      </span>
    </span>
  );
}
