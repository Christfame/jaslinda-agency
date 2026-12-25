import { AI } from "./ai";
import { DESIGN } from "./design";
import { ECOM } from "./ecommerce";
import { MARKETING } from "./marketing";
import { PUBLISHING } from "./publishing";
import { SEO } from "./seo";
import { TRAVEL } from "./travel";
import { VA } from "./va";
import { VIDEO } from "./video";
import { WEB } from "./web";
import type { SampleSpec } from "./types";
import { AI_NOTE, covers, film, site } from "./real";
import { FLAGSHIP } from "./flagship";

export type { SampleSpec } from "./types";

const BY_DEPT: Record<string, Record<string, SampleSpec>> = {
  "web-design-technology": WEB,
  "ai-automation": AI,
  "video-production": VIDEO,
  "creative-design-branding": DESIGN,
  "digital-marketing": MARKETING,
  ecommerce: ECOM,
  "publishing-writing": PUBLISHING,
  "travel-hospitality": TRAVEL,
  "virtual-assistance": VA,
  "seo-strategy": SEO,
};

const W = "Website design";
const COVER_CAP = "Eight original cover designs across genres — literary, thriller, fantasy, romance, business, self-help, cookbook and children's. Titles and authors are invented.";

/** Services that show a finished concept website, film or cover set instead of a schematic mock-up. */
const REAL: Record<string, Record<string, SampleSpec>> = {
  "web-design-technology": {
    "website-design-and-development": site("tidewater-kayak", W),
    "business-website-development": site("halden-dental", "Business website"),
    "portfolio-website-development": site("north-studio", "Portfolio website"),
    "corporate-website-development": site("meridian-freight", "Corporate website"),
    "landing-page-design": site("brightpath-academy", "Landing page"),
    "website-redesign": site("casa-lumen", "Redesigned website"),
    "wordpress-development": site("greenroots", "WordPress website"),
    "shopify-development": site("mare-skin", "Shopify store"),
    "wix-development": site("halden-dental", "Wix website"),
    "squarespace-development": site("ember-oak", "Squarespace website"),
    "webflow-development": site("north-studio", "Webflow website"),
    "framer-development": site("ledgerly", "Framer website"),
    "lovable-development": site("trailhead", "Lovable web app"),
    "e-commerce-website-development": site("mare-skin", "Online store"),
    "saas-website-development": site("ledgerly", "SaaS website"),
    "web-application-development": site("trailhead", "Web application"),
    "membership-websites": site("brightpath-academy", "Membership website"),
    "booking-websites": site("tidewater-kayak", "Booking website"),
    "directory-websites": site("trailhead", "Directory website"),
    "real-estate-websites": site("harbor-estates", "Real estate website"),
    "restaurant-websites": site("ember-oak", "Restaurant website"),
    "educational-websites": site("brightpath-academy", "Education website"),
    "nonprofit-websites": site("greenroots", "Nonprofit website"),
    "mobile-first-website-design": site("tidewater-kayak", "Mobile-first website", "A booking website designed phone-first: the mobile view leads, and the desktop page expands from it."),
  },
  ecommerce: {
    "shopify-store-development": site("mare-skin", "Shopify store"),
    "shopify-store-redesign": site("mare-skin", "Store redesign"),
    "shopify-theme-customization": site("mare-skin", "Custom Shopify theme"),
    "woocommerce-development": site("mare-skin", "WooCommerce store"),
    "print-on-demand-store-setup": site("mare-skin", "Online store"),
    "dropshipping-store-development": site("mare-skin", "Online store"),
  },
  "travel-hospitality": {
    "vacation-rental-website-development": site("casa-lumen", "Vacation rental website"),
    "booking-system-integration": site("tidewater-kayak", "Booking integration", "A tour website with a live booking bar: date, time and guests feed straight into the booking system."),
    "travel-agency-website-development": site("casa-lumen", "Travel website"),
    "tour-operator-website-development": site("tidewater-kayak", "Tour operator website"),
    "hotel-website-development": site("casa-lumen", "Hotel website"),
    "travel-promotional-videos": film("casa-lumen-travel-promo", "Travel promo film"),
  },
  "publishing-writing": {
    "author-website-development": site("elena-marsh", "Author website"),
    "book-cover-design": covers("the-starkeepers-daughter", "Book covers", COVER_CAP),
    "book-writing": covers("the-salt-road", "Finished book", "The cover for a fictional novel, shown with the rest of our sample cover set. " + COVER_CAP),
    "e-book-writing": covers("small-steps-big-year", "E-book", "The cover for a fictional self-help e-book, shown with the rest of our sample cover set."),
    "book-descriptions": covers("cold-harbour", "Book presentation", "A thriller cover and the cover set it belongs to — descriptions are written to match the cover's promise."),
    "book-trailers": film("cold-harbour-book-trailer", "Book trailer"),
  },
  "creative-design-branding": {
    "book-cover-design": covers("cold-harbour", "Book covers", COVER_CAP),
  },
  "video-production": {
    "ai-video-creation": film("mare-glow-serum-ad", "Product film", "Sample film: a 14-second product ad for a fictional serum." + AI_NOTE),
    "ai-ugc-advertisements": film("lumen-drop-ugc", "UGC ad", "Sample film: a 17-second UGC-style ad for a fictional serum, with captions and voice-over." + AI_NOTE),
    "youtube-video-editing": film("deep-orbit-youtube", "YouTube edit"),
    "youtube-shorts": film("fieldnote-coffee-reel", "Short-form video"),
    "tiktok-videos": film("fieldnote-coffee-reel", "TikTok video"),
    "instagram-reels": film("tidewater-ugc-ad", "Instagram Reel"),
    "promotional-videos": film("ember-oak-promo", "Promo film"),
    "product-advertisements": film("mare-glow-serum-ad", "Product ad"),
    "explainer-videos": film("ledgerly-explainer", "Explainer video"),
    "motion-graphics": film("ledgerly-explainer", "Motion graphics"),
    "2d-animation": film("deep-orbit-youtube", "2D animation"),
    "3d-animation": film("mare-glow-serum-ad", "Product animation"),
    "logo-animation": film("northline-logo-animation", "Logo animation"),
    "podcast-editing": film("small-biz-hour-podcast-clip", "Podcast clip"),
    "podcast-clipping": film("small-biz-hour-podcast-clip", "Podcast clip"),
    "faceless-youtube-videos": film("deep-orbit-youtube", "Faceless YouTube video"),
    "video-captions-and-subtitles": film("small-biz-hour-podcast-clip", "Captioned clip", "Sample film: word-by-word animated captions on a 10-second podcast clip."),
    "cinematic-video-editing": film("casa-lumen-travel-promo", "Cinematic edit"),
    "real-estate-promotional-videos": film("harbor-estates-property-film", "Property film"),
    "travel-promotional-videos": film("casa-lumen-travel-promo", "Travel promo"),
    "product-demonstration-videos": film("ledgerly-explainer", "Product demo"),
    "ai-image-to-video-production": film("harbor-estates-property-film", "Property film", "Sample film: a property film edited from footage and stills." + AI_NOTE),
    "video-storytelling": film("cold-harbour-book-trailer", "Story-led film"),
  },
  "ai-automation": {
    "ai-ugc-creation": film("lumen-drop-ugc", "UGC ad", "Sample film: a vertical UGC-style ad with captions and voice-over." + AI_NOTE),
    "ai-video-generation": film("mare-glow-serum-ad", "Product film", "Sample film: a 14-second product ad." + AI_NOTE),
    "ai-video-advertisements": film("lumen-drop-ugc", "Video ad", "Sample film: a vertical UGC-style video ad." + AI_NOTE),
    "ai-animation": film("deep-orbit-youtube", "Animation", "Sample film: an animated space sequence with chapter card and subtitles, made in-house with motion design. AI-generated animation for a real project needs a paid generation tool, set up per project."),
  },
};

/** The sample deliverable for a service, or undefined if none is defined. */
export function getSample(department: string, service: string): SampleSpec | undefined {
  return FLAGSHIP[department]?.[service] ?? REAL[department]?.[service] ?? BY_DEPT[department]?.[service];
}

/** Whether every override points at a service that exists (used by checks). */
export const REAL_KEYS = Object.entries(REAL).flatMap(([d, m]) => Object.keys(m).map((s) => `${d}/${s}`));

/** Stage 1 flagship sample keys, used by the sample audit. */
export const FLAGSHIP_KEYS = Object.entries(FLAGSHIP).flatMap(([d, m]) => Object.keys(m).map((s) => `${d}/${s}`));
