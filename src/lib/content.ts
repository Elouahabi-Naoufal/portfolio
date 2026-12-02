import { isCategory, type ProjectCategory } from "./site";

/**
 * Single content layer for the whole site.
 *
 * PocketBase is the only source of truth. There is no bundled snapshot and no
 * default content: if a collection is unreachable the request fails, so what is
 * rendered is always what the CMS holds.
 */

export type ApproachStep = { title: string; body: string };

export type Profile = {
  name: string;
  title: string;
  tagline: string;
  availability: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  summary: string;
  softSkills: string[];
  /** Optional portrait URL; left empty until the owner uploads one. */
  photo?: string;
  /** SEO metadata for the portrait, editable in PocketBase. */
  photoAlt: string;
  photoTitle: string;
  photoCaption: string;
  /** Editable about / contact copy. */
  workPreference: string;
  currently: string;
  portraitBadge: string;
  studyLabel: string;
  focus: string;
  aboutQuote: string;
  contactIntro: string;
  responseTime: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  current: boolean;
  order: number;
};

export type SkillGroup = { category: string; items: string[]; order: number };

export type Education = {
  school: string;
  degree: string;
  period: string;
  details: string;
  order: number;
};

export type Certification = { name: string; issuer: string; year: string; order: number };

export type Language = { name: string; level: string; order: number };

export type Project = {
  slug: string;
  num: string;
  title: string;
  org: string;
  summary: string;
  context: string;
  category: ProjectCategory;
  tags: string[];
  stack: string[];
  cover: string;
  featured: boolean;
  github: string;
  coverImage?: string;
  approach: ApproachStep[];
  description: string;
  architecture: string;
  features: string[];
  metrics: string[];
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  category: string;
  readingTime: string;
  featured: boolean;
  publishedAt: string;
  seoTitle: string;
  seoDescription: string;
  projectSlug: string;
  coverImage?: string;
};

export type CvFiles = { en?: string; fr?: string };

/** Colour tokens editable from the `settings` collection. */
export type ThemeColors = {
  primary: string;
  accent: string;
  bg: string;
  fg: string;
  muted: string;
  surface: string;
  border: string;
};

export type Settings = {
  siteName: string;
  siteTagline: string;
  seoTitle: string;
  seoDescription: string;
  footerNote: string;
  copyright: string;
  themeDefault: "system" | "light" | "dark";
  logo?: string;
  favicon?: string;
  ogImage?: string;
  light: ThemeColors;
  dark: ThemeColors;
};

export type NavItem = {
  id: string;
  area: "header" | "footer";
  group: string;
  label: string;
  href: string;
  order: number;
  visible: boolean;
  variant: "link" | "button";
  external: boolean;
};

export type Page = {
  key: string;
  path: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  body: string;
  seoTitle: string;
  seoDescription: string;
  ogImage?: string;
  published: boolean;
};

export type SectionItem = {
  group?: string;
  title?: string;
  text?: string;
  label?: string;
  value?: string;
  href?: string;
  src?: string;
  alt?: string;
};

/** `builtin` renders the component registered for `key`; other types render a content block. */
export type SectionType =
  | "builtin"
  | "text"
  | "quote"
  | "stats"
  | "gallery"
  | "cta"
  | "list";

/** One editable section of a page: copy, order, visibility and optional items. */
export type Section = {
  id: string;
  page: string;
  key: string;
  type: SectionType;
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  items: SectionItem[];
  order: number;
  visible: boolean;
  published: boolean;
};

const DEFAULT_PB_URL = "https://pb.naoufalelouahabi.com";

export function pocketBaseUrl(): string {
  const runtime = typeof process !== "undefined" ? process.env?.["VITE_POCKETBASE_URL"] : undefined;
  const build = import.meta.env?.["VITE_POCKETBASE_URL"] as string | undefined;
  return (runtime || build || DEFAULT_PB_URL).replace(/\/+$/, "");
}

type PbRecord = Record<string, unknown> & { id: string };

async function list(collection: string, query: string): Promise<PbRecord[]> {
  const url = `${pocketBaseUrl()}/api/collections/${collection}/records?${query}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`${collection}: HTTP ${res.status}`);
  const body = (await res.json()) as { items?: PbRecord[] };
  return body.items ?? [];
}

function fileUrl(collection: string, record: PbRecord, field: unknown): string | undefined {
  if (typeof field !== "string" || !field) return undefined;
  if (/^https?:\/\//.test(field)) return field;
  return `${pocketBaseUrl()}/api/files/${collection}/${record.id}/${field}`;
}

const str = (v: unknown): string => (typeof v === "string" ? v : "");
const num = (v: unknown): number => (typeof v === "number" ? v : Number(v) || 0);
const arr = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

function toProfile(r: PbRecord): Profile {
  const photo = fileUrl("profile", r, r["photo"]);
  return {
    name: str(r["name"]),
    title: str(r["title"]),
    tagline: str(r["tagline"]),
    availability: str(r["availability"]),
    location: str(r["location"]),
    email: str(r["email"]),
    github: str(r["github"]),
    linkedin: str(r["linkedin"]),
    summary: str(r["summary"]),
    softSkills: arr(r["softSkills"]),
    ...(photo ? { photo } : {}),
    photoAlt: str(r["photoAlt"]),
    photoTitle: str(r["photoTitle"]),
    photoCaption: str(r["photoCaption"]),
    workPreference: str(r["workPreference"]),
    currently: str(r["currently"]),
    portraitBadge: str(r["portraitBadge"]),
    studyLabel: str(r["studyLabel"]),
    focus: str(r["focus"]),
    aboutQuote: str(r["aboutQuote"]),
    contactIntro: str(r["contactIntro"]),
    responseTime: str(r["responseTime"]),
  };
}

const toExperience = (r: PbRecord): Experience => ({
  company: str(r["company"]),
  role: str(r["role"]),
  period: str(r["period"]),
  location: str(r["location"]),
  bullets: arr(r["bullets"]),
  current: r["current"] === true,
  order: num(r["order"]),
});

const toSkill = (r: PbRecord): SkillGroup => ({
  category: str(r["category"]),
  items: arr(r["items"]),
  order: num(r["order"]),
});

const toEducation = (r: PbRecord): Education => ({
  school: str(r["school"]),
  degree: str(r["degree"]),
  period: str(r["period"]),
  details: str(r["details"]),
  order: num(r["order"]),
});

const toCertification = (r: PbRecord): Certification => ({
  name: str(r["name"]),
  issuer: str(r["issuer"]),
  year: str(r["year"]),
  order: num(r["order"]),
});

const toLanguage = (r: PbRecord): Language => ({
  name: str(r["name"]),
  level: str(r["level"]),
  order: num(r["order"]),
});

function toProject(r: PbRecord): Project {
  const coverImage = fileUrl("projects", r, r["coverImage"]);
  const category = r["category"];
  return {
    slug: str(r["slug"]),
    num: str(r["num"]),
    title: str(r["title"]),
    org: str(r["org"]),
    summary: str(r["summary"]),
    context: str(r["context"]),
    category: isCategory(category) ? category : "Data Engineering",
    tags: arr(r["tags"]),
    stack: arr(r["stack"]),
    cover: str(r["cover"]),
    featured: r["featured"] === true,
    github: str(r["github"]),
    ...(coverImage ? { coverImage } : {}),
    approach: Array.isArray(r["approach"])
      ? (r["approach"] as ApproachStep[]).filter(
          (s) => s && typeof s.title === "string" && typeof s.body === "string",
        )
      : [],
    description: str(r["description"]),
    architecture: str(r["architecture"]),
    features: arr(r["features"]),
    metrics: arr(r["metrics"]),
  };
}

function toArticle(r: PbRecord): Article {
  const coverImage = fileUrl("articles", r, r["coverImage"]);
  return {
    slug: str(r["slug"]),
    title: str(r["title"]),
    excerpt: str(r["excerpt"]),
    content: str(r["content"]),
    tags: arr(r["tags"]),
    category: str(r["category"]),
    readingTime: str(r["readingTime"]),
    featured: r["featured"] === true,
    publishedAt: str(r["publishedAt"]),
    seoTitle: str(r["seoTitle"]),
    seoDescription: str(r["seoDescription"]),
    projectSlug: str(r["projectSlug"]),
    ...(coverImage ? { coverImage } : {}),
  };
}

const COLOR = /^(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\)|oklch\([^)]*\))$/;
const cssColor = (v: unknown): string => {
  const value = str(v).trim();
  return COLOR.test(value) ? value : "";
};

function toSettings(r: PbRecord): Settings {
  const logo = fileUrl("settings", r, r["logo"]);
  const favicon = fileUrl("settings", r, r["favicon"]);
  const ogImage = fileUrl("settings", r, r["ogImage"]);
  return {
    siteName: str(r["siteName"]),
    siteTagline: str(r["siteTagline"]),
    seoTitle: str(r["seoTitle"]),
    seoDescription: str(r["seoDescription"]),
    footerNote: str(r["footerNote"]),
    copyright: str(r["copyright"]),
    themeDefault:
      r["themeDefault"] === "light" || r["themeDefault"] === "dark" ? r["themeDefault"] : "system",
    ...(logo ? { logo } : {}),
    ...(favicon ? { favicon } : {}),
    ...(ogImage ? { ogImage } : {}),
    light: {
      primary: cssColor(r["colorPrimary"]),
      accent: cssColor(r["colorAccent"]),
      bg: cssColor(r["colorBg"]),
      fg: cssColor(r["colorFg"]),
      muted: cssColor(r["colorMuted"]),
      surface: cssColor(r["colorSurface"]),
      border: cssColor(r["colorBorder"]),
    },
    dark: {
      primary: cssColor(r["darkPrimary"]),
      accent: cssColor(r["darkAccent"]),
      bg: cssColor(r["darkBg"]),
      fg: cssColor(r["darkFg"]),
      muted: cssColor(r["darkMuted"]),
      surface: cssColor(r["darkSurface"]),
      border: cssColor(r["darkBorder"]),
    },
  };
}

function toNav(r: PbRecord): NavItem {
  return {
    id: r.id,
    area: r["area"] === "footer" ? "footer" : "header",
    group: str(r["group"]),
    label: str(r["label"]),
    href: str(r["href"]),
    order: num(r["order"]),
    visible: r["visible"] !== false,
    variant: r["variant"] === "button" ? "button" : "link",
    external: r["external"] === true,
  };
}

function toPage(r: PbRecord): Page {
  const ogImage = fileUrl("pages", r, r["ogImage"]);
  return {
    key: str(r["key"]),
    path: str(r["path"]),
    eyebrow: str(r["eyebrow"]),
    title: str(r["title"]),
    titleAccent: str(r["titleAccent"]),
    intro: str(r["intro"]),
    body: str(r["body"]),
    seoTitle: str(r["seoTitle"]),
    seoDescription: str(r["seoDescription"]),
    ...(ogImage ? { ogImage } : {}),
    published: r["published"] !== false,
  };
}

const SECTION_TYPES: SectionType[] = [
  "builtin",
  "text",
  "quote",
  "stats",
  "gallery",
  "cta",
  "list",
];

function toSection(r: PbRecord): Section {
  const type = r["type"];
  return {
    id: r.id,
    page: str(r["page"]),
    key: str(r["key"]),
    type: SECTION_TYPES.includes(type as SectionType) ? (type as SectionType) : "builtin",
    eyebrow: str(r["eyebrow"]),
    title: str(r["title"]),
    titleAccent: str(r["titleAccent"]),
    intro: str(r["intro"]),
    body: str(r["body"]),
    ctaLabel: str(r["ctaLabel"]),
    ctaHref: str(r["ctaHref"]),
    secondaryLabel: str(r["secondaryLabel"]),
    secondaryHref: str(r["secondaryHref"]),
    items: Array.isArray(r["items"]) ? (r["items"] as SectionItem[]) : [],
    order: num(r["order"]),
    visible: r["visible"] !== false,
    published: r["published"] !== false,
  };
}

/** Theme CSS from the editable colour tokens (spacing and fonts stay in code). */
export function themeCss(settings: Settings): string {
  const declaration = (colors: ThemeColors) =>
    [
      ["--primary", colors.primary],
      ["--accent", colors.accent],
      ["--background", colors.bg],
      ["--foreground", colors.fg],
      ["--muted-foreground", colors.muted],
      ["--card", colors.surface],
      ["--border", colors.border],
    ]
      .filter(([, value]) => value)
      .map(([name, value]) => `${name}:${value};`)
      .join("");
  return [
    `:root{${declaration(settings.light)}}`,
    `.dark{${declaration(settings.dark)}}`,
  ].join("\n");
}

/** Runs before paint so the saved/default theme never flashes. */
export function themeInitScript(themeDefault: Settings["themeDefault"]): string {
  return `(function(){try{var d=${JSON.stringify(themeDefault)};var t=localStorage.getItem('theme');var dark=t==='dark'||(!t&&(d==='dark'||(d!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches)));document.documentElement.classList.toggle('dark',dark);}catch(e){}})();`;
}

/** Replaces `{year}` in the editable copyright line. */
export function formatCopyright(settings: Settings): string {
  return settings.copyright.replace(/\{year\}/g, String(new Date().getFullYear()));
}

export async function getProfile(): Promise<Profile> {
  const items = await list("profile", "perPage=1");
  const record = items[0];
  if (!record) throw new Error("profile: no record");
  return toProfile(record);
}

const PUBLISHED = encodeURIComponent("published = true");

export const getExperience = async (): Promise<Experience[]> =>
  (await list("experience", `perPage=100&sort=order&filter=${PUBLISHED}`)).map(toExperience);

export const getSkills = async (): Promise<SkillGroup[]> =>
  (await list("skills", `perPage=100&sort=order&filter=${PUBLISHED}`)).map(toSkill);

export const getEducation = async (): Promise<Education[]> =>
  (await list("education", `perPage=100&sort=order&filter=${PUBLISHED}`)).map(toEducation);

export const getCertifications = async (): Promise<Certification[]> =>
  (await list("certifications", `perPage=100&sort=order&filter=${PUBLISHED}`)).map(
    toCertification,
  );

export const getLanguages = async (): Promise<Language[]> =>
  (await list("languages", `perPage=100&sort=order&filter=${PUBLISHED}`)).map(toLanguage);

export async function getProjects(): Promise<Project[]> {
  const items = await list("projects", `perPage=200&sort=num&filter=${PUBLISHED}`);
  return items.map(toProject);
}

export async function getProject(slug: string): Promise<Project | null> {
  const filter = encodeURIComponent(`slug = ${JSON.stringify(slug)} && published = true`);
  const items = await list("projects", `perPage=1&filter=${filter}`);
  return items[0] ? toProject(items[0]) : null;
}

export async function getArticles(): Promise<Article[]> {
  const items = await list("articles", `perPage=100&sort=-publishedAt&filter=${PUBLISHED}`);
  return items.map(toArticle);
}

export async function getArticle(slug: string): Promise<Article | null> {
  const filter = encodeURIComponent(`slug = ${JSON.stringify(slug)} && published = true`);
  const items = await list("articles", `perPage=1&filter=${filter}`);
  return items[0] ? toArticle(items[0]) : null;
}

export async function getCvs(): Promise<CvFiles> {
  const items = await list("cvs", "perPage=20&sort=language");
  const out: CvFiles = {};
  for (const r of items) {
    const language = r["language"];
    const url = fileUrl("cvs", r, r["pdf"]);
    if (url && (language === "en" || language === "fr")) out[language] = url;
  }
  return out;
}

export async function getSettings(): Promise<Settings> {
  const items = await list("settings", "perPage=1");
  const record = items[0];
  if (!record) throw new Error("settings: no record");
  return toSettings(record);
}

export async function getNavigation(): Promise<NavItem[]> {
  return (await list("navigation", "perPage=200&sort=order")).map(toNav);
}

export async function getPages(): Promise<Page[]> {
  return (await list("pages", `perPage=100&sort=key&filter=${PUBLISHED}`)).map(toPage);
}

export async function getPage(key: string): Promise<Page | null> {
  const filter = encodeURIComponent(`key = ${JSON.stringify(key)} && published = true`);
  const items = await list("pages", `perPage=1&filter=${filter}`);
  return items[0] ? toPage(items[0]) : null;
}

/** Every published section of a page, in edited order. */
export async function getSections(page: string): Promise<Section[]> {
  const filter = encodeURIComponent(
    `page = ${JSON.stringify(page)} && published = true`,
  );
  const items = await list("sections", `perPage=200&sort=order&filter=${filter}`);
  return items.map(toSection);
}

/** Sections that should actually render, in order. */
export function visibleSections(sections: Section[]): Section[] {
  return sections.filter((section) => section.visible).sort((a, b) => a.order - b.order);
}

/** Zero-padded index for the section label, based on its rendered position. */
export function sectionIndex(sections: Section[]): Map<string, string> {
  return new Map(
    sections.map((section, index) => [section.key, String(index + 1).padStart(2, "0")]),
  );
}

export type ArchiveGroup = {
  category: ProjectCategory;
  items: Project[];
};

/** Groups projects by discipline in the display order defined in site.ts. */
export function groupByCategory(projects: Project[], order: ProjectCategory[]): ArchiveGroup[] {
  return order
    .map((category) => ({
      category,
      items: projects
        .filter((p) => p.category === category)
        .sort((a, b) => a.num.localeCompare(b.num)),
    }))
    .filter((group) => group.items.length > 0);
}
