"use client";
import { useState } from "react";
import { asset } from "@/lib/base";

/** A live, clickable sample website in a browser frame, with a desktop / phone toggle. */
export function LiveSite({ id, url, brand }: { id: string; url: string; brand: string }) {
  const [view, setView] = useState<"desktop" | "phone">("desktop");
  const src = asset(`/samples/live/${id}/`);
  const btn = (v: "desktop" | "phone", label: string) => (
    <button type="button" onClick={() => setView(v)} aria-pressed={view === v}
      className={`mono rounded-full px-3 py-1 text-[0.7rem] transition ${view === v ? "bg-black text-white" : "text-black/60 hover:text-black"}`}>{label}</button>
  );
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-full border border-current/20 bg-white p-1">{btn("desktop", "Desktop")}{btn("phone", "Phone")}</div>
        <a href={src} target="_blank" rel="noopener" className="mono text-xs underline underline-offset-4">Open the full sample site ↗</a>
      </div>
      {view === "desktop" ? (
        <div className="overflow-hidden rounded-xl border border-black/10 bg-white text-black shadow-2xl">
          <div className="flex items-center gap-2 border-b border-black/10 bg-[#ece7df] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="mono ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-[0.7rem] text-black/60">{url}</span>
          </div>
          <iframe src={src} title={`${brand}: live sample website`} loading="lazy" className="block h-[78vh] min-h-[520px] w-full border-0" />
        </div>
      ) : (
        <div className="mx-auto w-[300px] rounded-[40px] bg-[#111] p-2.5 shadow-2xl sm:w-[360px]">
          <iframe src={src} title={`${brand}: live sample website on a phone`} loading="lazy" className="block h-[640px] w-full rounded-[31px] border-0 bg-white sm:h-[720px]" />
        </div>
      )}
      <p className="mono mt-3 text-[0.7rem] opacity-60">Live and clickable: scroll it, try the menus, filters and booking forms. It is a sample, so nothing you enter is sent.</p>
    </div>
  );
}
