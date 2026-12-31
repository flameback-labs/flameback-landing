import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const text = z.string().trim().min(1);
const research = defineCollection({
  loader: glob({ base: "./src/content/research", pattern: "*.{md,mdx}" }),
  schema: z.object({
    title: text,
    description: text,
    date: z.coerce.date(),
    author: text.default("Flameback Labs Research"),
    category: text,
    tags: z.array(text).default([]),
    draft: z.boolean().default(true),
    revisions: z.array(z.object({ date: z.coerce.date(), note: text })).default([]),
    paper: z.boolean().default(false),
  }),
});

export const collections = { research };
