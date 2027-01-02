import type { ProfileData } from '../types/portfolio';

export const PROFILE: ProfileData = {
  handle: 'Observer-L',
  displayName: {
    zh: '观测者',
    en: 'Observer-L',
  },
  role: {
    zh: '独立开发者 · 创意技术与 AI 影像工作流',
    en: 'Creative Technologist · AI Film & WebGL Tools',
  },
  siteUrl: 'https://observer-l.github.io',
  avatarUrl: 'https://avatars.githubusercontent.com/u/28595171?v=4',
  legacyPortraitSrc: '/images/legacy/about02.png',
  shortBio: {
    zh: '探索浏览器端 WebGL 模拟胶片成像、AI 视频导演 Agent 技能与 Blender 轻量影视预演工具。',
    en: 'Building browser WebGL film tools, director-grade AI video agent skills, and lightweight Blender pre-viz workflows.',
  },
  extendedBio: [
    {
      zh: '我是观测者（Observer-L / LinLi）。长期关注视觉语言、交互工具与影像工作流——从早期的微信小程序、Vue 组件与 Python 数据可视化，到如今的浏览器端 WebGL 2 模拟胶片调色工作台、面向 Seedance / 即梦的导演级 Agent Skill 套件，以及基于 iPhone Safari 与 Blender 5.x 的零成本无线虚拟摄影机。',
      en: 'I am Observer-L (观测者 / LinLi), an independent developer focused on visual storytelling, creative software, and filmmaking workflows—spanning earlier WeChat Mini-Programs, Vue UI components, and Python data visualization through today’s WebGL 2 analog film workbench, director-grade AI video agent skills, and zero-cost Blender virtual camera tooling.',
    },
    {
      zh: '我相信好的工具应当像一台顺手的实体仪器：界面安静、响应直接、参数透明、完全尊重创作者本地的数据与直觉。本站收录的每一件作品均来自公开的 GitHub 开源仓库与真实归档记录。',
      en: 'I believe creative tools should feel like tactile physical instruments: quiet chrome, immediate feedback, transparent controls, and full respect for local creative ownership. Every project featured here comes directly from public open-source repositories and authentic archived studies.',
    },
  ],
  statusLabel: {
    zh: '近期专注 WebGL 2 · AI 影像 · Blender',
    en: 'Building WebGL 2 · AI Film · Blender tools',
  },
  mottos: {
    primary: 'Do not go gentle into that good night.',
    secondary: 'I AM EVERYONE, I AM NO ONE, I AM WHAT I AM.',
    easterEgg: 'EL PSY CONGROO',
  },
  stats: {
    publicRepos: 23,
    topRepoStars: 114,
    activeSince: 2017,
  },
  nowItems: [
    {
      id: 'now-vhs',
      label: {
        zh: 'VHS Studio · 73 款浏览器 WebGL 滤镜',
        en: 'VHS Studio · 73 WebGL film filters',
      },
      meta: 'LIVE',
      href: 'https://observer-l.github.io/vhs-studio/',
    },
    {
      id: 'now-sd',
      label: {
        zh: 'SD-Director · AI 导演双 Skill 套件',
        en: 'SD-Director · AI film Agent Skills',
      },
      meta: '2027',
      workSlug: 'sd-director',
    },
    {
      id: 'now-vcam',
      label: {
        zh: 'iPhone Safari × Blender 5.x 虚拟运镜',
        en: 'iPhone Safari × Blender 5.x VCam',
      },
      meta: '5.x',
      workSlug: 'blender-cam-controller',
    },
    {
      id: 'now-jimeng',
      label: {
        zh: '即梦 Seedance 2.5 Blender 插件 v2.3',
        en: 'Seedance 2.5 Blender Add-on v2.3',
      },
      meta: 'v2.3',
      workSlug: 'jimeng-blender-uploader',
    },
    {
      id: 'now-nfu',
      label: {
        zh: '南苑导览小程序 · 腾讯云优秀案例',
        en: 'NFU Guide Map · WeChat Mini-Program',
      },
      meta: '114★',
      workSlug: 'nfu-guide-map',
    },
  ],
  links: [
    {
      id: 'github',
      label: 'GitHub',
      displayValue: 'github.com/Observer-L',
      href: 'https://github.com/Observer-L',
      external: true,
    },
    {
      id: 'vhs-studio',
      label: 'VHS Studio',
      displayValue: 'observer-l.github.io/vhs-studio',
      href: 'https://observer-l.github.io/vhs-studio/',
      external: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      displayValue: '@linli.ll',
      href: 'https://instagram.com/linli.ll',
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      displayValue: 'epcobserver@gmail.com',
      href: 'mailto:epcobserver@gmail.com',
      external: false,
    },
  ],
  email: 'epcobserver@gmail.com',
  legacyArchiveNote: {
    zh: '2017–2019 原版 Jekyll 博客与历史文件已完整保留于本地备份分支 backup/legacy-site，15 篇中文随笔与历史可视化作品亦已整理收录于「写作」与「归档」。',
    en: 'The original 2017–2019 Jekyll site is preserved intact on the backup/legacy-site branch, with all 15 essays and historical visualization case studies curated under Writing and Archive.',
  },
};
