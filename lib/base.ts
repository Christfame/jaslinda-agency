/**
 * Hosting helpers. When the site is published as static files under a
 * sub-path (e.g. https://you.github.io/jaslinda-agency) every file path
 * coming from content needs that prefix. On Vercel/Netlify/custom domains
 * NEXT_PUBLIC_BASE_PATH is empty and these are no-ops.
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
/** true when built with `npm run build:static` (no server, no /api routes). */
export const IS_STATIC = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";

export function asset(src: string): string;
export function asset(src: string | undefined): string | undefined;
export function asset(src?: string) {
  if (!src) return src;
  if (src.startsWith("/") && !src.startsWith("//") && !src.startsWith(BASE_PATH + "/")) return BASE_PATH + src;
  return src;
}
