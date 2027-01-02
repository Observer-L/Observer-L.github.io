import type { SkillGroup, SkillItem } from '../types/portfolio';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-film',
    label: {
      zh: 'AI 影视',
      en: 'AI Filmmaking',
    },
    unit: {
      singular: { zh: '个 Skill', en: 'skill' },
      plural: { zh: '个 Skills', en: 'skills' },
    },
  },
  {
    id: '3d-previz',
    label: {
      zh: '3D 预演',
      en: '3D Pre-Viz',
    },
    unit: {
      singular: { zh: '个 Skill', en: 'skill' },
      plural: { zh: '个 Skills', en: 'skills' },
    },
  },
  {
    id: 'mcp',
    label: {
      zh: 'MCP 与集成',
      en: 'MCP & Integrations',
    },
    unit: {
      singular: { zh: '个服务', en: 'server' },
      plural: { zh: '个服务', en: 'servers' },
    },
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'sd-director',
    slug: 'sd-director',
    group: 'ai-film',
    displayName: 'Observer-L/sd-director',
    description: {
      zh: '面向 Seedance 2.0/2.5/2.6（即梦）的全能视频提示词导演 Skill：结构化分镜、设备光学与 POV、布光及导演美学配方。',
      en: 'All-in-one video prompt director skill for Seedance 2.0/2.5/2.6 (Dreamina): structured storyboards, camera/POV optics, lighting & auteur aesthetics.',
    },
    avatarSrc: '/images/avatar.jpg',
    href: 'https://github.com/Observer-L/SD-Director/blob/main/skills/sd-director/SKILL.md',
    repoUrl: 'https://github.com/Observer-L/SD-Director',
    metaLabel: 'SKILL.md',
    installCmd: 'npx skills add Observer-L/SD-Director --skill sd-director',
    installAriaLabel: {
      zh: '复制 Observer-L/sd-director 安装命令',
      en: 'Copy install command for Observer-L/sd-director',
    },
  },
  {
    id: 'sd-white-model',
    slug: 'sd-white-model',
    group: '3d-previz',
    displayName: 'Observer-L/sd-white-model',
    description: {
      zh: '驱动本地无头 Blender（bpy）程序化生成带朝向标识与分色人偶的 3D 白模预演 MP4，用作即梦 @视频1 运镜动作母版。',
      en: 'Headless Blender (bpy) 3D blocky mannequin pre-viz MP4 generator with height/color controls and smooth camera paths for Seedance @视频1 transfer.',
    },
    avatarSrc: '/images/avatar.jpg',
    href: 'https://github.com/Observer-L/SD-Director/blob/main/skills/sd-white-model/SKILL.md',
    repoUrl: 'https://github.com/Observer-L/SD-Director',
    metaLabel: 'SKILL.md',
    installCmd: 'npx skills add Observer-L/SD-Director --skill sd-white-model',
    installAriaLabel: {
      zh: '复制 Observer-L/sd-white-model 安装命令',
      en: 'Copy install command for Observer-L/sd-white-model',
    },
  },
  {
    id: 'vhs-studio-mcp',
    slug: 'vhs-studio-mcp',
    group: 'mcp',
    displayName: 'Observer-L/vhs-studio-mcp',
    description: {
      zh: 'VHS Studio 零依赖 stdio MCP Server（15 接口）：让 AI Agent 直接操控本地桌面端滤镜栈、预设、LUT、抓帧与 MP4 导出。',
      en: 'Zero-dependency stdio MCP server (15 tools) letting AI agents drive VHS Studio desktop filter stacks, presets, 3D LUTs, still capture & MP4 export.',
    },
    avatarSrc: '/images/avatar.jpg',
    href: 'https://github.com/Observer-L/vhs-studio/blob/main/docs/desktop-mcp.md',
    repoUrl: 'https://github.com/Observer-L/vhs-studio',
    metaLabel: '15 tools',
    installCmd: 'node /path/to/vhs-studio/desktop/mcp-server.mjs',
    installLabel: {
      zh: '命令',
      en: 'Command',
    },
    installAriaLabel: {
      zh: '复制 VHS Studio MCP 启动命令',
      en: 'Copy VHS Studio MCP server command',
    },
  },
];
