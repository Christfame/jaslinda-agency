import type { MetadataRoute } from "next";
import { getArticles, getDepartments, getProjects, getTeam } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * Indexable canonical URLs only: trailing-slash form matching each page's
 * canonical tag. /hero-samples (preview, noindex) and /admin are excluded.
 * lastModified is only set where a real date exists (journal articles) —
 * stamping "now" on every build would be a false freshness signal.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const statics: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    { path: "/work", priority: 0.9, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/ai-innovation", priority: 0.8, changeFrequency: "monthly" },
    { path: "/missed-call-texts-for-heating-companies", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/journal", priority: 0.7, changeFrequency: "weekly" },
    { path: "/team", priority: 0.6, changeFrequency: "monthly" },
  ];
  const departments = getDepartments();
  return [
    ...statics.map((s) => ({ url: absoluteUrl(s.path), priority: s.priority, changeFrequency: s.changeFrequency })),
    ...departments.map((d) => ({
      url: absoluteUrl(`/services/${d.slug}`),
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...departments.flatMap((d) =>
      d.services.map((s) => ({
        url: absoluteUrl(`/services/${d.slug}/${s.slug}`),
        priority: 0.7,
        changeFrequency: "monthly" as const,
      })),
    ),
    ...getProjects().map((p) => ({
      url: absoluteUrl(`/work/${p.slug}`),
      priority: p.type === "client" ? 0.7 : 0.5,
      changeFrequency: "monthly" as const,
    })),
    ...getTeam().map((m) => ({
      url: absoluteUrl(`/team/${m.slug}`),
      priority: 0.5,
      changeFrequency: "monthly" as const,
    })),
    ...getArticles().map((a) => ({
      url: absoluteUrl(`/journal/${a.slug}`),
      lastModified: new Date(a.date),
      priority: 0.6,
      changeFrequency: "yearly" as const,
    })),
  ];
}
