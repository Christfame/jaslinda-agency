import type { Metadata } from "next";
import { Suspense } from "react";
import EnquiryForm from "@/components/ui/EnquiryForm";
import { getDepartments, getSite } from "@/lib/content";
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
  return (
    <section className="env-ink min-h-screen pb-[14vh] pt-[calc(var(--header-h)+12vh)]">
      <JsonLd data={webPageSchema({ path: "/contact", name: "Contact Jaslinda Agency", description: "Start a project with Jaslinda Agency.", type: "ContactPage" })} />
      <div className="wrap grid grid-cols-12 gap-x-6 gap-y-16">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Breadcrumbs crumbs={[{ name: "Contact", path: "/contact" }]} className="mb-8" />
            <p className="mono mb-8 text-vermilion">Start a project</p>
            <h1 className="fs-xl"><span data-split="load" className="display block">Let&apos;s make</span><span data-split="load" data-delay="0.2" className="serif-i block">something remarkable.</span></h1>
            <p data-reveal="fade" className="lede mt-8 text-paper/75">Tell us what you&apos;re working on. One service or several departments — we&apos;ll assemble the right team. {contact.responseNote}</p>
            <dl className="mt-12 space-y-6 text-sm">
              {contact.email && <div><dt className="mono mb-1 text-paper/40">Email</dt><dd><a href={`mailto:${contact.email}`} className="ulink text-xl">{contact.email}</a></dd></div>}
              {contact.phone && <div><dt className="mono mb-1 text-paper/40">Phone</dt><dd><a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="ulink text-xl">{contact.phone}</a></dd></div>}
              {contact.whatsapp && <div><dt className="mono mb-1 text-paper/40">WhatsApp</dt><dd><a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(contact.whatsappMessage)}`} target="_blank" rel="noreferrer" className="ulink text-xl">Message us ↗</a></dd></div>}
              {contact.location && <div><dt className="mono mb-1 text-paper/40">Location</dt><dd className="text-xl">{contact.location}</dd></div>}
              {contact.hours && <div><dt className="mono mb-1 text-paper/40">Hours</dt><dd>{contact.hours}</dd></div>}
              {socials.length > 0 && <div><dt className="mono mb-2 text-paper/40">Elsewhere</dt><dd className="flex flex-wrap gap-4">{socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="ulink">{s.label}</a>)}</dd></div>}
            </dl>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <Suspense fallback={<div className="h-96" />}>
            <EnquiryForm
              departments={departments.map((d) => ({ slug: d.slug, number: d.number, shortName: d.shortName, accent: d.theme.accent, services: d.services.map((s) => s.name) }))}
              endpoint={site.forms?.enquiryEndpoint ?? ""}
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
