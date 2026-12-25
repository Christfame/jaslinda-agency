/* eslint-disable @typescript-eslint/no-explicit-any */
import type { SampleSpec } from "@/lib/samples";
import Scaler from "./Scaler";
import * as M from "./mocks";
import { CoversSample, FilmSample, WebsiteSample } from "./RealSamples";
import { AutomationRun, ChatDemo } from "./Interactive";
import FlagshipSample from "./FlagshipSample";

const R: Record<string, (p: { s: any }) => React.ReactNode> = {
  site: M.Site, store: M.Store, social: M.Social, thumbs: M.Thumbs, ads: M.Ads, video: M.Video, email: M.Email,
  flow: M.Flow, chat: M.Chat, doc: M.Doc, edit: M.Edit, book: M.Book, brand: M.Brand, print: M.Print, deck: M.Deck,
  audit: M.Audit, sheet: M.Sheet, dashboard: M.Dashboard, listing: M.Listing, calendar: M.Calendar, board: M.Board,
  audio: M.Audio, itinerary: M.Itinerary, images: M.Images, funnel: M.Funnel,
};

/** A sample deliverable, clearly labelled as a mock-up with a fictional brand. */
export default function Sample({ spec, accent, onAccent = "#fff" }: { spec: SampleSpec; accent: string; onAccent?: string }) {
  const Render = R[spec.kind];
  const real = spec.kind === "website" ? <WebsiteSample id={spec.id as string} url={spec.url as string} brand={spec.brand} />
    : spec.kind === "film" ? <FilmSample id={spec.id as string} vertical={spec.vertical as boolean} brand={spec.brand} />
    : spec.kind === "covers" ? <CoversSample featured={spec.featured as string} />
    : spec.kind === "flow" ? <AutomationRun s={spec as any} />
    : spec.kind === "chat" ? <ChatDemo s={spec as any} />
    : spec.kind === "flagship" ? <FlagshipSample spec={spec} /> : null;
  if (!Render && !real) return null;
  return (
    <figure className="m-0">
      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="mono rounded-full px-3 py-1" style={{ background: accent, color: onAccent }}>Sample · {spec.label}</span>
        <span className="mono rounded-full border border-current/25 px-3 py-1 opacity-75">Fictional brand: {spec.brand}</span>
        <span className="mono rounded-full border border-current/25 px-3 py-1 opacity-75">Not client work</span>
      </div>
      <div className="overflow-hidden rounded-[22px] border border-current/12 bg-current/[0.04] p-3 sm:p-6 md:p-10">
        {real ?? <Scaler width={1000}><Render s={spec} /></Scaler>}
      </div>
      <figcaption className="mt-4 max-w-3xl text-base opacity-80">{spec.caption}</figcaption>
    </figure>
  );
}
