import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const games = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/games' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    engine: z.string(),
    role: z.string(),
    previewGif: z.string(),
    repoUrl: z.string().url().optional(),
    playUrl: z.string().url().optional(),
    featured: z.boolean().default(true),
  }),
});

export const collections = { games };
