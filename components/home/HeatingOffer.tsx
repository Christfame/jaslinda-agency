import SiteLink, { HEATING_PATH } from "@/components/ui/SiteLink";

/**
 * Missed-call texts for heating companies. Used on the homepage, the services
 * page and the AI department so a visitor can find /heating from any of them.
 */
export default function HeatingOffer({ className = "bg-sand" }: { className?: string }) {
  return (
    <section id="heating-companies" aria-labelledby="heating-offer-title" className={`relative scroll-mt-24 overflow-hidden section-pad text-ink ${className}`}>
      <div className="wrap relative grid grid-cols-12 items-center gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-7">
          <p className="eyebrow">For heating companies</p>
          <h2 id="heating-offer-title" className="display mt-6 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.0]">
            You missed the call. <span className="accent-word">Not the job.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
            When a heating company can&apos;t pick up, the customer gets a text back in seconds. The AI asks what is
            wrong, and the owner sees who to call first.
          </p>
          <div className="mt-9">
            <SiteLink href={HEATING_PATH} className="btn btn-solid">
              Try it yourself <span className="arrow" aria-hidden>→</span>
            </SiteLink>
          </div>
        </div>

        <figure className="col-span-12 m-0 sm:col-span-9 lg:col-span-5">
          <div className="rounded-[14px] border border-ink/10 bg-paper-2 p-5 shadow-[0_30px_60px_-40px_rgba(10,10,10,.45)] sm:p-6">
            <p className="mono flex items-center gap-2 border-b border-ink/10 pb-4 text-ink/70">
              <span aria-hidden className="h-2 w-2 shrink-0 rounded-[2px] bg-ink" />
              Missed call, 9:42 PM
            </p>
            <div className="mt-5 flex flex-col gap-3 leading-snug">
              <p className="mr-10 w-fit rounded-[14px] rounded-bl-[4px] bg-sand px-4 py-3">Sorry we missed your call. What&apos;s going on with your heating?</p>
              <p className="ml-10 w-fit self-end rounded-[14px] rounded-br-[4px] bg-ink px-4 py-3 text-paper">Furnace quit. We have a baby in the house.</p>
              <p className="mr-10 w-fit rounded-[14px] rounded-bl-[4px] bg-sand px-4 py-3">Got it. What&apos;s the address, so the owner knows where you are?</p>
            </div>
            <p className="mt-5 rounded-[10px] border border-ink/20 px-4 py-3 text-sm leading-relaxed">
              <strong className="font-semibold">Owner&apos;s alert:</strong> no heat, baby in the house. Call this one first.
            </p>
          </div>
          <figcaption className="mt-3 text-sm text-ink/60">Example conversation, not a real customer.</figcaption>
        </figure>
      </div>
    </section>
  );
}
