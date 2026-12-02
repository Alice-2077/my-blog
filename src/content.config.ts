import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // 空值（`description:` 后面什么都不写）会被 YAML 解析成 null，这里统一转成空串
    description: z.preprocess((v) => (v == null ? '' : v), z.string()),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    author: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
