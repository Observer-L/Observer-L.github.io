export type Locale = 'zh' | 'en';

export interface LocalizedText {
  zh: string;
  en: string;
}

export type ViewId = 'showcase' | 'tools' | 'archive' | 'skills' | 'writing' | 'info';

export type CategoryId =
  | 'all'
  | 'creative-tools'
  | 'ai-film'
  | 'visual-looks'
  | 'web-apps'
  | 'data-viz';

export type SortId = 'recent' | 'featured' | 'popular';

export interface MediaAsset {
  src: string;
  alt: LocalizedText;
  width: number;
  height: number;
  caption?: LocalizedText;
}

export interface SpecRow {
  label: LocalizedText;
  value: LocalizedText;
  href?: string;
  mono?: boolean;
}

export interface WorkItem {
  id: string;
  slug: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText[];
  category: Exclude<CategoryId, 'all'>;
  tags: string[];
  year: number;
  date: string;
  featured: boolean;
  featuredRank?: number;
  stars?: number;
  badge?: 'new' | 'live';
  kind: 'project' | 'look-study' | 'archive';
  accentColor: string;
  monogram: string;
  aspectRatio: number;
  media: MediaAsset[];
  liveUrl?: string;
  repoUrl?: string;
  installCmd?: string;
  specs: SpecRow[];
}

export interface ToolItem {
  id: string;
  workSlug: string;
  title: LocalizedText;
  category: LocalizedText;
  summary: LocalizedText;
  coverSrc: string;
  monogram: string;
  badge?: 'new' | 'live';
  commandLabel: LocalizedText;
  command: string;
  liveUrl?: string;
  repoUrl: string;
  tags: string[];
}

export type SkillGroupId = 'ai-film' | '3d-previz' | 'mcp';

export interface SkillGroup {
  id: SkillGroupId;
  label: LocalizedText;
  unit: {
    singular: LocalizedText;
    plural: LocalizedText;
  };
}

export interface SkillItem {
  id: string;
  slug: string;
  group: SkillGroupId;
  displayName: string;
  description: LocalizedText;
  avatarSrc: string;
  href: string;
  repoUrl: string;
  metaLabel: string;
  installCmd: string;
  installLabel?: LocalizedText;
  installAriaLabel?: LocalizedText;
}

export type EssayGroupId = 'ai-tech' | 'design-systems' | 'digital-society';

export interface EssayItem {
  id: string;
  slug: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  date: string;
  year: number;
  group: EssayGroupId;
  excerpt: LocalizedText;
  readMinutes: number;
  paragraphs: string[];
  coverSrc?: string;
}

export interface NowWidgetItem {
  id: string;
  label: LocalizedText;
  meta: string;
  href?: string;
  workSlug?: string;
  view?: ViewId;
}

export interface SocialLink {
  id: string;
  label: string;
  displayValue: string;
  href: string;
  external?: boolean;
}

export interface ProfileData {
  handle: string;
  displayName: LocalizedText;
  role: LocalizedText;
  siteUrl: string;
  avatarUrl: string;
  legacyPortraitSrc: string;
  shortBio: LocalizedText;
  extendedBio: LocalizedText[];
  statusLabel: LocalizedText;
  mottos: {
    primary: string;
    secondary: string;
    easterEgg: string;
  };
  stats: {
    publicRepos: number;
    topRepoStars: number;
    activeSince: number;
  };
  nowItems: NowWidgetItem[];
  links: SocialLink[];
  email: string;
  legacyArchiveNote: LocalizedText;
}
