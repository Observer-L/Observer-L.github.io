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
        zh: '全流程 100% 本地渲染不上传服务器，支持实时分屏对比（Wipe / B 键）、50 步撤销重做、5 种 Web Audio 合成磁带环境音与多轨离线混流导出，并附带 Electron 桌面端与 15 接口 MCP Agent 控制服务。',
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
      zh: '面向 Seedance 2.0/2.5/2.6（即梦）的主导演与 Blender 白模预演双 Skill 套件',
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
    featuredRank: 6,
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
];
