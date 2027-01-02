import type { ToolItem } from '../types/portfolio';

export const TOOLS: ToolItem[] = [
  {
    id: 'tool-vhs-studio',
    workSlug: 'vhs-studio',
    title: {
      zh: 'VHS Studio',
      en: 'VHS Studio',
    },
    category: {
      zh: '浏览器端 WebGL 2 模拟胶片与 VHS 工作台',
      en: 'WebGL 2 Analog VHS & Film Workbench',
    },
    summary: {
      zh: '73 款物理建模模拟视频/照片滤镜、黑柔红光晕、.cube 3D LUT、原片分屏对比、Web Audio 磁带环境音与纯本地 MP4 导出，支持 Electron 与 15 工具 MCP 操控。',
      en: '73 physically modeled WebGL 2 & Remotion filters, Black Pro-Mist halation, 3D .cube LUTs, before/after wipe, procedural tape ambience, local MP4 export, Electron desktop & MCP.',
    },
    coverSrc: '/images/projects/vhs-editor.jpg',
    monogram: 'VS',
    badge: 'live',
    commandLabel: {
      zh: '本地启动工作台',
      en: 'Run locally',
    },
    command: 'git clone https://github.com/Observer-L/vhs-studio.git && cd vhs-studio && npm install && npm start',
    liveUrl: 'https://observer-l.github.io/vhs-studio/',
    repoUrl: 'https://github.com/Observer-L/vhs-studio',
    tags: ['WebGL 2', 'GLSL', 'TypeScript', '3D LUT', 'MCP'],
  },
  {
    id: 'tool-sd-director',
    workSlug: 'sd-director',
    title: {
      zh: 'SD-Director',
      en: 'SD-Director',
    },
    category: {
      zh: 'AI 视频导演级 Agent Skill 套件',
      en: 'Director-Grade AI Video Agent Skill Suite',
    },
    summary: {
      zh: '面向 Seedance 2.0/2.5/2.6（即梦）的「主导演 sd-director + 白模预演 sd-white-model」双 Skill 架构，兼容 Claude Code、Codex、Cursor 与 Antigravity。',
      en: 'Dual-skill suite (sd-director + sd-white-model) for Seedance 2.0–2.6 / Dreamina covering camera optics, lighting, auteur aesthetics, and headless Blender 3D pre-viz.',
    },
    coverSrc: '/images/art/sd-director.svg',
    monogram: 'SD',
    badge: 'new',
    commandLabel: {
      zh: '一行命令安装 Skill',
      en: 'Install via Skills CLI',
    },
    command: 'npx skills add Observer-L/SD-Director',
    repoUrl: 'https://github.com/Observer-L/SD-Director',
    tags: ['Agent Skills', 'Seedance', 'Blender', 'Python'],
  },
  {
    id: 'tool-blender-cam',
    workSlug: 'blender-cam-controller',
    title: {
      zh: 'Blender iPhone Virtual Camera',
      en: 'Blender iPhone Virtual Camera',
    },
    category: {
      zh: '零成本 iPhone Safari 无线虚拟摄影机',
      en: 'App-Free iPhone Safari VCam for Blender 5.x',
    },
    summary: {
      zh: '无需安装 App 或付费订阅，通过局域网 iPhone Safari 接收 GPUOffScreen 实时取景画面，结合陀螺仪体感、双摇杆与 14–85mm 焦距滑杆直录关键帧。',
      en: 'Turn iPhone Safari into a zero-cost wireless viewfinder & gyro virtual camera for Blender 5.x via GPUOffScreen streaming, dual-stick HUD, live focal zoom, and keyframe recording.',
    },
    coverSrc: '/images/projects/vcam-landscape.png',
    monogram: 'VC',
    commandLabel: {
      zh: '克隆并启动演示场景',
      en: 'Clone & launch',
    },
    command: 'git clone https://github.com/Observer-L/blender-cam-controller.git',
    repoUrl: 'https://github.com/Observer-L/blender-cam-controller',
    tags: ['Blender 5.x', 'Python', 'iOS Safari', 'Gyroscope'],
  },
  {
    id: 'tool-jimeng-uploader',
    workSlug: 'jimeng-blender-uploader',
    title: {
      zh: 'Jimeng Blender Uploader',
      en: 'Jimeng Blender Uploader',
    },
    category: {
      zh: '即梦 Seedance 2.5 Blender 渲染上传插件',
      en: 'Seedance 2.5 Blender Render & Split Add-on',
    },
    summary: {
      zh: '严格兼容 30s/720 帧限制，内置甩镜角速度动态规划拆段、段间重叠拼接、VSE AAC 音频精准直混与 dreamina-canvas CLI 后台直传云端画布（v2.3.0）。',
      en: 'Production Blender add-on (v2.3.0) with DP whip-pan auto-splitting under 30s/720f, overlap frames, synced VSE AAC audio export, and background Dreamina Canvas CLI upload.',
    },
    coverSrc: '/images/art/jimeng-uploader.svg',
    monogram: 'JB',
    badge: 'new',
    commandLabel: {
      zh: '克隆插件仓库',
      en: 'Clone add-on repo',
    },
    command: 'git clone https://github.com/Observer-L/jimeng-blender-uploader.git',
    repoUrl: 'https://github.com/Observer-L/jimeng-blender-uploader',
    tags: ['Blender Add-on', 'Python', 'Seedance 2.5', 'FFmpeg'],
  },
  {
    id: 'tool-wxapp-practices',
    workSlug: 'wxapp-best-practices',
    title: {
      zh: 'wxapp-best-practices',
      en: 'wxapp-best-practices',
    },
    category: {
      zh: '微信小程序高性能 UI 组件实践',
      en: 'WeChat Mini-Program Component Patterns',
    },
    summary: {
      zh: '沉淀骨架屏（标准/图片版）、基于 IntersectionObserver 的懒加载与自定义导航栏等拆包即用的小程序工程组件。',
      en: 'Drop-in WeChat Mini-Program UI components covering skeleton screens, IntersectionObserver lazy loading, and custom navigation bars.',
    },
    coverSrc: '/images/art/wxapp-practices.svg',
    monogram: 'WX',
    commandLabel: {
      zh: '克隆组件库',
      en: 'Clone repository',
    },
    command: 'git clone https://github.com/Observer-L/wxapp-best-practices.git',
    repoUrl: 'https://github.com/Observer-L/wxapp-best-practices',
    tags: ['Mini-Program', 'TypeScript', 'Skeleton', 'Lazy Load'],
  },
  {
    id: 'tool-gulp-wxapp',
    workSlug: 'gulp-wxapp-boilerplate',
    title: {
      zh: 'gulp-wxapp-boilerplate',
      en: 'gulp-wxapp-boilerplate',
    },
    category: {
      zh: 'Gulp 4 + TypeScript 小程序工程脚手架',
      en: 'Gulp 4 + TypeScript Mini-Program Scaffold',
    },
    summary: {
      zh: '面向小程序的自动化构建脚手架，支持 TypeScript、Less、px→rpx 自动换算、ESLint、资源压缩与命令行一键生成页面/组件模板。',
      en: 'Automated Mini-Program workflow powered by Gulp 4 with TypeScript, Less, px-to-rpx conversion, ESLint, sourcemaps, and CLI template scaffolding.',
    },
    coverSrc: '/images/art/gulp-boilerplate.svg',
    monogram: 'GB',
    commandLabel: {
      zh: '拉取工程模板',
      en: 'Clone boilerplate',
    },
    command: 'git clone https://github.com/Observer-L/gulp-wxapp-boilerplate.git',
    repoUrl: 'https://github.com/Observer-L/gulp-wxapp-boilerplate',
    tags: ['Gulp 4', 'TypeScript', 'Less', 'CLI'],
  },
];
