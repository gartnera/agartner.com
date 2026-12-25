import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    /** Used for meta tags and RSS. Defaults to the first paragraph. */
    description: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** Drafts are visible in `pnpm dev` only. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
