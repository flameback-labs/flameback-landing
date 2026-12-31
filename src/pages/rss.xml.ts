import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { articlePath, publications } from "../lib/research";

export const GET: APIRoute = async ({ site }) => rss({
  title: "Flameback Labs Research",
  description: "Research and engineering notes on AI inference for cyber defense.",
  site: new URL("/research/", site),
  items: (await publications()).map(entry => ({
    title: entry.data.title,
    description: entry.data.description,
    pubDate: entry.data.date,
    categories: [entry.data.category, ...entry.data.tags],
    link: new URL(articlePath(entry), site).href,
  })),
});
