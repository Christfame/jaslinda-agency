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


/**
 * A sample deliverable, clearly labelled as a mock-up with a fictional
 * brand. Framed as an explicit white card with solid black/white/neutral
 * label chips, so it reads correctly on a black sample band (and anywhere
 * else). The frame and labels are monochrome; only the sample interior
 * inside the frame may carry its own colours.
 */
export default function Sample({ spec, accent: _accent }: { spec: SampleSpec; accent: string; onAccent?: string }) {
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
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="mono inline-flex items-center gap-2 bg-black px-3 py-1.5 text-[0.62rem] text-white ring-1 ring-black">
          <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-white" />
          Sample · {spec.label}
        </span>
        <span className="mono bg-white px-3 py-1.5 text-[0.62rem] text-black ring-1 ring-black/20">Fictional brand: {spec.brand}</span>
        <span className="mono bg-neutral-200 px-3 py-1.5 text-[0.62rem] font-bold text-black ring-1 ring-black/20">Not client work</span>
      </div>
      <div className="overflow-hidden border border-black/15 bg-white p-3 text-black shadow-[0_30px_60px_-40px_rgba(0,0,0,.45)] sm:p-6 md:p-8">
        {real ?? <Scaler width={1000}><Render s={spec} /></Scaler>}
      </div>
      <figcaption className="mt-4 max-w-3xl text-base leading-relaxed opacity-80">{spec.caption}</figcaption>
    </figure>
  );
}
