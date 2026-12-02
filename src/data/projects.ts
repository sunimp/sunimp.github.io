//
//  projects.ts
//  sunimp.github.io
//
//  Created by Sun on 2026/12/2.
//

export interface Project {
  name: string;
  stars: number;
  zh: string;
  en: string;
}

// stars 为回退值（2026/12/2 取自 gh repo view），构建时会尝试用 GitHub API 覆盖。
const projects: Project[] = [
  {
    name: 'TabBar',
    stars: 39,
    zh: 'UIKit 自定义 TabBar：浮动胶囊布局、玻璃背景、液态选中效果、角标与 Lottie 图标动画，适配 iPhone Duo。',
    en: 'Custom UIKit tab bar with a floating capsule layout, glass background, liquid selection effect, badges and Lottie icons. Adapts to iPhone Duo.',
  },
  {
    name: 'AlloyPlayer',
    stars: 22,
    zh: 'Swift 视频播放框架，协议驱动的插件式架构，支持可插拔引擎、控制层与列表播放。',
    en: 'Swift video player framework with a protocol-driven plugin architecture: pluggable engines, control layers and in-list playback.',
  },
  {
    name: 'HTTPMediaCache',
    stars: 12,
    zh: 'Swift 本地 HTTP 多媒体缓存库，支持 AVPlayer 代理播放、Range 缓存、HLS 改写与预加载。',
    en: 'Local HTTP media cache for AVPlayer in Swift, with Range caching, HLS rewriting and preloading.',
  },
  {
    name: 'AttributedText',
    stars: 14,
    zh: '用 Swift 重写的 YYText。',
    en: 'YYText rewritten in Swift.',
  },
  {
    name: 'GradientBlur',
    stars: 4,
    zh: '沿轴向渐变的高斯模糊视图，用于导航栏、TabBar、卡片边缘的柔化过渡。',
    en: 'Variable Gaussian blur view that fades along an axis, for nav bars, tab bars and soft card edges.',
  },
  {
    name: 'FilmReelDemoApp',
    stars: 5,
    zh: '双列「胶片」瀑布流：两列反向自动滚动，并能无缝切换为统一滚动。',
    en: 'Dual-column "film reel" feed with opposing auto-scrolling columns that transition seamlessly to unified scrolling.',
  },
  {
    name: 'AppStore-CardTransition',
    stars: 11,
    zh: '仿 App Store Today 卡片转场动画。',
    en: 'App Store Today-style card transition.',
  },
];

// 两个语言首页共用一次请求。任何失败都回退到写死的 stars，不让构建失败。
let cached: Promise<Project[]> | undefined;

export function getProjects(): Promise<Project[]> {
  cached ??= Promise.all(
    projects.map(async (p) => {
      try {
        const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
        if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
        const res = await fetch(`https://api.github.com/repos/sunimp/${p.name}`, {
          headers,
          signal: AbortSignal.timeout(5000),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const { stargazers_count } = await res.json();
        return typeof stargazers_count === 'number' ? { ...p, stars: stargazers_count } : p;
      } catch (e) {
        console.warn(`[projects] ${p.name} star 获取失败，使用回退值 ${p.stars}：${e}`);
        return p;
      }
    }),
  );
  return cached;
}
