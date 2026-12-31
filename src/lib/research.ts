import { getCollection, type CollectionEntry } from "astro:content";

export type Publication = CollectionEntry<"research">;
export const previewDrafts = import.meta.env.DEV && process.env.SHOW_DRAFTS === "1";

export function isPublished({ data }: Publication) {
  return data.draft === false && data.date.getTime() <= Date.now();
}

// RSS, sitemap and homepage always use the public set, even in draft preview.
export async function publications(includeDrafts = false) {
  const entries = await getCollection("research", entry =>
    isPublished(entry) || (previewDrafts && includeDrafts)
  );
  return entries.sort((a, b) =>
    b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id)
  );
}

export const articlePath = (entry: Publication) => `/research/${entry.id}/`;
export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function readingTime(entry: Publication) {
  const words = (entry.body ?? "").trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 220));
}
