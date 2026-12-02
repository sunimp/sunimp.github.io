//
//  projects.ts
//  sunimp.github.io
//
//  Created by Sun on 2026/12/2.
//

export interface Project {
  name: string;
  stars: number;
  description: string;
}

// stars 为回退值（2026/12/2 取自 gh repo view），构建时会尝试用 GitHub API 覆盖。
const projects: Project[] = [
  {
    name: 'TabBar',
    stars: 39,
    description: 'UIKit 自定义 TabBar：浮动胶囊布局、玻璃背景、液态选中效果、角标与 Lottie 图标动画，适配 iPhone Duo。',
  },
  {
    name: 'AlloyPlayer',
    stars: 22,
    description: 'Swift 视频播放框架，协议驱动的插件式架构，支持可插拔引擎、控制层与列表播放。',
  },
  {
    name: 'HTTPMediaCache',
    stars: 12,
    description: 'Swift 本地 HTTP 多媒体缓存库，支持 AVPlayer 代理播放、Range 缓存、HLS 改写与预加载。',
  },
  {
    name: 'AttributedText',
    stars: 14,
    description: '用 Swift 重写的 YYText。',
  },
  {
    name: 'GradientBlur',
    stars: 4,
    description: '沿轴向渐变的高斯模糊视图，用于导航栏、TabBar、卡片边缘的柔化过渡。',
  },
  {
    name: 'FilmReelDemoApp',
    stars: 5,
    description: '双列「胶片」瀑布流：两列反向自动滚动，并能无缝切换为统一滚动。',
  },
  {
    name: 'AppStore-CardTransition',
    stars: 11,
    description: '仿 App Store Today 卡片转场动画。',
  },
];

// 任何失败都回退到写死的 stars，不让构建失败。
export function getProjects(): Promise<Project[]> {
  return Promise.all(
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
}
