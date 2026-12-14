export default function DemoFrame({ title, note, children, id, dark = true }: { title: string; note: string; children: React.ReactNode; id?: string; dark?: boolean }) {
  return (
    <div id={id} className={`scroll-mt-28 overflow-hidden rounded-[22px] border ${dark ? "border-white/12 bg-[#0e1220] text-[#E7ECF5]" : "border-ink/12 bg-white text-ink"}`}>
      <div className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 ${dark ? "border-white/10" : "border-ink/10"}`}>
        <span className="flex items-center gap-3"><span className="h-2 w-2 animate-pulse rounded-full bg-[#7CF2C4]" /><span className="mono">{title}</span></span>
        <span className="mono text-[0.6rem] opacity-60">{note}</span>
      </div>
      <div className="p-5 md:p-7">{children}</div>
    </div>
  );
}
