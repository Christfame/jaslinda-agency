"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BASE_PATH, IS_STATIC } from "@/lib/base";

type Dept = { slug: string; number: string; shortName: string; accent: string; services: string[] };
type Errors = Partial<Record<"name" | "email" | "services" | "description" | "file", string>>;
type Snapshot = { name: string; email: string; company: string; description: string };

/**
 * Project enquiry form (white / black / neutral system, Archivo
 * throughout, squared controls, inverted black/white hovers).
 *
 * Honesty contract, unchanged: on static hosting with no form service
 * configured, online sending is NOT connected — the form never pretends to
 * send. It prepares a clean summary the visitor copies, downloads, or opens
 * in their email app (step 3, labelled as such). Prefill params
 * (?department=, ?service=, plus Jas hand-over fields) keep working, budget
 * bands come from content, and no contact details are invented: the email
 * app button only appears when a real fallback email is configured.
 */
export default function EnquiryForm({ departments, budgets, timelines, fallbackEmail, whatsapp = "", endpoint = "", responseNote = "" }: { departments: Dept[]; budgets: string[]; timelines: string[]; fallbackEmail: string; whatsapp?: string; endpoint?: string; responseNote?: string }) {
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
  const [snapshot, setSnapshot] = useState<Snapshot>({ name: "", email: "", company: "", description: "" });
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
    // Keep the typed answers so "Edit enquiry" returns to a filled form,
    // not a blank one.
    setSnapshot({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      company: String(fd.get("company") ?? ""),
      description: String(fd.get("description") ?? ""),
    });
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
    const waDigits = whatsapp.replace(/[^\d]/g, "");
    const waHref = waDigits ? `https://wa.me/${waDigits}?text=${encodeURIComponent(summary)}` : "";
    return (
      <div className="card bg-white p-6 text-black ring-1 ring-black/10 md:p-10" role="status">
        <p className="mono text-neutral-600">
          Step 3 · Not sent yet
        </p>
        <h2 id="enquiry-prepared" tabIndex={-1} className="display mt-5 text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] text-black outline-none">
          Your enquiry summary is <span className="underline decoration-4 underline-offset-8">ready.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-black/75">
          Online sending is not connected on this site yet, so nothing has been sent or stored. Send this summary yourself — pick whichever is easiest: {responseNote}
        </p>
        <ol className="mt-7 grid gap-3 text-sm sm:grid-cols-3">
          <li className="bg-neutral-100 p-4 ring-1 ring-black/10"><span className="mono text-black">Option A</span><span className="mt-1 block leading-relaxed text-black/75">Copy the summary and paste it into your email or messaging app.</span></li>
          <li className="bg-neutral-100 p-4 ring-1 ring-black/10"><span className="mono text-black">Option B</span><span className="mt-1 block leading-relaxed text-black/75">Download it as a text file and attach or paste it wherever you write to us.</span></li>
          <li className="bg-neutral-100 p-4 ring-1 ring-black/10"><span className="mono text-black">Option C</span><span className="mt-1 block leading-relaxed text-black/75">{mailto ? "Open it in your email app, already filled in, and press send there." : "Paste it into a new message in the app you already use — that is the whole job."}</span></li>
        </ol>
        <label className="mt-8 block">
          <span className="mono mb-3 block text-black/60">Enquiry summary</span>
          <textarea id="enquiry-summary" readOnly value={summary} rows={14} className="w-full border border-black/15 bg-neutral-50 p-4 text-sm leading-relaxed text-black outline-none focus:border-black focus:ring-2 focus:ring-black/20" />
        </label>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" className="btn btn-solid bg-black text-white ring-1 ring-black transition-colors hover:bg-white hover:text-black" onClick={async () => {
            try { await navigator.clipboard.writeText(summary); setCopied(true); }
            catch { document.querySelector<HTMLTextAreaElement>("#enquiry-summary")?.select(); }
          }}>{copied ? "Copied ✓" : "Copy summary"}</button>
          <button type="button" className="btn btn-ghost bg-white text-black ring-1 ring-black/25 transition-colors hover:bg-black hover:text-white" onClick={() => {
            const url = URL.createObjectURL(new Blob([summary], { type: "text/plain;charset=utf-8" }));
            const a = document.createElement("a"); a.href = url; a.download = "jaslinda-enquiry.txt"; a.click();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          }}>Download .txt</button>
          {mailto && <a className="btn btn-ghost bg-white text-black ring-1 ring-black/25 transition-colors hover:bg-black hover:text-white" href={mailto}>Open in email app</a>}
          {waHref && <a className="btn btn-ghost bg-white text-black ring-1 ring-black/25 transition-colors hover:bg-black hover:text-white" href={waHref} target="_blank" rel="noreferrer">Send on WhatsApp</a>}
          <button type="button" className="ulink px-2 py-3 font-semibold text-black" onClick={() => setState("idle")}>Edit enquiry</button>
        </div>
        {file && <p className="mt-5 text-sm text-black/65">Remember to attach <strong className="font-semibold text-black">{file.name}</strong> when you send — the summary mentions it, but the file itself stays with you.</p>}
      </div>
    );
  }

  if (state === "sent") {
    return (
      <div className="bg-black p-10 text-white md:p-14" role="status">
        <p className="mono">{viaMail ? "Almost done" : "Enquiry received"}</p>
        <p className="display mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-[1.02]">{viaMail ? "Your email is ready to send." : <>Thank you. We&apos;ll be in touch.</>}</p>
        <p className="mt-6 max-w-lg text-lg leading-relaxed">{viaMail
          ? <>We&apos;ve opened your email app with your brief filled in. Press send there to reach us{file ? ", and attach your file" : ""}. If nothing opened, write to <a className="underline" href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.</>
          : <>A member of the team will read your brief personally and reply by email. If it&apos;s urgent, mention that in a follow-up and we&apos;ll prioritise it.</>}</p>
        <button onClick={() => { setViaMail(false); setState("idle"); setSnapshot({ name: "", email: "", company: "", description: "" }); setSelected([]); setFile(null); setBudget(""); setTimeline(""); }} className="mono mt-10 underline">Send another enquiry</button>
      </div>
    );
  }

  const field = "w-full border border-black/15 bg-white px-4 py-3 text-lg text-black outline-none transition-colors placeholder:text-neutral-400 focus:border-black focus:ring-2 focus:ring-black/20 aria-[invalid=true]:border-black aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-black/25";
  const label = "mono mb-2 block text-black/60";
  const Err = ({ k }: { k: keyof Errors }) => errors[k] ? <p id={`${k}-err`} className="mt-2 text-sm font-medium font-semibold text-black underline decoration-2 underline-offset-4">{errors[k]}</p> : null;
  const Legend = ({ n, children }: { n: string; children: React.ReactNode }) => (
    <legend className="mb-7 flex items-center gap-3">
      <span aria-hidden className="mono shrink-0 bg-black px-1.5 py-0.5 text-white">{n}</span>
      <span className="mono text-black/70">{children}</span>
    </legend>
  );

  return (
    <form ref={form} onSubmit={submit} noValidate className="card space-y-14 bg-white p-6 text-black ring-1 ring-black/10 md:p-10" encType="multipart/form-data">
      {!connected && (
        <div className="border border-black/30 bg-neutral-100 p-5 text-sm leading-relaxed text-black" role="note">
          <strong className="font-semibold">Online sending is not connected yet — here is the short way round it.</strong>{" "}
          Step 1: fill this in. Step 2 (the button below) prepares a clean enquiry summary for you to copy, download, or open in your email app (step 3). Nothing is sent or stored by this page. {responseNote}
        </div>
      )}
      <fieldset>
        <Legend n="01">About you</Legend>
        <div className="grid gap-6 md:grid-cols-2">
          <label className="block"><span className={label}>Your name *</span><input name="name" autoComplete="name" defaultValue={snapshot.name} placeholder="Your name" className={field} aria-invalid={!!errors.name} aria-describedby="name-err" /><Err k="name" /></label>
          <label className="block"><span className={label}>Email address *</span><input name="email" type="email" autoComplete="email" defaultValue={snapshot.email} placeholder="Email address" className={field} aria-invalid={!!errors.email} aria-describedby="email-err" /><Err k="email" /></label>
          <label className="block md:col-span-2"><span className={label}>Company or brand <span className="normal-case tracking-normal text-black/45">(optional)</span></span><input name="company" autoComplete="organization" defaultValue={snapshot.company} placeholder="Company or brand" className={field} /></label>
        </div>
      </fieldset>

      <fieldset>
        <Legend n="02">What do you need? <span className="normal-case tracking-normal text-black/45">— choose as many as apply</span></Legend>
        {selected.length > 0 && (
          <ul className="mb-5 flex flex-wrap gap-2" aria-label="Selected services">
            {selected.map((s) => <li key={s}><button type="button" onClick={() => toggle(s)} className="flex items-center gap-2 bg-black px-3.5 py-1.5 text-sm text-white ring-1 ring-black transition-colors hover:bg-white hover:text-black" aria-label={`Remove ${s}`}><span aria-hidden className="h-1.5 w-1.5 bg-white" />{s} <span aria-hidden>×</span></button></li>)}
          </ul>
        )}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Departments">
          {departments.map((d) => {
            const v = `${d.shortName} (general)`;
            const on = selected.includes(v);
            return <button type="button" key={d.slug} onClick={() => toggle(v)} aria-pressed={on} className={`border px-3.5 py-2 text-sm transition-colors ${on ? "border-black bg-black text-white" : "border-black/20 bg-white text-black hover:border-black hover:bg-neutral-100"}`}><span aria-hidden className={`mr-1.5 inline-block h-1.5 w-1.5 align-middle ${on ? "bg-white" : "bg-black"}`} /><span className={`mono mr-1.5 text-[0.6rem] ${on ? "text-white/70" : "text-neutral-500"}`}>{d.number}</span>{d.shortName}</button>;
          })}
        </div>
        <div className="relative mt-6">
          <label htmlFor="svc-search" className={label}>Or search specific services</label>
          <input id="svc-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. “Klaviyo”, “KDP formatting”, “n8n”" className={field} aria-invalid={!!errors.services} aria-describedby="services-err" autoComplete="off" />
          {matches.length > 0 && (
            <ul className="mt-3 grid gap-1 sm:grid-cols-2">
              {matches.map(({ s, d }) => {
                const on = selected.includes(s);
                return <li key={d.slug + s}><button type="button" onClick={() => toggle(s)} aria-pressed={on} className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm transition-colors ${on ? "bg-black text-white" : "bg-neutral-100 text-black hover:bg-neutral-200"}`}><span>{s}</span><span className="mono text-[0.6rem] opacity-70">{on ? "Added ✓" : d.shortName}</span></button></li>;
              })}
            </ul>
          )}
          <Err k="services" />
        </div>
      </fieldset>

      <fieldset>
        <Legend n="03">Your project</Legend>
        <label className="block"><span className={label}>Project description *</span>
          <textarea name="description" rows={6} defaultValue={snapshot.description} placeholder="Tell us about the project — goals, audience, what exists today, any links…" className={`${field} resize-y`} aria-invalid={!!errors.description} aria-describedby="description-err" />
          <Err k="description" />
        </label>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div role="radiogroup" aria-label="Estimated budget">
            <p className="mono mb-4 text-black/60">Estimated budget</p>
            <div className="flex flex-wrap gap-2">{budgets.map((b) => <button type="button" key={b} role="radio" aria-checked={budget === b} onClick={() => setBudget(budget === b ? "" : b)} className={`border px-3.5 py-2 text-sm transition-colors ${budget === b ? "border-black bg-black text-white" : "border-black/20 bg-white text-black hover:border-black hover:bg-neutral-100"}`}>{b}</button>)}</div>
          </div>
          <div role="radiogroup" aria-label="Timeline">
            <p className="mono mb-4 text-black/60">Timeline</p>
            <div className="flex flex-wrap gap-2">{timelines.map((t) => <button type="button" key={t} role="radio" aria-checked={timeline === t} onClick={() => setTimeline(timeline === t ? "" : t)} className={`border px-3.5 py-2 text-sm transition-colors ${timeline === t ? "border-black bg-black text-white" : "border-black/20 bg-white text-black hover:border-black hover:bg-neutral-100"}`}>{t}</button>)}</div>
          </div>
        </div>
      </fieldset>

      <fieldset>
        <Legend n="04">Attachment <span className="normal-case tracking-normal text-black/45">— optional · PDF, image, DOC, TXT or ZIP · max 5 MB</span></Legend>
        <label
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f) setFile(f); }}
          className={`flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed p-10 text-center text-black transition-colors ${drag ? "border-black bg-neutral-100 ring-2 ring-black/20" : "border-black/25 bg-neutral-50 hover:border-black hover:bg-neutral-100"}`}
        >
          <input type="file" name="file" className="sr-only" accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.txt,.zip" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          {file ? <><span className="font-semibold">{file.name}</span><span className="mono text-black/55">{(file.size / 1024 / 1024).toFixed(2)} MB · click to replace</span></> : <><span>Drop a brief, sketch or reference here</span><span className="mono text-black/55">or click to browse</span></>}
        </label>
        <Err k="file" />
        {!connected && file && <p className="mt-3 text-sm text-black/65">Since sending is not connected, this file stays on your device — attach it yourself when you send the summary.</p>}
      </fieldset>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-col gap-4 border-t border-black/10 pt-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-md text-sm leading-relaxed text-black/60">{connected ? "By sending, you agree we may store your details to reply to this enquiry. We never share them." : "Your details stay in your browser until you copy, download, or email the prepared summary yourself."}</p>
        <button disabled={state === "sending"} className="btn btn-solid justify-center bg-black !px-10 !py-5 text-base text-white ring-1 ring-black transition-colors hover:bg-white hover:text-black disabled:opacity-60">
          {state === "sending" ? "Sending…" : connected ? <>Send enquiry <span className="arrow">→</span></> : <>Step 2 · Prepare my enquiry summary <span className="arrow">→</span></>}
        </button>
      </div>
      <div role="alert" aria-live="assertive">
        {state === "error" && message && (
          <p className="border border-black bg-neutral-100 p-4 text-sm text-black">
            {message}
            {fallbackEmail && <> You can also email <a className="underline" href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.</>}
          </p>
        )}
      </div>
    </form>
  );
}
