import type { WorkItem } from '../types/portfolio';

export const WORKS: WorkItem[] = [
  {
    id: 'vhs-studio',
    slug: 'vhs-studio',
    title: {
      zh: 'VHS Studio — 浏览器端 VHS & 胶片调色工作台',
      en: 'VHS Studio — Browser WebGL 2 Analog Film Workbench',
    },
    shortTitle: {
      zh: 'VHS Studio',
      en: 'VHS Studio',
    },
    subtitle: {
      zh: '73 款 WebGL 2 物理建模复古滤镜、黑柔红光晕、3D LUT 与本地 MP4 导出',
      en: '73 physically modeled WebGL 2 filters, Black Pro-Mist halation, 3D LUTs & local MP4 export',
    },
    summary: [
      {
        zh: '基于真实信号、显像管与光学镜头物理建模的浏览器端复古视频与照片调色工作台。完整覆盖 53 款 WebGL 2 着色器滤镜与 20 款 Remotion 浏览器叠层滤镜，新增黑柔与 35mm 胶片红光晕（C12）、一级电影调色（B18）、硬件 3D LUT .cube 导入（B19）以及无损电影遮幅与手持微抖（C13）。',
        en: 'A browser-native analog video and photo grading workbench modeled on real tape decks, CRT tubes, and cinema optics. Combines 53 WebGL 2 shader filters and 20 Remotion filters, adding Black Pro-Mist & 35mm halation (C12), primary film color grade (B18), WebGL 2 3D .cube LUTs (B19), and cinema matte + handheld drift (C13).',
      },
      {
        zh: '全流程 100% 本地渲染不上传服务器，支持实时分屏对比（Wipe / B 键）、50 步撤销重做、5 种 Web Audio 合成磁带环境音与多轨离线混流导出，并附带 Electron 桌面端与 15 工具 MCP Agent 控制接口。',
        en: 'Runs 100% locally in the browser with zero server uploads, offering live before/after wipe comparison, 50-step undo/redo, 5 procedural Web Audio tape ambiences with offline multitrack MP4 muxing, an Electron desktop app, and a 15-tool MCP server for AI agents.',
      },
    ],
    category: 'creative-tools',
    tags: ['WebGL 2', 'GLSL', 'TypeScript', 'Remotion', '3D LUT', 'Electron', 'MCP'],
    year: 2027,
    date: '2027-01-02',
    featured: true,
    featuredRank: 1,
    badge: 'live',
    kind: 'project',
    accentColor: '#1c1c1c',
    monogram: 'VS',
    aspectRatio: 1.6,
    media: [
      {
        src: '/images/projects/vhs-editor.jpg',
        alt: {
          zh: 'VHS Studio 浏览器编辑器主界面',
          en: 'VHS Studio browser editor main interface',
        },
        width: 1024,
        height: 640,
        caption: {
          zh: '编辑器三栏工作台：滤镜栈与精选预设、实时预览视口、参数面板',
          en: 'Three-pane studio: filter stack & presets, live WebGL preview, and parameter controls',
        },
      },
      {
        src: '/images/projects/look-b12-hand.jpg',
        alt: {
          zh: 'B12 模拟扫描处理器 + C05 高光辉光效果',
          en: 'B12 Analog Scan Processor + C05 Bloom look study',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: 'B12 模拟扫描处理器 + C05 高光辉光',
          en: 'B12 Scan Processor + C05 Highlight Bloom',
        },
      },
      {
        src: '/images/projects/look-b14.jpg',
        alt: {
          zh: 'B14 过载演播室链路粉蓝剪影效果',
          en: 'B14 Overdriven Studio Chain look study',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: 'B14 过载演播室链路与扫描拖尾',
          en: 'B14 Overdriven Studio Chain & scanline trails',
        },
      },
      {
        src: '/images/projects/look-tape-on-a-grille.jpg',
        alt: {
          zh: 'A13 VHS 录像带 + E02 特丽珑光栅管 + C05 辉光',
          en: 'A13 VHS Tape + E02 Aperture Grille CRT + C05 Bloom',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: 'A13 VHS 录像带 + E02 特丽珑孔栅管',
          en: 'A13 VHS Tape + E02 Aperture Grille CRT',
        },
      },
      {
        src: '/images/projects/look-b12-profile.jpg',
        alt: {
          zh: 'B12 竖直光栅线勾勒的侧脸',
          en: 'B12 vertical scanline contour portrait',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: 'B12 模拟扫描处理器 · 侧脸光栅地形',
          en: 'B12 Analog Scan Processor · profile raster contour',
        },
      },
    ],
    liveUrl: 'https://observer-l.github.io/vhs-studio/',
    repoUrl: 'https://github.com/Observer-L/vhs-studio',
    installCmd: 'git clone https://github.com/Observer-L/vhs-studio.git && cd vhs-studio && npm install && npm start',
    specs: [
      { label: { zh: '类别', en: 'Category' }, value: { zh: '创意工具 · WebGL 2', en: 'Creative Tool · WebGL 2' } },
      { label: { zh: '年份', en: 'Year' }, value: { zh: '2026 — 2027', en: '2026 — 2027' }, mono: true },
      { label: { zh: '滤镜规模', en: 'Filters' }, value: { zh: '73 款（53 GLSL + 20 浏览器）', en: '73 (53 GLSL + 20 Browser)' } },
      { label: { zh: '核心技术', en: 'Stack' }, value: { zh: 'TypeScript, WebGL 2, GLSL, Remotion, Electron', en: 'TypeScript, WebGL 2, GLSL, Remotion, Electron' } },
      { label: { zh: '语言支持', en: 'Locales' }, value: { zh: '中 / EN / 日 / 韩', en: 'ZH / EN / JA / KO' }, mono: true },
      { label: { zh: '在线体验', en: 'Live App' }, value: { zh: 'observer-l.github.io/vhs-studio', en: 'observer-l.github.io/vhs-studio' }, href: 'https://observer-l.github.io/vhs-studio/', mono: true },
      { label: { zh: '协议', en: 'License' }, value: { zh: 'MIT', en: 'MIT' }, mono: true },
    ],
  },
  {
    id: 'sd-director',
    slug: 'sd-director',
    title: {
      zh: 'SD-Director — AI 视频导演级 Agent Skill 套件',
      en: 'SD-Director — Director-Grade AI Video Agent Skill Suite',
    },
    shortTitle: {
      zh: 'SD-Director',
      en: 'SD-Director',
    },
    subtitle: {
      zh: '面向 Seedance 2.0/2.5/2.6（即梦）的主导演与 Blender 白模预演双 Skill 架构',
      en: 'Dual-skill architecture (sd-director + sd-white-model) for Seedance 2.0–2.6 & Blender 3D pre-viz',
    },
    summary: [
      {
        zh: '面向即梦 Seedance 2.0/2.5/2.6 与主流 AI 视频模型的通用导演级 Agent Skill 套件，支持 Claude Code、OpenAI Codex、Cursor、Antigravity 与 OpenClaw 等全部 SKILL.md 运行时。',
        en: 'A universal director-grade Agent Skill suite designed for ByteDance Seedance 2.0/2.5/2.6 (Dreamina) and modern AI video models, working seamlessly across Claude Code, OpenAI Codex, Cursor, Antigravity, and OpenClaw.',
      },
      {
        zh: '采用轻量双 Skill 架构：主导演 sd-director 涵盖多镜头防跳轴分镜、设备光学与第一人称 POV 防克隆、全能布光及大师导演美学配方；配套 sd-white-model 可直接调用无头 Blender bpy 生成色码方块人偶动作与运镜预演 MP4。',
        en: 'Structured around two composable skills: sd-director handles multi-shot 180° continuity, capture-device optics, POV anti-cloning, lighting, and auteur recipes; sd-white-model drives headless Blender bpy to generate color-coded mannequin pre-viz MP4s.',
      },
    ],
    category: 'ai-film',
    tags: ['Agent Skills', 'Seedance', 'Dreamina', 'Cinematography', 'Blender', 'Python'],
    year: 2027,
    date: '2027-01-02',
    featured: true,
    featuredRank: 2,
    badge: 'new',
    kind: 'project',
    accentColor: '#1c1c1c',
    monogram: 'SD',
    aspectRatio: 0.8,
    media: [
      {
        src: '/images/art/sd-director.svg',
        alt: {
          zh: 'SD-Director 导演级双 Skill 分镜与预演架构图',
          en: 'SD-Director dual-skill cinematography and pre-viz schematic',
        },
        width: 800,
        height: 1000,
        caption: {
          zh: 'sd-director 提示词导演 + sd-white-model Blender 无头白模预演',
          en: 'sd-director prompt directing + sd-white-model headless Blender pre-viz',
        },
      },
    ],
    repoUrl: 'https://github.com/Observer-L/SD-Director',
    installCmd: 'npx skills add Observer-L/SD-Director',
    specs: [
      { label: { zh: '类别', en: 'Category' }, value: { zh: 'AI 影像 · Agent Skills', en: 'AI Film · Agent Skills' } },
      { label: { zh: '年份', en: 'Year' }, value: { zh: '2027', en: '2027' }, mono: true },
      { label: { zh: '架构', en: 'Architecture' }, value: { zh: 'sd-director + sd-white-model', en: 'sd-director + sd-white-model' }, mono: true },
      { label: { zh: '目标模型', en: 'Target' }, value: { zh: 'Seedance 2.0 / 2.5 / 2.6（即梦）', en: 'Seedance 2.0 / 2.5 / 2.6 (Dreamina)' } },
      { label: { zh: '兼容平台', en: 'Agents' }, value: { zh: 'Claude Code, Codex, Cursor, Antigravity', en: 'Claude Code, Codex, Cursor, Antigravity' } },
      { label: { zh: '快速安装', en: 'Install' }, value: { zh: 'npx skills add Observer-L/SD-Director', en: 'npx skills add Observer-L/SD-Director' }, mono: true },
      { label: { zh: '协议', en: 'License' }, value: { zh: 'MIT', en: 'MIT' }, mono: true },
    ],
  },
  {
    id: 'blender-cam-controller',
    slug: 'blender-cam-controller',
    title: {
      zh: 'Blender iPhone Safari 实时取景运镜控制器',
      en: 'Blender iPhone Safari Virtual Camera Controller',
    },
    shortTitle: {
      zh: 'Blender VCam',
      en: 'Blender VCam',
    },
    subtitle: {
      zh: '零付费、零 App 安装的 Blender 5.x 局域网体感虚拟摄影机与实时监视器',
      en: 'Zero-cost, app-free iPhone Safari gyro virtual camera & live viewfinder for Blender 5.x',
    },
    summary: [
      {
        zh: '无需安装任何收费 iOS 应用或第三方 Python 依赖，通过局域网自签名 HTTPS 让 iPhone Safari 直接化身 Blender 5.x 的无线虚拟摄影机。后台采用 GPUOffScreen 离屏抓取视口画面并用 numpy + zlib 推流至手机取景背景，支持 384p/512p/640p 切换。',
        en: 'Turns an iPhone running stock Safari into a zero-cost wireless virtual camera and live viewfinder for Blender 5.x over LAN HTTPS. Captures 3D viewports via GPUOffScreen with fast numpy + zlib streaming at 384p/512p/640p.',
      },
      {
        zh: '内置遵循 W3C 右手 Z-up 四元数对齐的陀螺仪体感摇镜、左右触控摇杆、升降与 14–85mm 实时变焦滑杆，以及播放自动让权的无闪烁关键帧录制；仓库同时附带完整日式厨房白模演示场景。',
        en: 'Includes W3C Z-up quaternion gyroscope panning, dual-stick dolly/pan HUD, vertical elevation and 14–85mm focal zoom sliders, flicker-free keyframe recording, and a complete Japanese kitchen whitebox demo scene.',
      },
    ],
    category: 'creative-tools',
    tags: ['Blender 5.x', 'Python', 'iPhone Safari', 'Gyroscope', 'GPUOffScreen', 'Virtual Camera'],
    year: 2026,
    date: '2026-12-06',
    featured: true,
    featuredRank: 3,
    kind: 'project',
    accentColor: '#1c1c1c',
    monogram: 'VC',
    aspectRatio: 2.0,
    media: [
      {
        src: '/images/projects/vcam-landscape.png',
        alt: {
          zh: 'iPhone Safari 横屏实时取景与双摇杆 HUD 控制界面',
          en: 'iPhone Safari landscape viewfinder and dual-stick HUD controller',
        },
        width: 1688,
        height: 780,
        caption: {
          zh: '横屏电影取景模式：实时画面回传、延迟监控、双摇杆与 14–85mm 焦距滑杆',
          en: 'Landscape cinema viewfinder: live viewport stream, latency telemetry, dual sticks & 14–85mm zoom',
        },
      },
      {
        src: '/images/projects/vcam-portrait.png',
        alt: {
          zh: 'iPhone Safari 竖屏运镜操控界面',
          en: 'iPhone Safari portrait virtual camera interface',
        },
        width: 860,
        height: 1864,
        caption: {
          zh: '竖屏单手取景与实时运镜控制模式',
          en: 'Portrait handheld framing and telemetry mode',
        },
      },
      {
        src: '/images/projects/vcam-kitchen-camera.png',
        alt: {
          zh: '日式厨房白模演示场景主视角',
          en: 'Japanese kitchen whitebox scene main camera view',
        },
        width: 960,
        height: 540,
        caption: {
          zh: '内置日式厨房白模演示场景 · 主机位 Camera_Main',
          en: 'Bundled Japanese kitchen whitebox demo · Camera_Main',
        },
      },
      {
        src: '/images/projects/vcam-kitchen-dining.png',
        alt: {
          zh: '餐桌与人物特写机位预览',
          en: 'Dining table and character closeup camera view',
        },
        width: 960,
        height: 540,
        caption: {
          zh: '餐桌与双人白模特写机位 Camera_Closeup_Dining',
          en: 'Dining table & twin mannequin closeup · Camera_Closeup_Dining',
        },
      },
      {
        src: '/images/projects/vcam-kitchen-balcony.png',
        alt: {
          zh: '外部阳台机位预览',
          en: 'Exterior balcony camera view',
        },
        width: 960,
        height: 540,
        caption: {
          zh: '外部阳台机位 Camera_Balcony',
          en: 'Exterior balcony angle · Camera_Balcony',
        },
      },
    ],
    repoUrl: 'https://github.com/Observer-L/blender-cam-controller',
    installCmd: 'git clone https://github.com/Observer-L/blender-cam-controller.git',
    specs: [
      { label: { zh: '类别', en: 'Category' }, value: { zh: '3D 运镜 · Blender 插件', en: '3D VCam · Blender Add-on' } },
      { label: { zh: '年份', en: 'Year' }, value: { zh: '2026', en: '2026' }, mono: true },
      { label: { zh: '运行环境', en: 'Runtime' }, value: { zh: 'Blender 5.x + iOS Safari (LAN HTTPS)', en: 'Blender 5.x + iOS Safari (LAN HTTPS)' } },
      { label: { zh: '核心技术', en: 'Stack' }, value: { zh: 'Python, GPUOffScreen, numpy, W3C Gyroscope', en: 'Python, GPUOffScreen, numpy, W3C Gyroscope' } },
      { label: { zh: '内置场景', en: 'Demo Scene' }, value: { zh: '日式厨房与餐厅白模（3 组机位）', en: 'Japanese kitchen whitebox (3 cameras)' } },
    ],
  },
  {
    id: 'jimeng-blender-uploader',
    slug: 'jimeng-blender-uploader',
    title: {
      zh: '即梦 Seedance 2.5 Blender 预览渲染上传插件',
      en: 'Jimeng Seedance 2.5 Blender Render & Upload Add-on',
    },
    shortTitle: {
      zh: 'Jimeng Uploader',
      en: 'Jimeng Uploader',
    },
    subtitle: {
      zh: '超长镜头甩镜识别自动拆段、段间重叠、VSE 音频同步与画布直传（v2.3.0）',
      en: 'Auto-split & whip-pan cut detection under 30s/720f, VSE AAC audio & direct Canvas upload (v2.3.0)',
    },
    summary: [
      {
        zh: '面向即梦 Seedance 2.5 实战影视预演工作流打造的 Blender 增强版上传插件。严格兼容单段最长 30 秒 / 720 帧的平台协议上限，提供等长拆段、自定义切点以及基于相机角速度动态规划的一键「甩镜识别」切分。',
        en: 'A production-hardened Blender add-on for Seedance 2.5 pre-viz pipelines. Strictly respects the 30s / 720-frame per-segment limit while adding equal splits, custom cuts, and dynamic-programming whip-pan cut detection driven by camera angular velocity.',
      },
      {
        zh: '支持 0–60 帧段间重叠便于后期无缝拼接，按分段区间精准同步导出 VSE 音轨（H.264 + AAC，内置 Blender 5.x 静音兜底直混），并支持通过 dreamina-canvas CLI 后台直传目标云端画布同步本地客户端。',
        en: 'Supports 0–60 overlap frames for seamless stitching, synced VSE AAC audio muxing with Blender 5.x silence-fallback handling, active camera auto-selection, and direct background uploads via the dreamina-canvas CLI.',
      },
    ],
    category: 'ai-film',
    tags: ['Blender Add-on', 'Python', 'Seedance 2.5', 'FFmpeg', 'VSE Audio', 'Dreamina'],
    year: 2027,
    date: '2027-01-02',
    featured: true,
    featuredRank: 4,
    badge: 'new',
    kind: 'project',
    accentColor: '#1c1c1c',
    monogram: 'JB',
    aspectRatio: 1.6,
    media: [
      {
        src: '/images/art/jimeng-uploader.svg',
        alt: {
          zh: '即梦 Seedance 2.5 拆段与甩镜切点时间轴示意图',
          en: 'Seedance 2.5 Blender timeline auto-split and whip-pan schematic',
        },
        width: 1280,
        height: 800,
        caption: {
          zh: '720 帧分段协议、甩镜角速度峰值切点、段间重叠与 VSE AAC 音轨',
          en: '720-frame segment protocol, whip-pan angular velocity cuts, overlap & VSE AAC track',
        },
      },
    ],
    repoUrl: 'https://github.com/Observer-L/jimeng-blender-uploader',
    installCmd: 'git clone https://github.com/Observer-L/jimeng-blender-uploader.git',
    specs: [
      { label: { zh: '类别', en: 'Category' }, value: { zh: 'AI 影视管线 · Blender 插件', en: 'AI Film Pipeline · Blender Add-on' } },
      { label: { zh: '最新版本', en: 'Release' }, value: { zh: 'v2.3.0 (2027-01)', en: 'v2.3.0 (2027-01)' }, mono: true },
      { label: { zh: '协议适配', en: 'Limit' }, value: { zh: '30s / 720 帧 · 0–60 帧段间重叠', en: '30s / 720f · 0–60f overlap' }, mono: true },
      { label: { zh: '核心技术', en: 'Stack' }, value: { zh: 'Python, Blender bpy, FFmpeg, Dreamina CLI', en: 'Python, Blender bpy, FFmpeg, Dreamina CLI' } },
    ],
  },
  {
    id: 'vcam-mobile-hud',
    slug: 'vcam-mobile-hud',
    title: {
      zh: 'iPhone Safari 虚拟摄影机触控 HUD',
      en: 'iPhone Safari Virtual Camera Touch HUD',
    },
    shortTitle: {
      zh: 'VCam Mobile HUD',
      en: 'VCam Mobile HUD',
    },
    subtitle: {
      zh: '面向竖屏与横屏握持的无线取景器与多指运镜界面设计',
      en: 'Zero-install mobile Safari HUD for wireless Blender viewfinder & camera blocking',
    },
    summary: [
      {
        zh: '为 blender-cam-controller 设计的移动端全屏取景 HUD，同时适配横屏双手电影握持与竖屏单手快速勘景。界面将推流帧率、延迟监控、分辨率切换、陀螺仪回中与录制开关收纳于极简半透明状态栏，最大化保留取景视野。',
        en: 'Full-bleed mobile viewfinder HUD built for blender-cam-controller, supporting both two-handed cinema landscape framing and one-handed portrait scouting with unobtrusive telemetry, resolution switching, gyro recenter, and keyframe record triggers.',
      },
    ],
    category: 'creative-tools',
    tags: ['Mobile UI', 'HUD', 'iOS Safari', 'Blender', 'Touch Controls'],
    year: 2026,
    date: '2026-12-06',
    featured: true,
    featuredRank: 5,
    kind: 'look-study',
    accentColor: '#1c1c1c',
    monogram: 'HU',
    aspectRatio: 0.62,
    media: [
      {
        src: '/images/projects/vcam-portrait.png',
        alt: {
          zh: 'iPhone Safari 竖屏实时取景器与运镜控制 HUD',
          en: 'iPhone Safari portrait live viewfinder and camera HUD',
        },
        width: 860,
        height: 1864,
        caption: {
          zh: '竖屏模式：顶部延迟/帧率遥测、画面开关与触控运镜层',
          en: 'Portrait mode: live latency/FPS bar, stream toggle & touch controls',
        },
      },
      {
        src: '/images/projects/vcam-landscape.png',
        alt: {
          zh: 'iPhone Safari 横屏电影取景模式',
          en: 'iPhone Safari landscape cinema viewfinder',
        },
        width: 1688,
        height: 780,
        caption: {
          zh: '横屏模式：双触控摇杆 + 升降与 14–85mm 焦距竖滑杆',
          en: 'Landscape mode: dual joysticks + elevation & 14–85mm zoom rails',
        },
      },
    ],
    repoUrl: 'https://github.com/Observer-L/blender-cam-controller',
    specs: [
      { label: { zh: '所属项目', en: 'Project' }, value: { zh: 'blender-cam-controller', en: 'blender-cam-controller' }, mono: true },
      { label: { zh: '操控维度', en: 'Controls' }, value: { zh: '6-DoF 摇杆 + 陀螺仪 + 14–85mm 变焦', en: '6-DoF sticks + gyro + 14–85mm zoom' } },
      { label: { zh: '推流规格', en: 'Stream' }, value: { zh: '384p / 512p / 640p · ETag 增量', en: '384p / 512p / 640p · ETag delta' }, mono: true },
    ],
  },
  {
    id: 'look-b12-hand',
    slug: 'look-b12-hand',
    title: {
      zh: 'Look Study 01 — 模拟扫描处理器光栅浮雕',
      en: 'Look Study 01 — Analog Scan Processor Relief',
    },
    shortTitle: {
      zh: 'Scan Processor',
      en: 'Scan Processor',
    },
    subtitle: {
      zh: 'B12 模拟扫描处理器（双层叠印 + 柔雾）+ C05 高光辉光',
      en: 'B12 Analog Scan Processor (dual copies + haze) + C05 Highlight Bloom',
    },
    summary: [
      {
        zh: '基于 Rutt-Etra 模拟视频合成器原理的弯曲光栅线地形浮雕实验：利用亮度信号调制扫描线纵向位移，叠加双层叠印与柔雾辉光（B12 + C05），在浏览器 WebGL 2 中实时呈现雕塑感波形轮廓。',
        en: 'Inspired by Rutt-Etra analog video synthesizers: luminance modulates vertical raster scanline displacement with dual-copy haze and specular bloom (B12 + C05) running live in WebGL 2.',
      },
    ],
    category: 'visual-looks',
    tags: ['VHS Studio', 'B12 Scan', 'Rutt-Etra', 'WebGL 2', 'GLSL'],
    year: 2027,
    date: '2027-01-01',
    featured: true,
    featuredRank: 6,
    kind: 'look-study',
    accentColor: '#1c1c1c',
    monogram: '01',
    aspectRatio: 1.7778,
    media: [
      {
        src: '/images/projects/look-b12-hand.jpg',
        alt: {
          zh: '弯曲光栅线浮雕与辉光手部特写',
          en: 'Curved raster scanline relief and bloom hand closeup',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: '#B12+C05 模拟扫描处理器与高光辉光实时输出',
          en: '#B12+C05 Analog Scan Processor with highlight bloom',
        },
      },
    ],
    liveUrl: 'https://observer-l.github.io/vhs-studio/#B12+C05?B12.copies=2&B12.haze=1&C05.bloom=1.3&C05.radius=40',
    repoUrl: 'https://github.com/Observer-L/vhs-studio',
    specs: [
      { label: { zh: '所属工具', en: 'Engine' }, value: { zh: 'VHS Studio (WebGL 2)', en: 'VHS Studio (WebGL 2)' } },
      { label: { zh: '滤镜配方', en: 'Stack' }, value: { zh: 'B12 (copies=2, haze=1) + C05', en: 'B12 (copies=2, haze=1) + C05' }, mono: true },
      { label: { zh: '输出画幅', en: 'Frame' }, value: { zh: '1280 × 720 (16:9)', en: '1280 × 720 (16:9)' }, mono: true },
      { label: { zh: '直接打开配方', en: 'Open Preset' }, value: { zh: '在 VHS Studio 中试看', en: 'Open live preset' }, href: 'https://observer-l.github.io/vhs-studio/#B12+C05?B12.copies=2&B12.haze=1&C05.bloom=1.3&C05.radius=40' },
    ],
  },
  {
    id: 'look-vhs-tape',
    slug: 'look-vhs-tape',
    title: {
      zh: 'Look Study 02 — 模拟 VHS 磁带信号链',
      en: 'Look Study 02 — Analog VHS Signal Chain',
    },
    shortTitle: {
      zh: 'VHS Tape Look',
      en: 'VHS Tape Look',
    },
    subtitle: {
      zh: 'A01 带宽拖影 + A02 色度滞后 + A13 VHS 录像带 + C05 高光辉光',
      en: 'A01 Bandwidth Smear + A02 Chroma Delay + A13 VHS Tape + C05 Bloom',
    },
    summary: [
      {
        zh: 'VHS Studio 滤镜栈实战调色样本：通过串联水平亮度带宽衰减（A01）、色度通道水平滞后（A02）、磁迹噪点与抖动（A13）以及高光辉光（C05），在浏览器 WebGL 2 中实时还原家用录像机的信号退化质感。',
        en: 'A live VHS Studio shader stack combining horizontal luma bandwidth smear (A01), chroma phase delay (A02), magnetic head tracking noise (A13), and specular bloom (C05) rendered in real-time WebGL 2.',
      },
    ],
    category: 'visual-looks',
    tags: ['VHS Studio', 'WebGL 2', 'A13 VHS', 'Color Grading', 'Shader'],
    year: 2027,
    date: '2027-01-01',
    featured: true,
    featuredRank: 7,
    kind: 'look-study',
    accentColor: '#1c1c1c',
    monogram: '02',
    aspectRatio: 1.7778,
    media: [
      {
        src: '/images/projects/look-vhs-tape.jpg',
        alt: {
          zh: '柔和泛光、色度滞后与磁迹噪点带的 VHS 渲染帧',
          en: 'VHS render frame with soft bloom, chroma lag, and tracking noise',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: '#A01+A02+A13+C05 实时 WebGL 2 输出静帧',
          en: 'Real-time WebGL 2 frame from #A01+A02+A13+C05',
        },
      },
    ],
    liveUrl: 'https://observer-l.github.io/vhs-studio/#A01+A02+A13+C05?A01.soft=1.5&A13.tape=0.6&A13.track=0.25&C05.radius=32&footage=socket',
    repoUrl: 'https://github.com/Observer-L/vhs-studio',
    specs: [
      { label: { zh: '所属工具', en: 'Engine' }, value: { zh: 'VHS Studio (WebGL 2)', en: 'VHS Studio (WebGL 2)' } },
      { label: { zh: '滤镜配方', en: 'Stack' }, value: { zh: 'A01 + A02 + A13 + C05', en: 'A01 + A02 + A13 + C05' }, mono: true },
      { label: { zh: '输出画幅', en: 'Frame' }, value: { zh: '1280 × 720 (16:9)', en: '1280 × 720 (16:9)' }, mono: true },
      { label: { zh: '直接打开配方', en: 'Open Preset' }, value: { zh: '在 VHS Studio 中试看', en: 'Open live preset' }, href: 'https://observer-l.github.io/vhs-studio/#A01+A02+A13+C05?A01.soft=1.5&A13.tape=0.6&A13.track=0.25&C05.radius=32&footage=socket' },
    ],
  },
  {
    id: 'vcam-japanese-kitchen',
    slug: 'vcam-japanese-kitchen',
    title: {
      zh: '日式厨房与餐厅白模预演场景',
      en: 'Japanese Kitchen Whitebox Pre-Viz Scene',
    },
    shortTitle: {
      zh: 'Kitchen Whitebox',
      en: 'Kitchen Whitebox',
    },
    subtitle: {
      zh: 'Blender 5.x 程序化构建的三机位白模空间（附粉/蓝双人参考人偶）',
      en: 'Procedurally built Blender 5.x whitebox space with 3 camera rigs & dual mannequins',
    },
    summary: [
      {
        zh: '使用 Python bpy 脚本程序化生成的日式厨房与餐厅白模场景，包含建筑门窗、外部阳台、橱柜餐桌、红酒杯、蛋糕与粉/蓝双色人偶，预设主机位、餐桌特写与阳台外景三组摄像机，专用于虚拟运镜测试与 AI 视频白模预演。',
        en: 'Procedurally generated via Blender Python (bpy) with architectural shells, balcony, kitchen counters, tableware, and color-coded pink/blue mannequins across three pre-rigged camera setups for virtual camera blocking and AI video pre-viz.',
      },
    ],
    category: 'ai-film',
    tags: ['Blender 5.x', 'bpy', 'Pre-Viz', 'Whitebox', '3D Blocking'],
    year: 2026,
    date: '2026-12-06',
    featured: true,
    featuredRank: 8,
    kind: 'look-study',
    accentColor: '#1c1c1c',
    monogram: 'KW',
    aspectRatio: 1.7778,
    media: [
      {
        src: '/images/projects/vcam-kitchen-camera.png',
        alt: {
          zh: '日式厨房白模室内主视角 Camera_Main',
          en: 'Japanese kitchen whitebox interior Camera_Main render',
        },
        width: 960,
        height: 540,
        caption: {
          zh: 'Camera_Main — 室内广角全景调度视角',
          en: 'Camera_Main — wide interior blocking shot',
        },
      },
      {
        src: '/images/projects/vcam-kitchen-dining.png',
        alt: {
          zh: '餐桌与粉蓝双人白模特写 Camera_Closeup_Dining',
          en: 'Dining table and pink/blue mannequin closeup',
        },
        width: 960,
        height: 540,
        caption: {
          zh: 'Camera_Closeup_Dining — 餐桌互动与人物轴线特写',
          en: 'Camera_Closeup_Dining — dialogue axis & table props',
        },
      },
      {
        src: '/images/projects/vcam-kitchen-balcony.png',
        alt: {
          zh: '外部阳台透视机位 Camera_Balcony',
          en: 'Exterior balcony camera framing through sliding glass',
        },
        width: 960,
        height: 540,
        caption: {
          zh: 'Camera_Balcony — 外部阳台框景构图',
          en: 'Camera_Balcony — exterior framed through balcony glass',
        },
      },
    ],
    repoUrl: 'https://github.com/Observer-L/blender-cam-controller',
    specs: [
      { label: { zh: '构建方式', en: 'Built With' }, value: { zh: 'build_kitchen_scene.py (Blender bpy)', en: 'build_kitchen_scene.py (Blender bpy)' }, mono: true },
      { label: { zh: '预设机位', en: 'Cameras' }, value: { zh: 'Camera_Main · Dining · Balcony', en: 'Camera_Main · Dining · Balcony' }, mono: true },
      { label: { zh: '用途', en: 'Purpose' }, value: { zh: '虚拟摄影机运镜与 AI 视频白模参考', en: 'VCam blocking & AI video pre-viz' } },
    ],
  },
  {
    id: 'look-b14-studio',
    slug: 'look-b14-studio',
    title: {
      zh: 'Look Study 03 — 过载演播室视频链路',
      en: 'Look Study 03 — Overdriven Studio Video Chain',
    },
    shortTitle: {
      zh: 'Studio Chain B14',
      en: 'Studio Chain B14',
    },
    subtitle: {
      zh: 'B14 过载演播室模拟信号链路 · 粉蓝剪影与水平扫描拖尾',
      en: 'B14 Overdriven Studio Chain — magenta-cyan silhouette & scanline trails',
    },
    summary: [
      {
        zh: '模拟高增益过载演播室摄像机与视频切换台链路产生的色相反转、暗部粉蓝分离与高亮扫描拖尾，自带浓郁的 80 年代模拟广播合成美学。',
        en: 'Simulates an overdriven 1980s broadcast camera and switcher chain producing magenta-cyan luminance separation and trailing phosphor highlights.',
      },
    ],
    category: 'visual-looks',
    tags: ['VHS Studio', 'B14 Studio', 'Broadcast', 'Analog Synth'],
    year: 2027,
    date: '2027-01-01',
    featured: true,
    featuredRank: 9,
    kind: 'look-study',
    accentColor: '#1c1c1c',
    monogram: '03',
    aspectRatio: 1.7778,
    media: [
      {
        src: '/images/projects/look-b14.jpg',
        alt: {
          zh: '过载粉蓝剪影与扫描拖尾渲染帧',
          en: 'Overdriven magenta-cyan silhouette with scanline trail',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: '#B14?state=pinklit 过载演播室视频链路',
          en: '#B14?state=pinklit overdriven studio broadcast chain',
        },
      },
    ],
    liveUrl: 'https://observer-l.github.io/vhs-studio/#B14?state=pinklit',
    repoUrl: 'https://github.com/Observer-L/vhs-studio',
    specs: [
      { label: { zh: '所属工具', en: 'Engine' }, value: { zh: 'VHS Studio (WebGL 2)', en: 'VHS Studio (WebGL 2)' } },
      { label: { zh: '滤镜配方', en: 'Stack' }, value: { zh: 'B14 (state=pinklit)', en: 'B14 (state=pinklit)' }, mono: true },
      { label: { zh: '直接打开配方', en: 'Open Preset' }, value: { zh: '在 VHS Studio 中试看', en: 'Open live preset' }, href: 'https://observer-l.github.io/vhs-studio/#B14?state=pinklit' },
    ],
  },
  {
    id: 'look-tape-on-a-grille',
    slug: 'look-tape-on-a-grille',
    title: {
      zh: 'Look Study 04 — 特丽珑光栅管上的 VHS 翻录',
      en: 'Look Study 04 — VHS Tape on Aperture Grille CRT',
    },
    shortTitle: {
      zh: 'Trinitron Grille',
      en: 'Trinitron Grille',
    },
    subtitle: {
      zh: 'A13 VHS 录像带 + E02 特丽珑孔栅显像管 + C05 高光辉光',
      en: 'A13 VHS Tape + E02 Aperture Grille CRT + C05 Highlight Bloom',
    },
    summary: [
      {
        zh: '将磨损 VHS 磁带信号送入索尼特丽珑（Trinitron）孔栅显像管物理模型（E02），还原 RGB 荧光条纹理、屏幕玻璃微反射与柔和光晕，呈现近距离翻拍老电视的真实光学层次。',
        en: 'Routes worn VHS magnetic tape signal directly into an Aperture Grille Trinitron phosphor tube model (E02), capturing subpixel RGB phosphor strips, tube curvature, and soft bloom.',
      },
    ],
    category: 'visual-looks',
    tags: ['VHS Studio', 'Trinitron CRT', 'Aperture Grille', 'WebGL 2'],
    year: 2026,
    date: '2026-12-05',
    featured: false,
    kind: 'look-study',
    accentColor: '#1c1c1c',
    monogram: '04',
    aspectRatio: 1.7778,
    media: [
      {
        src: '/images/projects/look-tape-on-a-grille.jpg',
        alt: {
          zh: '特丽珑孔栅显像管上的 VHS 翻录画面',
          en: 'VHS tape playback rendered through an Aperture Grille CRT monitor',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: '#A13+E02+C05 特丽珑孔栅显像管翻拍质感',
          en: '#A13+E02+C05 Trinitron aperture grille monitor study',
        },
      },
    ],
    liveUrl: 'https://observer-l.github.io/vhs-studio/#A13+E02+C05?A13.tape=0.5&A13.track=0.25&E02.closer=0.03&E02.scale=1.5&E02.depth=1.3&C05.bloom=1&C05.radius=30&footage=wait',
    repoUrl: 'https://github.com/Observer-L/vhs-studio',
    specs: [
      { label: { zh: '所属工具', en: 'Engine' }, value: { zh: 'VHS Studio (WebGL 2)', en: 'VHS Studio (WebGL 2)' } },
      { label: { zh: '滤镜配方', en: 'Stack' }, value: { zh: 'A13 + E02 + C05', en: 'A13 + E02 + C05' }, mono: true },
      { label: { zh: '直接打开配方', en: 'Open Preset' }, value: { zh: '在 VHS Studio 中试看', en: 'Open live preset' }, href: 'https://observer-l.github.io/vhs-studio/#A13+E02+C05?A13.tape=0.5&A13.track=0.25&E02.closer=0.03&E02.scale=1.5&E02.depth=1.3&C05.bloom=1&C05.radius=30&footage=wait' },
    ],
  },
  {
    id: 'look-amber-halftone',
    slug: 'look-amber-halftone',
    title: {
      zh: 'Look Study 05 — 琥珀单色监视器与显像管网点',
      en: 'Look Study 05 — Amber Monochrome CRT Halftone',
    },
    shortTitle: {
      zh: 'Amber Halftone',
      en: 'Amber Halftone',
    },
    subtitle: {
      zh: 'B07 显像管半调网点 + E05 琥珀单色监视器 + C05 高光辉光',
      en: 'B07 CRT Halftone + E05 Amber Monochrome Monitor + C05 Bloom',
    },
    summary: [
      {
        zh: '模拟早期琥珀色荧光粉单色工业监视器与光学半调网点叠加的实验画面，突出明暗对比与高光磷光晕散，适用于科幻标题与片头视觉预演。',
        en: 'Emulates vintage amber-phosphor industrial monochrome monitors paired with optical halftone dot cells and phosphor highlight bloom.',
      },
    ],
    category: 'visual-looks',
    tags: ['VHS Studio', 'Amber CRT', 'Halftone', 'GLSL'],
    year: 2026,
    date: '2026-12-05',
    featured: false,
    kind: 'look-study',
    accentColor: '#1c1c1c',
    monogram: '05',
    aspectRatio: 1.7778,
    media: [
      {
        src: '/images/projects/look-amber-halftone.jpg',
        alt: {
          zh: '琥珀单色监视器上的显像管半调网点效果',
          en: 'Amber monochrome monitor halftone shader still',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: '#B07+E05+C05 琥珀单色荧光粉网点渲染',
          en: '#B07+E05+C05 amber phosphor halftone render',
        },
      },
    ],
    liveUrl: 'https://observer-l.github.io/vhs-studio/#B07+E05+C05?B07.cell=6&B07.gain=1.5&E05.colour=amber&E05.closer=0&E05.scale=1.5&C05.radius=30&footage=chin',
    repoUrl: 'https://github.com/Observer-L/vhs-studio',
    specs: [
      { label: { zh: '所属工具', en: 'Engine' }, value: { zh: 'VHS Studio (WebGL 2)', en: 'VHS Studio (WebGL 2)' } },
      { label: { zh: '滤镜配方', en: 'Stack' }, value: { zh: 'B07 + E05 (amber) + C05', en: 'B07 + E05 (amber) + C05' }, mono: true },
      { label: { zh: '直接打开配方', en: 'Open Preset' }, value: { zh: '在 VHS Studio 中试看', en: 'Open live preset' }, href: 'https://observer-l.github.io/vhs-studio/#B07+E05+C05?B07.cell=6&B07.gain=1.5&E05.colour=amber&E05.closer=0&E05.scale=1.5&C05.radius=30&footage=chin' },
    ],
  },
  {
    id: 'look-b12-profile',
    slug: 'look-b12-profile',
    title: {
      zh: 'Look Study 06 — 竖直光栅线人像轮廓',
      en: 'Look Study 06 — Vertical Scanline Contour Portrait',
    },
    shortTitle: {
      zh: 'Scanline Profile',
      en: 'Scanline Profile',
    },
    subtitle: {
      zh: 'B12 模拟扫描处理器 · 纯粹单色等高光栅线勾勒人像侧脸',
      en: 'B12 Analog Scan Processor — crisp vertical raster displacement portrait',
    },
    summary: [
      {
        zh: '剥离色彩干扰后仅保留模拟示波扫描线的人像侧影研究：画面随明暗梯度连续弯曲成密集线条地形，展现极简而克制的模拟视频艺术质感。',
        en: 'Strips away color to study pure oscilloscope-style scanline displacement across a human profile—turning tonal luminance into sculptural line topography.',
      },
    ],
    category: 'visual-looks',
    tags: ['VHS Studio', 'B12 Scan', 'Oscilloscope', 'Monochrome'],
    year: 2026,
    date: '2026-12-05',
    featured: false,
    kind: 'look-study',
    accentColor: '#1c1c1c',
    monogram: '06',
    aspectRatio: 1.7778,
    media: [
      {
        src: '/images/projects/look-b12-profile.jpg',
        alt: {
          zh: '弯曲竖直光栅线勾勒的侧脸',
          en: 'Curved vertical scanlines tracing a silhouette profile',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: '#B12?footage=m-profile 模拟扫描处理器人像轮廓',
          en: '#B12?footage=m-profile vertical scanline portrait',
        },
      },
    ],
    liveUrl: 'https://observer-l.github.io/vhs-studio/#B12?footage=m-profile',
    repoUrl: 'https://github.com/Observer-L/vhs-studio',
    specs: [
      { label: { zh: '所属工具', en: 'Engine' }, value: { zh: 'VHS Studio (WebGL 2)', en: 'VHS Studio (WebGL 2)' } },
      { label: { zh: '滤镜配方', en: 'Stack' }, value: { zh: 'B12 (footage=m-profile)', en: 'B12 (footage=m-profile)' }, mono: true },
      { label: { zh: '直接打开配方', en: 'Open Preset' }, value: { zh: '在 VHS Studio 中试看', en: 'Open live preset' }, href: 'https://observer-l.github.io/vhs-studio/#B12?footage=m-profile' },
    ],
  },
  {
    id: 'look-worn-tape',
    slug: 'look-worn-tape',
    title: {
      zh: 'Look Study 07 — 重度磨损磁带与失锁雪花带',
      en: 'Look Study 07 — Heavily Worn Tape & Tracking Dropouts',
    },
    shortTitle: {
      zh: 'Worn VHS Tape',
      en: 'Worn VHS Tape',
    },
    subtitle: {
      zh: 'A02 极端色度偏移 + A13 满载磁带磨损与磁头失锁噪点',
      en: 'A02 Heavy Chroma Shift + A13 Worn Magnetic Tape & Head Dropout Band',
    },
    summary: [
      {
        zh: '将色度滞后（chroma=12）与磁带磨损、磁头失锁推至极限的模拟故障视觉样本，呈现真实 VHS 多次翻录后的色彩分离与底部雪花撕裂。',
        en: 'Pushes chroma delay (chroma=12), magnetic wear, and tracking error to their analog extremes—reproducing multi-generation VHS color bleed and head-switch snow.',
      },
    ],
    category: 'visual-looks',
    tags: ['VHS Studio', 'Glitch', 'Analog Signal', 'WebGL 2'],
    year: 2026,
    date: '2026-12-05',
    featured: false,
    kind: 'look-study',
    accentColor: '#1c1c1c',
    monogram: '07',
    aspectRatio: 1.7778,
    media: [
      {
        src: '/images/projects/look-worn-tape.jpg',
        alt: {
          zh: '重度磨损磁带与大面积雪花失锁带渲染帧',
          en: 'Heavily worn VHS tape with tracking snow band',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: '#A02+A13 极端磁带磨损与色度错位',
          en: '#A02+A13 extreme magnetic wear and chroma displacement',
        },
      },
    ],
    liveUrl: 'https://observer-l.github.io/vhs-studio/#A02+A13?A02.chroma=12&A13.tape=1&A13.track=1&footage=visor',
    repoUrl: 'https://github.com/Observer-L/vhs-studio',
    specs: [
      { label: { zh: '所属工具', en: 'Engine' }, value: { zh: 'VHS Studio (WebGL 2)', en: 'VHS Studio (WebGL 2)' } },
      { label: { zh: '滤镜配方', en: 'Stack' }, value: { zh: 'A02 (chroma=12) + A13 (track=1)', en: 'A02 (chroma=12) + A13 (track=1)' }, mono: true },
      { label: { zh: '直接打开配方', en: 'Open Preset' }, value: { zh: '在 VHS Studio 中试看', en: 'Open live preset' }, href: 'https://observer-l.github.io/vhs-studio/#A02+A13?A02.chroma=12&A13.tape=1&A13.track=1&footage=visor' },
    ],
  },
  {
    id: 'look-thermal',
    slug: 'look-thermal',
    title: {
      zh: 'Look Study 08 — 深邃扫描线热成像相机',
      en: 'Look Study 08 — Deep Scanline Thermal Camera',
    },
    shortTitle: {
      zh: 'Thermal CRT',
      en: 'Thermal CRT',
    },
    subtitle: {
      zh: 'B09 热成像伪彩 + E04 深邃扫描线 + C05 高光辉光',
      en: 'B09 Thermal False-Color + E04 Deep Scanlines + C05 Bloom',
    },
    summary: [
      {
        zh: '基于亮度热图映射与高反差阴极射线扫描线构成的红外热成像仪视觉研究，结合线性高光溢出营造强烈的模拟仪器监视感。',
        en: 'False-color thermal luminance mapping combined with deep CRT scanlines and highlight bloom for an analog instrumentation aesthetic.',
      },
    ],
    category: 'visual-looks',
    tags: ['VHS Studio', 'Thermal', 'CRT Scanlines', 'GLSL'],
    year: 2026,
    date: '2026-12-05',
    featured: false,
    kind: 'look-study',
    accentColor: '#1c1c1c',
    monogram: '08',
    aspectRatio: 1.7778,
    media: [
      {
        src: '/images/projects/look-thermal.jpg',
        alt: {
          zh: '深邃扫描线上的热成像火焰画面',
          en: 'Thermal false-color render on deep scanlines',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: '#B09+E04+C05 热成像相机与深邃扫描线',
          en: '#B09+E04+C05 thermal camera with deep scanlines',
        },
      },
    ],
    liveUrl: 'https://observer-l.github.io/vhs-studio/#B09+E04+C05?B09.gain=0.9&E04.closer=0&E04.scale=1.5&E04.depth=1.3&footage=burst',
    repoUrl: 'https://github.com/Observer-L/vhs-studio',
    specs: [
      { label: { zh: '所属工具', en: 'Engine' }, value: { zh: 'VHS Studio (WebGL 2)', en: 'VHS Studio (WebGL 2)' } },
      { label: { zh: '滤镜配方', en: 'Stack' }, value: { zh: 'B09 + E04 + C05', en: 'B09 + E04 + C05' }, mono: true },
      { label: { zh: '直接打开配方', en: 'Open Preset' }, value: { zh: '在 VHS Studio 中试看', en: 'Open live preset' }, href: 'https://observer-l.github.io/vhs-studio/#B09+E04+C05?B09.gain=0.9&E04.closer=0&E04.scale=1.5&E04.depth=1.3&footage=burst' },
    ],
  },
  {
    id: 'look-green-monitor',
    slug: 'look-green-monitor',
    title: {
      zh: 'Look Study 09 — 绿屏单色 CRT 监视器',
      en: 'Look Study 09 — Green Phosphor CRT Monitor',
    },
    shortTitle: {
      zh: 'Green Monitor',
      en: 'Green Monitor',
    },
    subtitle: {
      zh: 'E05 P31 绿屏单色监视器 + C05 高光辉光',
      en: 'E05 P31 Green Monochrome Monitor + C05 Highlight Bloom',
    },
    summary: [
      {
        zh: '复刻经典 P31 绿色荧光粉终端监视器的细腻扫描线与暗室辉光衰减，突出人物肢体轮廓与柔和过渡层次。',
        en: 'Recreates P31 green-phosphor terminal monitor scanlines and dark-room halation bloom with crisp silhouette contrast.',
      },
    ],
    category: 'visual-looks',
    tags: ['VHS Studio', 'Monochrome CRT', 'P31 Phosphor', 'WebGL 2'],
    year: 2026,
    date: '2026-12-05',
    featured: false,
    kind: 'look-study',
    accentColor: '#1c1c1c',
    monogram: '09',
    aspectRatio: 1.7778,
    media: [
      {
        src: '/images/projects/look-green-monitor.jpg',
        alt: {
          zh: '绿屏单色监视器上即将相触的双手',
          en: 'Hands reaching on a green monochrome CRT monitor',
        },
        width: 1280,
        height: 720,
        caption: {
          zh: '#E05+C05 绿屏单色监视器实时输出',
          en: '#E05+C05 green monochrome monitor WebGL render',
        },
      },
    ],
    liveUrl: 'https://observer-l.github.io/vhs-studio/#E05+C05?E05.closer=0&C05.bloom=1.2&C05.radius=36&footage=m-hands',
    repoUrl: 'https://github.com/Observer-L/vhs-studio',
    specs: [
      { label: { zh: '所属工具', en: 'Engine' }, value: { zh: 'VHS Studio (WebGL 2)', en: 'VHS Studio (WebGL 2)' } },
      { label: { zh: '滤镜配方', en: 'Stack' }, value: { zh: 'E05 (green) + C05', en: 'E05 (green) + C05' }, mono: true },
      { label: { zh: '直接打开配方', en: 'Open Preset' }, value: { zh: '在 VHS Studio 中试看', en: 'Open live preset' }, href: 'https://observer-l.github.io/vhs-studio/#E05+C05?E05.closer=0&C05.bloom=1.2&C05.radius=36&footage=m-hands' },
    ],
  },
];
