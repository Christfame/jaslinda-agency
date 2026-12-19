/* eslint-disable @next/next/no-img-element */
import { asset } from "@/lib/base";
import { COVERS } from "@/lib/samples/real";

/** A full concept website: scrollable desktop page in a browser window, plus the phone view. */
export function WebsiteSample({ id, url, brand }: { id: string; url: string; brand: string }) {
  return (
    <div className="grid items-start gap-6 md:grid-cols-[1fr_220px]">
      <div className="overflow-hidden rounded-xl border border-black/10 bg-white text-black shadow-2xl">
        <div className="flex items-center gap-2 border-b border-black/10 bg-[#ece7df] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="mono ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-[0.7rem] text-black/60">{url}</span>
        </div>
        <div className="max-h-[70vh] overflow-y-auto" data-lenis-prevent>
          <img src={asset(`/samples/sites/${id}-full.jpg`)} alt={`${brand} website design, full page`} loading="lazy" className="block h-auto w-full" />
        </div>
      </div>
      <div className="mx-auto w-[200px] rounded-[34px] bg-[#111] p-2 shadow-2xl md:mx-0 md:w-full">
        <div className="overflow-hidden rounded-[27px] bg-white">
          <img src={asset(`/samples/sites/${id}-mobile.jpg`)} alt={`${brand} website on a phone`} loading="lazy" className="block h-auto w-full" />
        </div>
        
      </div>
    </div>
  );
}

/** A rendered sample film, played muted on loop with controls. */
export function FilmSample({ id, vertical, brand }: { id: string; vertical?: boolean; brand: string }) {
  return (
    <div className={vertical ? "mx-auto max-w-[360px]" : ""}>
      <video
        className="block w-full rounded-xl bg-black shadow-2xl"
        style={{ aspectRatio: vertical ? "9 / 16" : "16 / 9" }}
        src={asset(`/samples/films/${id}.mp4`)}
        poster={asset(`/samples/films/${id}.jpg`)}
        autoPlay muted loop playsInline controls preload="metadata"
        aria-label={`Sample film for ${brand}`}
      />
    </div>
  );
}

/** The book cover set with one cover featured large. */
export function CoversSample({ featured }: { featured: string }) {
  const main = COVERS.find((c) => c.id === featured) ?? COVERS[0];
  const rest = COVERS.filter((c) => c.id !== main.id);
  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="flex justify-center [perspective:1600px]">
        <img src={asset(`/samples/covers/${main.id}.jpg`)} alt={`Cover design: ${main.title} by ${main.author}`} className="w-[70%] max-w-[340px] rounded-[2px_6px_6px_2px] shadow-[30px_40px_60px_-20px_rgba(0,0,0,.6)] [transform:rotateY(-14deg)]" />
      </div>
      <div>
        <p className="mono mb-1 text-xs opacity-70">{main.genre}</p>
        <p className="text-2xl">{main.title} <span className="opacity-60">— {main.author}</span></p>
        <div className="mt-6 grid grid-cols-4 gap-3 sm:gap-4">
          {rest.map((c) => (
            <figure key={c.id} className="m-0">
              <img src={asset(`/samples/covers/${c.id}.jpg`)} alt={`Cover design: ${c.title}`} loading="lazy" className="block w-full shadow-lg" />
              <figcaption className="mono mt-2 text-[0.58rem] leading-tight opacity-70">{c.genre}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
