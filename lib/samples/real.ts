import { PAL } from "./palettes";
import type { SampleSpec } from "./types";

/**
 * Finished sample assets made in-house (see scripts/samples): full concept websites,
 * motion films and book covers. Every brand, person and price in them is fictional.
 */

export const SITES: Record<string, { brand: string; url: string; about: string }> = {
  "tidewater-kayak": { brand: "Tidewater Kayak", url: "tidewaterkayak.com", about: "a sea-kayak tour company with live tour booking" },
  "halden-dental": { brand: "Halden Dental", url: "haldendental.com", about: "a family dental practice with online appointments" },
  "ember-oak": { brand: "Ember & Oak", url: "emberandoak.com", about: "a wood-fired restaurant with menu and table reservations" },
  ledgerly: { brand: "Ledgerly", url: "ledgerly.app", about: "a bookkeeping SaaS product with features, automation and pricing" },
  "north-studio": { brand: "North Studio", url: "northstudio.com", about: "an architecture practice portfolio" },
  "harbor-estates": { brand: "Harbor Estates", url: "harborestates.com", about: "an estate agency with property search and valuations" },
  "brightpath-academy": { brand: "Brightpath Academy", url: "brightpath.academy", about: "an online course platform with membership plans" },
  greenroots: { brand: "Greenroots", url: "greenroots.org", about: "a tree-planting charity with monthly giving" },
  "casa-lumen": { brand: "Casa Lumen", url: "casalumen.com", about: "a boutique coastal hotel with room booking" },
  "meridian-freight": { brand: "Meridian Freight", url: "meridianfreight.com", about: "a logistics company's corporate site with shipment tracking" },
  "mare-skin": { brand: "Maré Skin", url: "mareskin.com", about: "a skincare online store with product grid and skin quiz" },
  trailhead: { brand: "Trailhead", url: "trailhead.guide", about: "a hiking-trail directory with filters and a map" },
  "elena-marsh": { brand: "Elena Marsh (author)", url: "elenamarsh.com", about: "a novelist's author website with books and newsletter" },
};

export const FILMS: Record<string, { brand: string; vertical?: boolean; about: string }> = {
  "mare-glow-serum-ad": { brand: "Maré Skin", about: "a 14-second product ad for a serum launch, cut from real footage with music" },
  "lumen-drop-ugc": { brand: "Lumen Drop", vertical: true, about: "a 17-second UGC-style vertical ad: real creator-style footage, captions and a voice-over" },
  "ember-oak-promo": { brand: "Ember & Oak", about: "a 16-second restaurant promo cut from real kitchen and dining footage" },
  "casa-lumen-travel-promo": { brand: "Casa Lumen", about: "a 15-second cinematic travel promo cut from real footage with music" },
  "ledgerly-explainer": { brand: "Ledgerly", about: "a 14-second animated explainer with captions" },
  "fieldnote-coffee-reel": { brand: "Fieldnote Coffee", vertical: true, about: "a 12-second vertical café reel with captions, cut from real footage" },
  "northline-logo-animation": { brand: "Northline", about: "a 6-second logo animation" },
  "harbor-estates-property-film": { brand: "Harbor Estates", about: "a 15-second property film cut from real footage, ending on the listing card" },
  "deep-orbit-youtube": { brand: "Deep Orbit", about: "a 12-second excerpt of a faceless YouTube episode with chapter card and subtitles" },
  "cold-harbour-book-trailer": { brand: "Cold Harbour (novel)", about: "a 12-second book trailer ending on the cover" },
  "tidewater-ugc-ad": { brand: "Tidewater Kayak", vertical: true, about: "a 13-second UGC-style vertical ad with captions and a voice-over" },
  "small-biz-hour-podcast-clip": { brand: "The Small Biz Hour", vertical: true, about: "a 10-second podcast clip with waveform and word-by-word captions" },
};

export const COVERS: { id: string; title: string; author: string; genre: string }[] = [
  { id: "the-salt-road", title: "The Salt Road", author: "Elena Marsh", genre: "Literary fiction" },
  { id: "cold-harbour", title: "Cold Harbour", author: "J. R. Calloway", genre: "Thriller" },
  { id: "the-starkeepers-daughter", title: "The Starkeeper's Daughter", author: "M. A. Thorne", genre: "Fantasy" },
  { id: "wildflower-summer", title: "Wildflower Summer", author: "Rosie Bell", genre: "Romance" },
  { id: "the-quiet-ledger", title: "The Quiet Ledger", author: "Daniel Okafor-Reyes", genre: "Business non-fiction" },
  { id: "small-steps-big-year", title: "Small Steps, Big Year", author: "Priya Nair", genre: "Self-help" },
  { id: "slow-kitchen", title: "Slow Kitchen", author: "Amara Osei", genre: "Cookbook" },
  { id: "pip-and-the-paper-boat", title: "Pip and the Paper Boat", author: "Sam Lowry", genre: "Children's picture book" },
];

/** A full concept website: desktop page you can scroll, plus the mobile view. */
export const site = (id: keyof typeof SITES & string, label: string, caption?: string): SampleSpec => {
  const s = SITES[id];
  return { kind: "website", id, label, brand: s.brand, url: s.url, p: PAL.clay, caption: caption ?? `A finished, working sample website for ${s.about}. Click around: it scrolls, plays video and the forms respond.` } as SampleSpec;
};

/** A rendered sample film. */
export const film = (id: keyof typeof FILMS & string, label: string, caption?: string): SampleSpec => {
  const f = FILMS[id];
  return { kind: "film", id, label, brand: f.brand, vertical: !!f.vertical, p: PAL.clay, caption: caption ?? `Sample film: ${f.about}.` } as SampleSpec;
};

/** The book cover set, with one cover featured. */
export const covers = (featured: string, label: string, caption: string): SampleSpec => {
  const c = COVERS.find((x) => x.id === featured) ?? COVERS[0];
  return { kind: "covers", featured: c.id, label, brand: `${c.title} by ${c.author}`, p: PAL.clay, caption } as SampleSpec;
};

/** Honest note for AI services whose sample is edited stock footage plus an AI voice, not AI-generated footage. */
export const AI_NOTE = " The footage is licensed stock (Mixkit) and the voice is an AI voice (Kokoro). Brands shown are fictional. Fully AI-generated footage for a real project needs a paid generation tool (such as Runway, Veo or Kling), set up per project.";
