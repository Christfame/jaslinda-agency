import Link from "next/link";
import { NAV } from "@/lib/nav";
import type { Department, SiteSettings } from "@/lib/types";
import Newsletter from "./Newsletter";
import JBlock from "@/components/ui/JBlock";
import { IS_STATIC } from "@/lib/base";

/* Legacy department accents remapped onto the current palette. */
const accentOf = (a: string) =>
  a.toUpperCase() === "#F2471B" ? "#2451E6" : a.toUpperCase() === "#C6F432" ? "#C8E64A" : a;

export default function Footer({ site, departments }: { site: SiteSettings; departments: Department[] }) {
  const { contact } = site;
  const socials = site.socials.filter((s) => s.url);
  return (
    <footer className="blueprint relative overflow-hidden pt-16 md:pt-20">
      <div aria-hidden className="contour pointer-events-none absolute inset-0" />
      <div aria-hidden className="accent-rule absolute inset-x-0 top-0 h-[3px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full bg-blue/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-32 h-64 w-64 rounded-full bg-lime/10 blur-3xl" />
      <div className="wrap relative grid grid-cols-12 gap-y-10 gap-x-6">
        <div className="col-span-12 lg:col-span-5">
          <p className="eyebrow mb-6"><span aria-hidden className="dot" />Jaslinda Agency</p>
          <p className="display-serif fs-l leading-[1.02]">
            Creative thinking.<br />Digital execution.<br />
            <span className="accent-word">Endless possibilities.</span>
          </p>
          {(!IS_STATIC || site.forms?.newsletterEndpoint) && (
            <div className="footer-newsletter mt-10 max-w-md">
              <Newsletter endpoint={site.forms?.newsletterEndpoint ?? ""} />
            </div>
          )}
        </div>
        <nav className="col-span-6 md:col-span-4 lg:col-span-2" aria-label="Footer">
          <p className="mono mb-5 text-mist/55">Navigate</p>
          <ul className="space-y-2.5">{NAV.map((n) => <li key={n.href}><Link className="ulink text-mist/85 transition-colors hover:text-white" href={n.href}>{n.label}</Link></li>)}</ul>
        </nav>
        <div className="col-span-6 md:col-span-4 lg:col-span-3">
          <p className="mono mb-5 text-mist/55">Departments</p>
          <ul className="space-y-2.5">
            {departments.map((d) => {
              const accent = accentOf(d.theme.accent);
              return (
                <li key={d.slug}>
                  <Link className="group inline-flex items-center gap-2.5 text-mist/85 transition-colors hover:text-white" href={`/services/${d.slug}`}>
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-150" style={{ background: accent, boxShadow: `0 0 0 3px ${accent}26` }} />
                    <span className="ulink">{d.shortName}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="col-span-12 md:col-span-4 lg:col-span-2">
          <p className="mono mb-5 text-mist/55">Contact</p>
          <ul className="space-y-2.5">
            {contact.email && <li><a className="ulink text-mist/85 transition-colors hover:text-white" href={`mailto:${contact.email}`}>{contact.email}</a></li>}
            {contact.phone && <li><a className="ulink text-mist/85 transition-colors hover:text-white" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>}
            {contact.whatsapp && <li><a className="ulink text-mist/85 transition-colors hover:text-white" href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}>WhatsApp</a></li>}
            {contact.location && <li className="text-mist/60">{contact.location}</li>}
            <li><Link className="ulink font-medium text-lime" href="/contact">Project enquiry →</Link></li>
          </ul>
          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1">{socials.map((s) => <li key={s.label}><a className="mono ulink text-mist/70 transition-colors hover:text-white" href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul>
          )}
        </div>
      </div>
      <div className="wrap relative mt-14 flex flex-wrap items-end justify-between gap-4 border-t border-mist/12 py-6 text-sm text-mist/60">
        <span>© {new Date().getFullYear()} Jaslinda Agency. All rights reserved.</span>
        <span className="mono">Concept and sample work is labelled as such throughout this site.</span>
      </div>
      {/* Designed crop: the wordmark sits on a baseline rule and fades out
          at the foot of the page; the J stands fully on the baseline. */}
      <div aria-hidden className="pointer-events-none relative mt-4 h-[clamp(6rem,14vw,12rem)] select-none overflow-hidden">
        <div className="accent-rule absolute inset-x-0 bottom-0 h-[3px] opacity-70" />
        <p className="display-serif absolute inset-x-0 bottom-[-0.14em] whitespace-nowrap text-center text-[clamp(4.5rem,16.5vw,15rem)] leading-[0.82] tracking-[-0.01em] text-mist/10 [mask-image:linear-gradient(to_bottom,black_72%,transparent_98%)]">
          Jaslinda<span className="text-blue/50">.</span>
        </p>
        <JBlock className="absolute bottom-[6%] left-[4%] h-[82%] w-auto opacity-95" />
      </div>
    </footer>
  );
}
