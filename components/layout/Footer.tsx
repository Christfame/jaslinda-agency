import Link from "next/link";
import { NAV } from "@/lib/nav";
import type { Department, SiteSettings } from "@/lib/types";
import Newsletter from "./Newsletter";
import { IS_STATIC } from "@/lib/base";

export default function Footer({ site, departments }: { site: SiteSettings; departments: Department[] }) {
  const { contact } = site;
  const socials = site.socials.filter((s) => s.url);
  return (
    <footer className="relative overflow-hidden pt-24 text-paper" style={{ background: "linear-gradient(160deg, #0D0C0A 0%, #10131F 58%, #0E2A2B 115%)" }}>
      <div aria-hidden className="accent-rule absolute inset-x-0 top-0 h-1" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full bg-[#E23B6B]/12 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-24 h-64 w-64 rounded-full bg-[#2F6FED]/12 blur-3xl" />
      <div className="wrap relative grid grid-cols-12 gap-y-14 gap-x-6">
        <div className="col-span-12 lg:col-span-5">
          <p className="serif-i fs-l leading-[1.02]">Creative thinking.<br />Digital execution.<br /><span className="text-gradient-warm">Endless possibilities.</span></p>
          {(!IS_STATIC || site.forms?.newsletterEndpoint) && <div className="mt-10 max-w-md"><Newsletter endpoint={site.forms?.newsletterEndpoint ?? ""} /></div>}
        </div>
        <nav className="col-span-6 md:col-span-4 lg:col-span-2" aria-label="Footer">
          <p className="mono mb-5 text-paper/40">Navigate</p>
          <ul className="space-y-2">{NAV.map((n) => <li key={n.href}><Link className="ulink" href={n.href}>{n.label}</Link></li>)}</ul>
        </nav>
        <div className="col-span-6 md:col-span-4 lg:col-span-3">
          <p className="mono mb-5 text-paper/40">Departments</p>
          <ul className="space-y-2">{departments.map((d) => <li key={d.slug}><Link className="group inline-flex items-center gap-2.5" href={`/services/${d.slug}`}><span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-150" style={{ background: d.theme.accent, boxShadow: `0 0 0 3px ${d.theme.accent}26` }} /><span className="ulink">{d.shortName}</span></Link></li>)}</ul>
        </div>
        <div className="col-span-12 md:col-span-4 lg:col-span-2">
          <p className="mono mb-5 text-paper/40">Contact</p>
          <ul className="space-y-2">
            {contact.email && <li><a className="ulink" href={`mailto:${contact.email}`}>{contact.email}</a></li>}
            {contact.phone && <li><a className="ulink" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>}
            {contact.whatsapp && <li><a className="ulink" target="_blank" rel="noreferrer" href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}>WhatsApp</a></li>}
            {contact.location && <li className="text-paper/60">{contact.location}</li>}
            <li><Link className="ulink text-vermilion" href="/contact">Project enquiry →</Link></li>
          </ul>
          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1">{socials.map((s) => <li key={s.label}><a className="mono ulink" href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul>
          )}
        </div>
      </div>
      <div className="wrap relative mt-24 flex flex-wrap items-end justify-between gap-4 border-t border-paper/10 py-6 text-sm text-paper/60">
        <span>© {new Date().getFullYear()} Jaslinda Agency. All rights reserved.</span>
        <span className="mono">Concept and sample work is labelled as such throughout this site.</span>
      </div>
      <div aria-hidden className="pointer-events-none select-none overflow-hidden leading-none">
        <p className="display translate-y-[18%] whitespace-nowrap bg-gradient-to-r from-[#F2471B]/25 via-[#E23B6B]/20 to-[#2F6FED]/25 bg-clip-text text-center text-[23.5vw] text-transparent">Jaslinda.</p>
      </div>
    </footer>
  );
}
