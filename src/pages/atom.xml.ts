//
//  atom.xml.ts
//  sunimp.github.io
//
//  Created by Sun on 2026/12/2.
//

import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

// ponytail: 沿用旧地址 /atom.xml，但内容是 @astrojs/rss 生成的 RSS 2.0，阅读器均能识别。
export async function GET(context: APIContext) {
  const posts = (await getCollection('posts')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: 'Sun',
    description: 'O ever youthful, O ever weeping.',
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      link: encodeURI(`/${p.data.permalink}/`),
      categories: [...new Set([...p.data.categories, ...p.data.tags])],
    })),
    customData: '<language>zh-CN</language>',
  });
}
