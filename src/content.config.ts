//
//  content.config.ts
//  sunimp.github.io
//
//  Created by Sun on 2026/12/2.
//

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    // 旧 Hexo URL（不含首尾斜杠），保持不变
    permalink: z.string(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };
