//
//  astro.config.mjs
//  sunimp.github.io
//
//  Created by Sun on 2026/12/2.
//

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sunimp.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
  // 旧 Hexo 的归档/分类/标签/分页入口统一引导回首页文章列表；更深的子路径由 404 页引导。
  redirects: {
    '/archives': '/#posts',
    '/categories': '/#posts',
    '/tags': '/#posts',
    '/page/2': '/#posts',
    '/page/3': '/#posts',
  },
});
