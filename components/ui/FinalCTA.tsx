import Link from "next/link";
import Magnetic from "@/components/motion/Magnetic";

export default function FinalCTA({ headline = "Have an idea? Let's make something remarkable.", button = "Start a project", service }: { headline?: string; button?: string; service?: string }) {
  const [q, rest] = headline.includes("?") ? [headline.split("?")[0] + "?", headline.split("?").slice(1).join("?").trim()] : ["", headline];
  return (
    <section className="relative overflow-hidden py-[18vh] text-ink" style={{ ["--accent" as string]: "#0D0C0A", ["--fg" as string]: "#0D0C0A", ["--bg" as string]: "#F2471B", background: "linear-gradient(118deg, #F2471B 0%, #E23B6B 52%, #FF8A3D 100%)" }}>
      <div aria-hidden className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#F4C06A]/35 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#2B3BFF]/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.12]">
        <div className="marquee whitespace-nowrap" style={{ ["--dur" as string]: "60s" }}>
          {Array.from({ length: 2 }, (_, k) => <span key={k} className="display pr-12 text-[32vw] leading-none">remarkable · remarkable ·</span>)}
        </div>
      </div>
      <div className="wrap relative grid grid-cols-12 items-end gap-10">
        <h2 className="col-span-12 lg:col-span-9">
          {q && <span data-split className="serif-i block text-[clamp(2.2rem,5vw,5rem)] leading-none">{q}</span>}
          <span data-split className="display mt-2 block text-[clamp(3rem,9vw,9.5rem)]">{rest}</span>
        </h2>
        <div className="col-span-12 flex lg:col-span-3 lg:justify-end">
          <Magnetic strength={0.5}>
            <Link
              href={service ? `/contact?service=${encodeURIComponent(service)}` : "/contact"}
              data-cursor="Let's go"
              className="group grid h-44 w-44 place-items-center rounded-full bg-ink text-center text-paper transition-transform duration-700 hover:scale-105 md:h-56 md:w-56"
            >
              <span className="flex flex-col items-center gap-2">
                <span className="text-lg font-semibold">{button}</span>
                <span className="transition-transform duration-500 group-hover:-rotate-45">→</span>
              </span>
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
