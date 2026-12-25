import type { Metadata } from "next";
import { BASE_PATH } from "./base";

/**
 * Canonical site origin.
 *
 * The site is currently deployed at the GitHub Pages URL below. When the
 * custom domain is connected, set NEXT_PUBLIC_SITE_URL=https://jaslinda.agency
 * (and NEXT_PUBLIC_BASE_PATH="") in the deploy workflow — every canonical,
 * Open Graph URL, sitemap entry, robots directive and JSON-LD @id follows.
 * content/site.json `siteUrl` records the intended future domain only and is
 * deliberately NOT used for canonicals until that switch happens.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://christfame.github.io/jaslinda-agency").replace(/\/$/, "");
export const SITE_NAME = "Jaslinda Agency";
export const DEFAULT_OG_IMAGE = "/uploads/video/welcome.jpg";
export const LOGO_PATH = "/favicon.svg";

/** Citable, verified facts — keep consistent everywhere (AEO/GEO). */
export const FACTS = {
  departments: 10,
  services: 245,
  clientProjects: 7,
  labelledSamples: 15,
} as const;

export const DEPARTMENT_NAMES = [
  "Web Design & Technology",
  "AI, Automation & Innovation",
  "Video Production & Digital Media",
  "Creative Design & Branding",
  "Digital Marketing & Growth",
  "E-commerce & Online Business",
  "Publishing, Writing & Author Services",
  "Travel, Airbnb & Hospitality",
  "Virtual Assistance & Business Support",
  "SEO, Research & Digital Strategy",
] as const;

/** Absolute canonical URL for a route path, always trailing-slash. */
export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${clean.replace(/\/$/, "")}/`;
}

/** Absolute URL for a public asset (no trailing slash added). */
export function absoluteAsset(src: string): string {
  if (/^https?:\/\//.test(src)) return src;
  const clean = src.startsWith("/") ? src : `/${src}`;
  // SITE_URL already contains the base path on GitHub Pages; asset() paths in
  // content are root-relative without it, so join directly. Strip a duplicated
  // base path if a caller passes an already-prefixed path.
  const withoutBase = BASE_PATH && clean.startsWith(`${BASE_PATH}/`) ? clean.slice(BASE_PATH.length) : clean;
  return `${SITE_URL}${withoutBase}`;
}

export function trimDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  authors?: string[];
  noIndex?: boolean;
};

/** Unique title/description/canonical/OG/Twitter for every indexable page. */
export function pageMetadata({ title, description, path, image, imageAlt, type = "website", publishedTime, authors, noIndex }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const desc = trimDescription(description);
  const img = absoluteAsset(image || DEFAULT_OG_IMAGE);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} — ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description: desc,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: "en_GB",
      url,
      title: fullTitle,
      description: desc,
      images: [{ url: img, alt: imageAlt || `${SITE_NAME} — creative technology studio` }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(authors?.length ? { authors } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc, images: [img] },
  };
}

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function organizationSchema(site: { description: string; motto: string; socials: { url: string }[]; contact: { email: string; phone: string } }) {
  const sameAs = site.socials.map((s) => s.url).filter(Boolean);
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: absoluteAsset(LOGO_PATH) },
    image: absoluteAsset(DEFAULT_OG_IMAGE),
    description: site.description,
    slogan: site.motto,
    knowsAbout: [...DEPARTMENT_NAMES, "AI agents", "workflow automation", "book editing", "social media marketing"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${SITE_NAME} services`,
      itemListElement: DEPARTMENT_NAMES.map((name) => ({ "@type": "OfferCatalog", name })),
    },
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(site.contact.email || site.contact.phone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            ...(site.contact.email ? { email: site.contact.email } : {}),
            ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
            url: absoluteUrl("/contact"),
          },
        }
      : {}),
  };
}

export function websiteSchema(description: string) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

export function webPageSchema({ path, name, description, type = "WebPage" }: { path: string; name: string; description: string; type?: string }) {
  return {
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description: trimDescription(description, 300),
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function itemListSchema(name: string, items: { name: string; path: string; description?: string }[]) {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path),
      ...(item.description ? { description: trimDescription(item.description, 200) } : {}),
    })),
  };
}
