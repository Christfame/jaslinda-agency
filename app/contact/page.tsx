import type { Metadata } from "next";
import { Suspense } from "react";
import EnquiryForm from "@/components/ui/EnquiryForm";
import { getDepartments, getSite } from "@/lib/content";
import { IS_STATIC } from "@/lib/base";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact — Start a Project",
  description: "Start a project with Jaslinda Agency: websites, AI automation, video, branding, marketing, e-commerce, publishing, virtual assistance or SEO. Tell us what you need — one service or several departments.",
  path: "/contact",
});

export default function ContactPage() {
  const site = getSite();
  const { contact } = site;
  const departments = getDepartments();
  const socials = site.socials.filter((s) => s.url);
  const endpoint = site.forms?.enquiryEndpoint ?? "";
  // Same test the form uses: on static hosting with no form service
  // configured, online sending is honestly not connected.
  const connected = Boolean(endpoint) || !IS_STATIC;
  const hasDirectDetails = Boolean(contact.email || contact.phone || contact.whatsapp || contact.location || socials.length);

  const steps = connected
    ? [
        ["1", "Tell us about the project", "A few fields: who you are, what you need, and what success looks like."],
        ["2", "Send the enquiry", "It goes straight to the team from this page."],
        ["3", "We reply personally", contact.responseNote],
      ]
    : [
        ["1", "Tell us about the project", "A few fields: who you are, what you need, and what success looks like. Nothing leaves your browser yet."],
        ["2", "Prepare your summary", "The form turns your answers into one clean enquiry summary — no account, no dead end."],
        ["3", "Send it yourself", "Copy or download the summary, or open it in your email app, and send it from there. " + contact.responseNote],
      ];

  return (
    <section className="env-paper min-h-screen pb-[14vh] pt-[calc(var(--header-h)+8vh)]">
      <JsonLd data={webPageSchema({ path: "/contact", name: "Contact Jaslinda Agency", description: "Start a project with Jaslinda Agency.", type: "ContactPage" })} />
      <div className="wrap grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Breadcrumbs crumbs={[{ name: "Contact", path: "/contact" }]} className="mb-8 text-navy/70" />
            <p className="eyebrow mb-6">
              <span aria-hidden className="dot" />
              <span><span className="num">Start</span> a project</span>
            </p>
            {/* Plain authored heading: readable at first paint, no reveal
                animation standing between the visitor and the offer. */}
            <h1 className="display-serif text-[clamp(2.6rem,5.6vw,5.2rem)] leading-[1.0] text-navy">
              Let&apos;s make <span className="accent-word">something remarkable.</span>
            </h1>
            <p className="lede mt-7 text-navy/75">
              Tell us what you&apos;re working on. One service or several departments — we&apos;ll assemble the right team. {contact.responseNote}
            </p>

            {!connected && (
              <div className="mt-8 rounded-2xl border border-blue/30 bg-blue/5 p-5 text-sm leading-relaxed text-navy" role="note">
                <strong className="font-semibold">Online sending is not connected yet.</strong>{" "}
                This page cannot send or store your enquiry, so it prepares a summary for you to copy, download, or open in your email app instead. Three short steps, below.
              </div>
            )}

            <ol className="mt-10 space-y-3" aria-label="How enquiring works">
              {steps.map(([n, title, body]) => (
                <li key={n} className="card flex gap-4 p-5">
                  <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy font-semibold text-mist">
                    {n}
                  </span>
                  <span>
                    <strong className="block text-navy">{title}</strong>
                    <span className="mt-1 block text-sm leading-relaxed text-navy/65">{body}</span>
                  </span>
                </li>
              ))}
            </ol>

            {hasDirectDetails ? (
              <dl className="mt-10 space-y-6 text-sm">
                {contact.email && <div><dt className="mono mb-1 text-navy/50">Email</dt><dd><a href={`mailto:${contact.email}`} className="ulink text-xl text-navy">{contact.email}</a></dd></div>}
                {contact.phone && <div><dt className="mono mb-1 text-navy/50">Phone</dt><dd><a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="ulink text-xl text-navy">{contact.phone}</a></dd></div>}
                {contact.whatsapp && <div><dt className="mono mb-1 text-navy/50">WhatsApp</dt><dd><a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(contact.whatsappMessage)}`} target="_blank" rel="noreferrer" className="ulink text-xl text-navy">Message us ↗</a></dd></div>}
                {contact.location && <div><dt className="mono mb-1 text-navy/50">Location</dt><dd className="text-xl text-navy">{contact.location}</dd></div>}
                {contact.hours && <div><dt className="mono mb-1 text-navy/50">Hours</dt><dd className="text-navy/75">{contact.hours}</dd></div>}
                {socials.length > 0 && <div><dt className="mono mb-2 text-navy/50">Elsewhere</dt><dd className="flex flex-wrap gap-4">{socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="ulink text-navy">{s.label}</a>)}</dd></div>}
              </dl>
            ) : (
              <p className="mt-10 text-sm leading-relaxed text-navy/60">
                No direct email, phone or location is listed here yet — we would rather say that plainly than publish details that do not reach us. The enquiry summary is the way in for now.
              </p>
            )}
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <Suspense fallback={<div className="card h-96" aria-hidden />}>
            <EnquiryForm
              departments={departments.map((d) => ({ slug: d.slug, number: d.number, shortName: d.shortName, accent: d.theme.accent, services: d.services.map((s) => s.name) }))}
              endpoint={endpoint}
              budgets={site.budgets}
              timelines={site.timelines}
              fallbackEmail={contact.email}
              responseNote={contact.responseNote}
            />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
