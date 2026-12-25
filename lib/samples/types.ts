import type { P } from "@/components/samples/mocks";

export type SampleKind =
  | "site" | "store" | "social" | "thumbs" | "ads" | "video" | "email" | "flow" | "chat" | "doc" | "edit"
  | "flagship" | "book" | "brand" | "print" | "deck" | "audit" | "sheet" | "dashboard" | "listing" | "calendar" | "board"
  | "audio" | "itinerary" | "images" | "funnel" | "website" | "film" | "covers";

/** One sample deliverable. `label` names the deliverable; `caption` explains it. */
export type SampleSpec = { kind: SampleKind; label: string; caption: string; brand: string; p: P } & Record<string, unknown>;
