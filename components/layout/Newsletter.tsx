"use client";
import { useState } from "react";
import { BASE_PATH } from "@/lib/base";

export default function Newsletter({ endpoint = "" }: { endpoint?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setState("sending");
    try {
      if (data.get("company")) { setState("ok"); setMsg("You're on the list. Thank you."); return; }
      const res = endpoint
        ? await fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: (() => { const f = new FormData(); f.set("email", String(data.get("email") ?? "")); f.set("_subject", "Newsletter sign-up"); return f; })() })
        : await fetch(`${BASE_PATH}/api/newsletter`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: data.get("email"), company: data.get("company") }) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setState("ok"); setMsg("You're on the list. Thank you.");
    } catch (err) {
      setState("error"); setMsg((err as Error).message);
    }
  }
  return (
    <form onSubmit={submit} className="w-full" noValidate>
      <label htmlFor="nl-email" className="mono mb-3 block text-paper/55">Journal by email</label>
      <div className="flex items-center rounded-[10px] border border-paper/25 bg-ink-2 px-4 transition-colors focus-within:border-paper">
        <input id="nl-email" name="email" type="email" required placeholder="you@company.com" autoComplete="email"
          className="w-full bg-transparent py-3 text-lg text-paper outline-none placeholder:text-paper/35" />
        <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button disabled={state === "sending"} className="mono shrink-0 py-3 pl-4 text-paper underline-offset-4 transition-colors hover:underline disabled:opacity-50">{state === "sending" ? "Sending…" : "Subscribe →"}</button>
      </div>
      <p role="status" aria-live="polite" className={`mt-2 min-h-5 text-sm ${state === "error" ? "font-semibold text-paper underline decoration-2 underline-offset-4" : "text-paper/60"}`}>{msg}</p>
    </form>
  );
}
