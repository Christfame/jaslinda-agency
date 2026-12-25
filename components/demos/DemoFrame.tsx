export default function DemoFrame({ title, note, children, id, dark = true }: { title: string; note: string; children: React.ReactNode; id?: string; dark?: boolean }) {
  return (
    <div id={id} className={`scroll-mt-28 overflow-hidden border ${dark ? "border-black bg-black text-white" : "border-black/15 bg-white text-black"}`}>
      <div aria-hidden className={`h-1 ${dark ? "bg-white" : "bg-black"}`} />
      <div className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 ${dark ? "border-white/10" : "border-black/10"}`}>
        <span className="flex items-center gap-3"><span aria-hidden className={`h-2 w-2 animate-pulse motion-reduce:animate-none ${dark ? "bg-white" : "bg-black"}`} /><span className="mono">{title}</span></span>
        <span className="mono text-[0.6rem] opacity-60">{note}</span>
      </div>
      <div className="p-5 md:p-7">{children}</div>
    </div>
  );
}
