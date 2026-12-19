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

/** The sample deliverable for a service, or undefined if none is defined. */
export function getSample(department: string, service: string): SampleSpec | undefined {
  return BY_DEPT[department]?.[service];
}
