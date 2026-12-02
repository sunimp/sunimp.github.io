//
//  avatar.jpg.ts
//  sunimp.github.io
//
//  Created by Sun on 2026/12/2.
//

import fs from 'node:fs/promises';

// GitHub 用户 sunimp 的数字 id（gh api users/sunimp --jq .id）
const AVATAR_URL = 'https://avatars.githubusercontent.com/u/16975429?s=460';

// 构建时下载 GitHub 当前头像，输出为本站静态文件 /avatar.jpg。
// 下载失败时用仓库里的备份（2026/12/2 下载的同一头像），不让构建失败。
export async function GET() {
  try {
    const res = await fetch(AVATAR_URL, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return new Response(await res.arrayBuffer(), { headers: { 'Content-Type': 'image/jpeg' } });
  } catch (e) {
    console.warn(`[avatar] 下载失败，使用备份头像：${e}`);
    return new Response(await fs.readFile('src/assets/avatar-fallback.jpg'), { headers: { 'Content-Type': 'image/jpeg' } });
  }
}
