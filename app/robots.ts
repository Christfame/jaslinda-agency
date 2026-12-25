import type { MetadataRoute } from "next";
import { BASE_PATH } from "@/lib/base";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Paths are root-relative on the host, so include the GitHub Pages base
  // path while deployed under /jaslinda-agency. Note: search engines only
  // honour robots.txt at a domain root; on github.io this file documents
  // intent and the sitemap, and /hero-samples also carries noindex metadata.
  const p = (path: string) => `${BASE_PATH}${path}`;
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [p("/hero-samples/"), p("/admin/"), p("/api/")],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
