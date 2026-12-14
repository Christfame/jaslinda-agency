import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Article, Department, Project, SiteSettings, TeamMember } from "./types";

const root = path.join(process.cwd(), "content");

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(root, file), "utf8")) as T;
}

function listFiles(dir: string, ext: string) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full).filter((f) => f.endsWith(ext) && !f.startsWith("_") && !f.startsWith("."));
}

export function getSite(): SiteSettings {
  return readJson<SiteSettings>("site.json");
}

export function getCategories(): { slug: string; label: string }[] {
  return readJson<{ categories: { slug: string; label: string }[] }>("categories.json").categories;
}

export function getDepartments(): Department[] {
  return listFiles("departments", ".json")
    .map((f) => readJson<Department>(`departments/${f}`))
    .sort((a, b) => a.order - b.order);
}

export function getDepartment(slug: string) {
  return getDepartments().find((d) => d.slug === slug);
}

export function getService(deptSlug: string, serviceSlug: string) {
  const department = getDepartment(deptSlug);
  const service = department?.services.find((s) => s.slug === serviceSlug);
  return department && service ? { department, service } : undefined;
}

export function getProjects(): Project[] {
  return listFiles("projects", ".json")
    .map((f) => readJson<Project>(`projects/${f}`))
    .sort((a, b) => {
      // Real client work always leads the portfolio.
      if (a.type === "client" && b.type !== "client") return -1;
      if (b.type === "client" && a.type !== "client") return 1;
      return a.order - b.order;
    });
}

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug);
}

export function projectsFor({ department, service }: { department?: string; service?: string }) {
  const all = getProjects();
  if (service) {
    const exact = all.filter((p) => p.services.includes(service) && (!department || p.departments.includes(department)));
    if (exact.length) return exact;
  }
  return department ? all.filter((p) => p.departments.includes(department)) : all;
}

export function getTeam(): TeamMember[] {
  return listFiles("team", ".json")
    .map((f) => readJson<TeamMember>(`team/${f}`))
    .filter((m) => m.published)
    .sort((a, b) => a.order - b.order);
}

export function getArticles(): Article[] {
  return listFiles("journal", ".md")
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(root, "journal", f), "utf8"));
      const words = content.split(/\s+/).filter(Boolean).length;
      return {
        slug: f.replace(/\.md$/, ""),
        title: data.title,
        excerpt: data.excerpt,
        category: data.category,
        author: data.author ?? "Jaslinda Editorial",
        date: String(data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date),
        featured: Boolean(data.featured),
        cover: data.cover ?? { bg: "#0D0C0A", fg: "#EFE9DF", accent: "#F2471B", motif: "grid" },
        html: marked.parse(content, { async: false }) as string,
        readingMinutes: Math.max(1, Math.round(words / 220)),
      } satisfies Article;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug: string) {
  return getArticles().find((a) => a.slug === slug);
}

export { typeLabelMap as typeLabel } from "./labels";
