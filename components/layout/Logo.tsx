export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="display text-[1.55rem] leading-none tracking-[-0.06em]">Jaslinda<span className="text-vermilion">.</span></span>
      <span className="mono hidden text-[0.6rem] opacity-60 sm:inline">Agency</span>
    </span>
  );
}
