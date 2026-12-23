import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// TinaCMS saves uploads as "/images/...", but Astro's image() needs a path
// relative to the post, so point those at the public folder.
const fromCms = (path: unknown) =>
  typeof path === 'string' && path.startsWith('/images/') ? `../../../public${path}` : path;

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    excerpt: z.string().max(220),
    section: z.enum(['historias', 'lugares', 'en-proceso']),
    date: z.coerce.date(),
    cover: z.preprocess(fromCms, image().optional()),
    gallery: z.array(z.preprocess(fromCms, image())).default([]),
    draft: z.boolean().default(true),
    featured: z.boolean().default(false),
  }),
});

export const collections = { posts };
