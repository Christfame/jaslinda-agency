import type { MetadataRoute } from "next";
import { asset } from "@/lib/base";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jaslinda Agency — Creative technology studio",
    short_name: "Jaslinda",
    description:
      "Websites, AI agents and automation, video, branding, marketing, e-commerce, publishing, virtual assistance and SEO from one creative technology studio.",
    start_url: asset("/"),
    display: "standalone",
    background_color: "#F4EEE3",
    theme_color: "#F4EEE3",
    icons: [{ src: asset("/favicon.svg"), sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
