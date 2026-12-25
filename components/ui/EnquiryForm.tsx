"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BASE_PATH, IS_STATIC } from "@/lib/base";

type Dept = { slug: string; number: string; shortName: string; accent: string; services: string[] };
type Errors = Partial<Record<"name" | "email" | "services" | "description" | "file", string>>;

export default function EnquiryForm({ departments, budgets, timelines, fallbackEmail, endpoint = "", responseNote = "" }: { departments: Dept[]; budgets: string[]; timelines: string[]; fallbackEmail: string; endpoint?: string; responseNote?: string }) {
  const params = useSearchParams();
  const [selected, setSelected] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [drag, setDrag] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "prepared" | "error">("idle");
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);
  const connected = Boolean(endpoint) || !IS_STATIC;
  const [message, setMessage] = useState("");
  const [viaMail, setViaMail] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const s = params.getAll("service");
    const d = departments.find((x) => x.slug === params.get("department"));
    const init = [...s, d ? `${d.shortName} (general)` : null].filter(Boolean) as string[];
    if (init.length) setSelected((cur) => Array.from(new Set([...cur, ...init])));
    // Details handed over by Jas, the AI assistant (the visitor still reviews and sends).
    const f = form.current;
    for (const k of ["name", "email", "description"] as const) {
      const v = params.get(k); const el = f?.elements.namedItem(k) as HTMLInputElement | HTMLTextAreaElement | null;
      if (v && el && !el.value) el.value = v;
    }
    const b = params.get("budget"); if (b && budgets.includes(b)) setBudget(b);
    const t = params.get("timeline"); if (t && timelines.includes(t)) setTimeline(t);
  }, [params, departments, budgets, timelines]);

  const all = useMemo(() => departments.flatMap((d) => d.services.map((s) => ({ s, d }))), [departments]);
  const matches = q.trim().length > 1 ? all.filter(({ s }) => s.toLowerCase().includes(q.toLowerCase())).slice(0, 10) : [];
  const toggle = (v: string) => setSelected((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]));

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    if (String(fd.get("name") ?? "").trim().length < 2) e.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(fd.get("email") ?? ""))) e.email = "Please enter a valid email address.";
    if (!selected.length) e.services = "Choose at least one service or department.";
    if (String(fd.get("description") ?? "").trim().length < 20) e.description = "A few more details help us reply properly (20+ characters).";
    if (file && file.size > 5 * 1024 * 1024) e.file = "Attachments must be 5 MB or smaller.";
    return e;
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      setState("error"); setMessage("Please check the highlighted fields.");
      form.current?.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"], #svc-search`)?.focus();
      return;
    }
    fd.delete("services"); selected.forEach((s) => fd.append("services", s));
    fd.set("budget", budget); fd.set("timeline", timeline); fd.set("source", window.location.href);
    if (file) fd.set("file", file); else fd.delete("file");
    if (fd.get("website")) { setState("sent"); return; } // honeypot
    // Static hosting with no form service configured: never pretend to send.
    // Prepare a clean summary the visitor can copy, download, or open in email.
    if (!endpoint && IS_STATIC) {
      const body = [
        "Project enquiry — Jaslinda Agency",
        "",
        "Name: " + fd.get("name"),
        "Email: " + fd.get("email"),
        "Company: " + (fd.get("company") || "—"),
        "Services: " + selected.join(", "),
        "Budget: " + (budget || "—"),
        "Timeline: " + (timeline || "—"),
        "",
        "Project description:",
        String(fd.get("description") ?? ""),
        file ? "\nAttachment to share: " + file.name + " (attach it when sending)" : "",
      ].filter(Boolean).join("\n");
      setSummary(body);
      setCopied(false);
      setState("prepared");
      setMessage("");
      window.setTimeout(() => document.getElementById("enquiry-prepared")?.focus(), 50);
      return;
    }
    if (endpoint) { fd.set("_subject", `Project enquiry — ${fd.get("name")}`); fd.set("_replyto", String(fd.get("email") ?? "")); fd.set("services", selected.join(", ")); }
    setState("sending"); setMessage("");
    try {
      const res = await fetch(endpoint || `${BASE_PATH}/api/enquiry`, { method: "POST", body: fd, headers: { Accept: "application/json" } });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) { setErrors(json.errors ?? {}); throw new Error(json.error || "Something went wrong. Please try again."); }
      setState("sent");
    } catch (err) {
      setState("error"); setMessage((err as Error).message);
    }
  }

  if (state === "prepared") {
    const mailto = fallbackEmail
      ? `mailto:${fallbackEmail}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(summary)}`
      : "";
    return (
      <div className="rounded-[24px] border border-paper/20 bg-paper/[0.04] p-6 md:p-10" role="status">
        <p className="mono text-vermilion">Not sent yet</p>
        <h2 id="enquiry-prepared" tabIndex={-1} className="display fs-l mt-5 outline-none">Your enquiry summary is ready.</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper/75">
          Online sending is not connected on this site yet, so nothing has been sent or stored. Copy or download this summary and send it through your usual email or messaging app{fallbackEmail ? ", or open it in your email app below" : ""}. {responseNote}
        </p>
        <label className="mt-8 block">
          <span className="mono mb-3 block text-paper/60">Enquiry summary</span>
          <textarea id="enquiry-summary" readOnly value={summary} rows={14} className="w-full rounded-2xl border border-paper/20 bg-ink p-4 text-sm leading-relaxed text-paper outline-none focus:border-vermilion" />
        </label>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn btn-solid" onClick={async () => {
            try { await navigator.clipboard.writeText(summary); setCopied(true); }
            catch { document.querySelector<HTMLTextAreaElement>("#enquiry-summary")?.select(); }
          }}>{copied ? "Copied ✓" : "Copy summary"}</button>
          <button type="button" className="btn btn-ghost" onClick={() => {
            const url = URL.createObjectURL(new Blob([summary], { type: "text/plain;charset=utf-8" }));
            const a = document.createElement("a"); a.href = url; a.download = "jaslinda-enquiry.txt"; a.click();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          }}>Download .txt</button>
          {mailto && <a className="btn btn-ghost" href={mailto}>Open in email app</a>}
          <button type="button" className="ulink px-2 py-3 font-semibold" onClick={() => setState("idle")}>Edit enquiry</button>
        </div>
      </div>
    );
  }

  if (state === "sent") {
    return (
      <div className="rounded-[24px] bg-vermilion p-10 text-ink md:p-14" role="status">
        <p className="mono">{viaMail ? "Almost done" : "Enquiry received"}</p>
        <p className="display fs-l mt-6">{viaMail ? "Your email is ready to send." : <>Thank you. We&apos;ll be in touch.</>}</p>
        <p className="mt-6 max-w-lg text-lg">{viaMail
          ? <>We&apos;ve opened your email app with your brief filled in. Press send there to reach us{file ? ", and attach your file" : ""}. If nothing opened, write to <a className="underline" href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.</>
          : <>A member of the team will read your brief personally and reply by email. If it&apos;s urgent, mention that in a follow-up and we&apos;ll prioritise it.</>}</p>
        <button onClick={() => { setViaMail(false); setState("idle"); form.current?.reset(); setSelected([]); setFile(null); }} className="mono mt-10 underline">Send another enquiry</button>
      </div>
    );
  }

  const field = "w-full border-b border-paper/25 bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-paper/30 focus:border-vermilion aria-[invalid=true]:border-vermilion";
  const Err = ({ k }: { k: keyof Errors }) => errors[k] ? <p id={`${k}-err`} className="mt-2 text-sm text-vermilion">{errors[k]}</p> : null;

  return (
    <form ref={form} onSubmit={submit} noValidate className="space-y-16" encType="multipart/form-data">
      {!connected && (
        <div className="rounded-2xl border border-vermilion/50 bg-vermilion/10 p-5 text-sm leading-relaxed" role="note">
          <strong>Online sending is not connected yet.</strong> Fill this in and we will prepare a clean enquiry summary for you to copy, download, or open in your email app. Nothing is sent or stored by this page. {responseNote}
        </div>
      )}
      <fieldset>
        <legend className="mono mb-8 flex items-center gap-3 text-paper/60"><span className="text-vermilion">01</span> About you</legend>
        <div className="grid gap-8 md:grid-cols-2">
          <label className="block"><span className="sr-only">Name</span><input name="name" autoComplete="name" placeholder="Your name *" className={field} aria-invalid={!!errors.name} aria-describedby="name-err" /><Err k="name" /></label>
          <label className="block"><span className="sr-only">Email</span><input name="email" type="email" autoComplete="email" placeholder="Email address *" className={field} aria-invalid={!!errors.email} aria-describedby="email-err" /><Err k="email" /></label>
          <label className="block md:col-span-2"><span className="sr-only">Company or brand</span><input name="company" autoComplete="organization" placeholder="Company or brand" className={field} /></label>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mono mb-3 flex items-center gap-3 text-paper/60"><span className="text-vermilion">02</span> What do you need? <span className="normal-case tracking-normal text-paper/40">— choose as many as apply</span></legend>
        {selected.length > 0 && (
          <ul className="mb-5 mt-5 flex flex-wrap gap-2" aria-label="Selected services">
            {selected.map((s) => <li key={s}><button type="button" onClick={() => toggle(s)} className="flex items-center gap-2 rounded-full bg-vermilion px-3.5 py-1.5 text-sm text-ink" aria-label={`Remove ${s}`}>{s} <span aria-hidden>×</span></button></li>)}
          </ul>
        )}
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Departments">
          {departments.map((d) => {
            const v = `${d.shortName} (general)`;
            const on = selected.includes(v);
            return <button type="button" key={d.slug} onClick={() => toggle(v)} aria-pressed={on} className={`rounded-full border px-3.5 py-2 text-sm transition-colors ${on ? "border-paper bg-paper text-ink" : "border-paper/25 hover:border-paper"}`}><span className="mono mr-1.5 text-[0.6rem]" style={{ color: on ? undefined : d.accent }}>{d.number}</span>{d.shortName}</button>;
          })}
        </div>
        <div className="relative mt-6">
          <label htmlFor="svc-search" className="sr-only">Search specific services</label>
          <input id="svc-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Or search specific services — e.g. “Klaviyo”, “KDP formatting”, “n8n”" className={field} aria-invalid={!!errors.services} aria-describedby="services-err" autoComplete="off" />
          {matches.length > 0 && (
            <ul className="mt-3 grid gap-1 sm:grid-cols-2">
              {matches.map(({ s, d }) => {
                const on = selected.includes(s);
                return <li key={d.slug + s}><button type="button" onClick={() => toggle(s)} aria-pressed={on} className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${on ? "bg-paper text-ink" : "bg-paper/5 hover:bg-paper/10"}`}><span>{s}</span><span className="mono text-[0.6rem] opacity-60">{on ? "Added ✓" : d.shortName}</span></button></li>;
              })}
            </ul>
          )}
          <Err k="services" />
        </div>
      </fieldset>

      <fieldset>
        <legend className="mono mb-8 flex items-center gap-3 text-paper/60"><span className="text-vermilion">03</span> Your project</legend>
        <label className="block"><span className="sr-only">Project description</span>
          <textarea name="description" rows={6} placeholder="Tell us about the project — goals, audience, what exists today, any links… *" className={`${field} resize-y`} aria-invalid={!!errors.description} aria-describedby="description-err" />
          <Err k="description" />
        </label>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div role="radiogroup" aria-label="Estimated budget">
            <p className="mono mb-4 text-paper/50">Estimated budget</p>
            <div className="flex flex-wrap gap-2">{budgets.map((b) => <button type="button" key={b} role="radio" aria-checked={budget === b} onClick={() => setBudget(budget === b ? "" : b)} className={`rounded-full border px-3.5 py-2 text-sm ${budget === b ? "border-vermilion bg-vermilion text-ink" : "border-paper/25 hover:border-paper"}`}>{b}</button>)}</div>
          </div>
          <div role="radiogroup" aria-label="Timeline">
            <p className="mono mb-4 text-paper/50">Timeline</p>
            <div className="flex flex-wrap gap-2">{timelines.map((t) => <button type="button" key={t} role="radio" aria-checked={timeline === t} onClick={() => setTimeline(timeline === t ? "" : t)} className={`rounded-full border px-3.5 py-2 text-sm ${timeline === t ? "border-vermilion bg-vermilion text-ink" : "border-paper/25 hover:border-paper"}`}>{t}</button>)}</div>
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mono mb-8 flex items-center gap-3 text-paper/60"><span className="text-vermilion">04</span> Attachment <span className="normal-case tracking-normal text-paper/40">— optional · PDF, image, DOC, TXT or ZIP · max 5 MB</span></legend>
        <label
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f) setFile(f); }}
          className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed p-10 text-center transition-colors ${drag ? "border-vermilion bg-vermilion/10" : "border-paper/25 hover:border-paper/60"}`}
        >
          <input type="file" name="file" className="sr-only" accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.txt,.zip" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          {file ? <><span className="font-semibold">{file.name}</span><span className="mono text-paper/50">{(file.size / 1024 / 1024).toFixed(2)} MB · click to replace</span></> : <><span>Drop a brief, sketch or reference here</span><span className="mono text-paper/50">or click to browse</span></>}
        </label>
        <Err k="file" />
      </fieldset>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-col gap-4 border-t border-paper/15 pt-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-md text-sm text-paper/50">{connected ? "By sending, you agree we may store your details to reply to this enquiry. We never share them." : "Your details stay in your browser until you copy, download, or email the prepared summary yourself."}</p>
        <button disabled={state === "sending"} className="btn btn-solid justify-center !px-10 !py-5 text-base disabled:opacity-60">
          {state === "sending" ? "Sending…" : connected ? <>Send enquiry <span className="arrow">→</span></> : <>Prepare my enquiry summary <span className="arrow">→</span></>}
        </button>
      </div>
      <div role="alert" aria-live="assertive">
        {state === "error" && message && (
          <p className="rounded-xl border border-vermilion/50 bg-vermilion/10 p-4 text-sm">
            {message}
            {fallbackEmail && <> You can also email <a className="underline" href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.</>}
          </p>
        )}
      </div>
    </form>
  );
}
