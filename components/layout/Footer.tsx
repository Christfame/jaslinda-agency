import Link from "next/link";
import { NAV } from "@/lib/nav";
import type { Department, SiteSettings } from "@/lib/types";
import SiteLink from "@/components/ui/SiteLink";
import Newsletter from "./Newsletter";
import { IS_STATIC } from "@/lib/base";

export default function Footer({ site, departments }: { site: SiteSettings; departments: Department[] }) {
  const { contact } = site;
  const socials = site.socials.filter((s) => s.url);
  return (
    <footer className="env-ink ruled relative overflow-hidden pt-16 md:pt-20">
      <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-paper" />
      <div className="wrap relative grid grid-cols-12 gap-y-10 gap-x-6">
        <div className="col-span-12 lg:col-span-5">
          <p className="eyebrow mb-6">Jaslinda Agency</p>
          <p className="display fs-l leading-[0.98]">
            Creative thinking.<br />Digital execution.<br />
            <span className="accent-word">Endless possibilities.</span>
          </p>
          {(!IS_STATIC || site.forms?.newsletterEndpoint) && (
            <div className="mt-10 max-w-md">
              <Newsletter endpoint={site.forms?.newsletterEndpoint ?? ""} />
            </div>
          )}
        </div>
        <nav className="col-span-6 md:col-span-4 lg:col-span-2" aria-label="Footer">
          <p className="mono mb-5 text-paper/50">Navigate</p>
          <ul className="space-y-2.5">{NAV.map((n) => <li key={n.href}><SiteLink className="ulink text-paper/85 transition-colors hover:text-paper-2" href={n.href}>{n.label}</SiteLink></li>)}</ul>
        </nav>
        <div className="col-span-6 md:col-span-4 lg:col-span-3">
          <p className="mono mb-5 text-paper/50">Departments</p>
          <ul className="space-y-2.5">
            {departments.map((d) => (
              <li key={d.slug}>
                <Link className="group inline-flex items-center gap-2.5 text-paper/85 transition-colors hover:text-paper-2" href={`/services/${d.slug}`}>
                  <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-paper/40 transition-all duration-300 group-hover:scale-125 group-hover:bg-paper" />
                  <span className="ulink">{d.shortName}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-12 md:col-span-4 lg:col-span-2">
          <p className="mono mb-5 text-paper/50">Contact</p>
          <ul className="space-y-2.5">
            {contact.email && <li><a className="ulink break-all text-paper/85 transition-colors hover:text-paper-2" href={`mailto:${contact.email}`}>{contact.email}</a></li>}
            {contact.phone && <li><a className="ulink text-paper/85 transition-colors hover:text-paper-2" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>}
            {contact.whatsapp && <li><a className="ulink text-paper/85 transition-colors hover:text-paper-2" href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp: {contact.whatsapp}</a></li>}
            {contact.location && <li className="text-paper/60">{contact.location}</li>}
            <li><Link className="ulink font-semibold text-paper" href="/contact">Project enquiry →</Link></li>
          </ul>
          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1">{socials.map((s) => <li key={s.label}><a className="mono ulink text-paper/65 transition-colors hover:text-paper-2" href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul>
          )}
        </div>
      </div>
      <div className="wrap relative mt-14 flex flex-wrap items-end justify-between gap-4 border-t border-paper/12 py-6 text-sm text-paper/55">
        <span>© {new Date().getFullYear()} Jaslinda Agency. All rights reserved.</span>
        <span className="mono">Concept and sample work is labelled as such throughout this site.</span>
      </div>
      {/* The full wordmark on its baseline: white rule above, Archivo
          wordmark with its full stop, agency label set against it.
          Nothing cropped, nothing masked. */}
      <div aria-hidden className="wrap relative select-none pb-10 pt-2">
        <div className="mb-6 h-[5px] rounded-[2px] bg-paper" />
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <p className="display whitespace-nowrap text-[clamp(3.2rem,10.5vw,9.5rem)] leading-[0.9] text-paper">
            Jaslinda.
          </p>
          <p className="mono pb-3 text-paper/50">
            Agency<br />Creative technology studio
          </p>
        </div>
      </div>
    </footer>
  );
}
