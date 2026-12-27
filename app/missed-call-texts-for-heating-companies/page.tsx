import type { Metadata } from "next";
import HeatingPage from "@/components/landing/HeatingPage";
import JsonLd from "@/components/seo/JsonLd";
import { ORG_ID, absoluteUrl, pageMetadata, webPageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Missed-call texts for heating companies",
  description:
    "When a heating company misses a call, the customer gets a text back in seconds. See five examples and work out what missed calls cost you.",
  path: "/missed-call-texts-for-heating-companies",
  imageAlt: "Missed-call texts for heating companies — Jaslinda Agency",
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/missed-call-texts-for-heating-companies",
            name: "Missed-call texts for heating companies",
            description:
              "When a heating company misses a call, the customer gets a text back in seconds and the owner gets an alert telling them who to call first. Examples shown are made up; the cost calculator total is an estimate.",
          }),
          {
            "@type": "Service",
            "@id": `${absoluteUrl("/missed-call-texts-for-heating-companies")}#service`,
            name: "Missed-call texts for heating companies",
            serviceType: "AI, Automation & Innovation",
            provider: { "@id": ORG_ID },
            url: absoluteUrl("/missed-call-texts-for-heating-companies"),
            description:
              "Automatic text-back when a heating company misses a call, with an alert to the owner. Free to try for 14 days once texts are switched on, as stated on the page.",
          },
        ]}
      />
      <HeatingPage />
    </>
  );
}
