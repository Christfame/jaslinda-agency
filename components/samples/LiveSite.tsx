"use client";
import { useState } from "react";
import { asset } from "@/lib/base";

/** A live, clickable sample website in a browser frame, with a desktop / phone toggle. */
export function LiveSite({ id, url, brand }: { id: string; url: string; brand: string }) {
  const [view, setView] = useState<"desktop" | "phone">("desktop");
  const src = asset(`/samples/live/${id}/`);
  const btn = (v: "desktop" | "phone", label: string) => (
    <button type="button" onClick={() => setView(v)} aria-pressed={view === v}
      className={`mono px-3 py-1.5 text-[0.7rem] transition ${view === v ? "bg-ink text-paper" : "text-ink/60 hover:text-ink"}`}>{label}</button>
  );
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 border border-ink/20 bg-paper-2 p-1">{btn("desktop", "Desktop")}{btn("phone", "Phone")}</div>
        <a href={src} target="_blank" rel="noopener" className="mono text-xs underline underline-offset-4">Open the full sample site ↗</a>
      </div>
      {view === "desktop" ? (
        <div className="overflow-hidden border border-ink/15 bg-paper-2 text-ink shadow-[0_30px_60px_-36px_rgba(23,18,14,.5)]">
          <div className="flex items-center gap-2 border-b border-ink/10 bg-paper px-4 py-2.5">
            <span aria-hidden className="h-2.5 w-2.5 bg-vermilion" /><span aria-hidden className="h-2.5 w-2.5 bg-chartreuse ring-1 ring-ink/20" /><span aria-hidden className="h-2.5 w-2.5 bg-ink" />
            <span className="mono ml-3 flex-1 truncate border border-ink/10 bg-paper-2 px-3 py-1 text-[0.7rem] text-stone">{url}</span>
          </div>
          <iframe src={src} title={`${brand}: live sample website`} loading="lazy" className="block h-[78vh] min-h-[520px] w-full border-0" />
        </div>
      ) : (
        <div className="mx-auto w-[300px] rounded-[40px] bg-ink p-2.5 shadow-[0_30px_60px_-30px_rgba(23,18,14,.65)] sm:w-[360px]">
          <iframe src={src} title={`${brand}: live sample website on a phone`} loading="lazy" className="block h-[640px] w-full rounded-[31px] border-0 bg-paper-2 sm:h-[720px]" />
        </div>
      )}
      <p className="mono mt-3 text-[0.7rem] opacity-60">Live and clickable: scroll it, try the menus, filters and booking forms. It is a sample, so nothing you enter is sent.</p>
    </div>
  );
}
