/**
 * Wordmark: Archivo bold (inherits colour — navy in the header bar),
 * electric-blue full stop, muted AGENCY micro-label.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-baseline gap-2 whitespace-nowrap ${className}`}>
      <span className="display text-[1.55rem] leading-none tracking-[-0.05em]">
        Jaslinda<span className="text-blue">.</span>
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
