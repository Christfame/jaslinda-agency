import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { getArticles, getDepartments, getProjects, getSite, getTeam } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || getSite().siteUrl).replace(/\/$/, "");
  const now = new Date();
  const statics = ["", "/about", "/services", "/work", "/ai-innovation", "/team", "/journal", "/contact"].map((p) => ({ url: `${base}${p}`, lastModified: now }));
  const depts = getDepartments().flatMap((d) => [{ url: `${base}/services/${d.slug}`, lastModified: now }, ...d.services.map((s) => ({ url: `${base}/services/${d.slug}/${s.slug}`, lastModified: now }))]);
  return [
    ...statics, ...depts,
    ...getProjects().map((p) => ({ url: `${base}/work/${p.slug}`, lastModified: now })),
    ...getTeam().map((m) => ({ url: `${base}/team/${m.slug}`, lastModified: now })),
    ...getArticles().map((a) => ({ url: `${base}/journal/${a.slug}`, lastModified: new Date(a.date) })),
  ];
}
