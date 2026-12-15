// The site's Markdown, in src/content: the Guide's pages and the
// Developers', each with a title, its first sentence as its description and
// its place in its section's list; and the other pages whose words are
// Markdown (Download, Release notes, About, Privacy).
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const page = z.object({
  title: z.string(),
  description: z.string(),
  order: z.number(),
});

export const collections = {
  guide: defineCollection({
    loader: glob({ pattern: "*.md", base: "src/content/guide" }),
    schema: page,
  }),
  developers: defineCollection({
    loader: glob({ pattern: "*.md", base: "src/content/developers" }),
    schema: page,
  }),
  pages: defineCollection({
    loader: glob({ pattern: "*.md", base: "src/content/pages" }),
    schema: page.omit({ order: true }),
  }),
};
