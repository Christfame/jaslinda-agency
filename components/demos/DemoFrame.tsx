export default function DemoFrame({ title, note, children, id, dark = true }: { title: string; note: string; children: React.ReactNode; id?: string; dark?: boolean }) {
  return (
    <div id={id} className={`scroll-mt-28 overflow-hidden border ${dark ? "border-ink bg-ink text-paper" : "border-ink/15 bg-paper-2 text-ink"}`}>
      <div aria-hidden className="spectrum-bar" />
      <div className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 ${dark ? "border-paper/10" : "border-ink/10"}`}>
        <span className="flex items-center gap-3"><span aria-hidden className="h-2 w-2 animate-pulse bg-chartreuse" /><span className="mono">{title}</span></span>
        <span className="mono text-[0.6rem] opacity-60">{note}</span>
      </div>
      <div className="p-5 md:p-7">{children}</div>
    </div>
  );
}
