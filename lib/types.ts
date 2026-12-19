export type Theme = { bg: string; fg: string; accent: string };

export type Service = {
  slug: string;
  name: string;
  summary: string;
  featured?: boolean;
  demo?: DemoKind;
  whatItIs?: string;
  problems?: string[];
  creates?: string[];
};

export type Department = {
  slug: string;
  number: string;
  order: number;
  name: string;
  shortName: string;
  tagline: string;
  intro: string;
  theme: Theme;
  motif: Motif;
  tools: string[];
  problems: { title: string; body: string }[];
  deliverables: string[];
  services: Service[];
};

export type Motif = "grid" | "network" | "film" | "glyph" | "orbit" | "tiles" | "pages" | "contours" | "calendar" | "radar";
export type DemoKind = "responsive" | "chat" | "workflow" | "ugc" | "channel" | "email" | "book" | "listing";

export type ArtKind =
  | "store" | "browser" | "listing" | "phone" | "channel" | "email" | "book" | "workflow"
  | "brand" | "social" | "board" | "film" | "manuscript" | "deck";

export type ProjectArt = {
  kind: ArtKind;
  bg: string;
  fg: string;
  accent: string;
  muted: string;
  headline: string;
  sub: string;
};

export type ProjectType = "client" | "concept" | "demonstration" | "sample";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  type: ProjectType;
  featured: boolean;
  order: number;
  departments: string[];
  services: string[];
  categories: string[];
  summary: string;
  objective: string;
  decisions: string[];
  deliverables: string[];
  tools: string[];
  results: string[];
  url: string;
  images: string[];
  video: string;
  /** True when the video is portrait (9:16): shown contained over a blurred backdrop. */
  videoVertical?: boolean;
  art: ProjectArt;
};

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  department: string;
  photo: string;
  bio: string;
  specializations: string[];
  skills: string[];
  highlights: string[];
  links: { label: string; url: string }[];
  order: number;
  published: boolean;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  featured: boolean;
  cover: { bg: string; fg: string; accent: string; motif: Motif };
  html: string;
  readingMinutes: number;
};

export type SiteSettings = {
  name: string;
  motto: string;
  description: string;
  siteUrl: string;
  hero: {
    eyebrow: string;
    headline: string;
    statement: string;
    video: { src: string; srcMobile: string; poster: string; hasAudio: boolean; note?: string };
  };
  intro: { kicker: string; statement: string; body: string };
  approach: { title: string; body: string }[];
  cta: { headline: string; button: string };
  forms?: { enquiryEndpoint: string; newsletterEndpoint: string; note?: string };
  contact: {
    email: string; phone: string; whatsapp: string; whatsappMessage: string;
    location: string; hours: string; responseNote: string;
  };
  socials: { label: string; url: string }[];
  budgets: string[];
  timelines: string[];
};
