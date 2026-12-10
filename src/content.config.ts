import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';


const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    readTime: z.string().optional(),
    pubDate: z.date(),
    author: z.string().default('YAGNI'),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { articles };
