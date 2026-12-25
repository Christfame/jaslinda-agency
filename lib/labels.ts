import type { ProjectType } from "./types";
export const typeLabelMap: Record<ProjectType, string> = {
  client: "Client project",
  concept: "Concept project",
  demonstration: "Demonstration",
  sample: "Sample work",
};

/**
 * Honest label for a project's external link. A site still on its builder's
 * staging/preview subdomain (e.g. *.webflow.io) is labelled as such, never
 * presented as the client's own live domain.
 */
export function isStagingUrl(url: string): boolean {
  try {
    return new URL(url).hostname.endsWith(".webflow.io");
  } catch {
    return false;
  }
}

export function liveLinkLabel(url: string): string {
  return isStagingUrl(url) ? "View Webflow staging site" : "Visit the live site";
}

export function liveLinkNote(url: string): string | null {
  return isStagingUrl(url)
    ? "This project is shown on its Webflow staging (preview) address, not yet on the client's own domain."
    : null;
}

export function displayHost(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}
