//
//  check-urls.mjs
//  sunimp.github.io
//
//  Created by Sun on 2026/12/2.
//

// 核对旧 Hexo 站的文章 URL 在 dist 里全部存在。旧文章列表取自改版前的 main 提交。
// 用法：npm run build && npm run check:urls [-- <git ref>]
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const ref = process.argv[2] ?? '0c409f0f53ebd9773b8f22a733c919db1c3805ba';
const old = execFileSync('git', ['-c', 'core.quotePath=false', 'ls-tree', '-r', '--name-only', ref], { encoding: 'utf8' })
  .split('\n')
  .filter((f) => /^\d{4}\/\d{2}\/\d{2}\/[^/]+\/index\.html$/.test(f));

const missing = old.filter((f) => !fs.existsSync(`dist/${f}`));
for (const f of old) console.log(`${missing.includes(f) ? 'MISSING' : 'ok     '} /${f.replace(/index\.html$/, '')}`);
console.log(`${old.length - missing.length}/${old.length} 个旧文章 URL 存在`);
if (!old.length || missing.length) process.exit(1);
