import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { getSite } from "@/lib/content";
export default function robots(): MetadataRoute.Robots {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || getSite().siteUrl).replace(/\/$/, "");
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }], sitemap: `${base}/sitemap.xml` };
}
