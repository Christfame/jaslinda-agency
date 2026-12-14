import Link from "next/link";
import { NAV } from "@/lib/nav";
import type { Department, SiteSettings } from "@/lib/types";
import Newsletter from "./Newsletter";
import { IS_STATIC } from "@/lib/base";

export default function Footer({ site, departments }: { site: SiteSettings; departments: Department[] }) {
  const { contact } = site;
  const socials = site.socials.filter((s) => s.url);
  return (
    <footer className="env-ink relative overflow-hidden border-t border-paper/10 pt-24">
      <div className="wrap grid grid-cols-12 gap-y-14 gap-x-6">
        <div className="col-span-12 lg:col-span-5">
          <p className="serif-i fs-l leading-[1.02]">Creative thinking.<br />Digital execution.<br /><span className="text-vermilion">Endless possibilities.</span></p>
          {(!IS_STATIC || site.forms?.newsletterEndpoint) && <div className="mt-10 max-w-md"><Newsletter endpoint={site.forms?.newsletterEndpoint ?? ""} /></div>}
        </div>
        <nav className="col-span-6 md:col-span-4 lg:col-span-2" aria-label="Footer">
          <p className="mono mb-5 text-paper/40">Navigate</p>
          <ul className="space-y-2">{NAV.map((n) => <li key={n.href}><Link className="ulink" href={n.href}>{n.label}</Link></li>)}</ul>
        </nav>
        <div className="col-span-6 md:col-span-4 lg:col-span-3">
          <p className="mono mb-5 text-paper/40">Departments</p>
          <ul className="space-y-2">{departments.map((d) => <li key={d.slug}><Link className="ulink" href={`/services/${d.slug}`}>{d.shortName}</Link></li>)}</ul>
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
      <div className="wrap mt-24 flex flex-wrap items-end justify-between gap-4 border-t border-paper/10 py-6 text-sm text-paper/50">
        <span>© {new Date().getFullYear()} Jaslinda Agency. All rights reserved.</span>
        <span className="mono">Concept and sample work is labelled as such throughout this site.</span>
      </div>
      <div aria-hidden className="pointer-events-none select-none overflow-hidden leading-none">
        <p className="display translate-y-[18%] whitespace-nowrap text-center text-[23.5vw] text-paper/[0.06]">Jaslinda<span className="text-vermilion/40">.</span></p>
      </div>
    </footer>
  );
}
