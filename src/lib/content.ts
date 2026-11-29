import snapshot from "@/content/snapshot.json";
import { isCategory, type ProjectCategory } from "./site";

/**
 * Single content layer for the whole site.
 *
 * PocketBase is the source of truth. The bundled snapshot is only used when
 * the database is unreachable, so a network hiccup never blanks the site.
 * The PocketBase URL has a public default: the browser needs it too, and
 * relying on a build-time VITE_ variable is what made client-side navigation
 * silently fall back to stale hardcoded data.
 */

export type ApproachStep = { title: string; body: string };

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

type Snapshot = {
  generatedAt: string;
  projects: Project[];
  articles: Article[];
  cvs: CvFiles;
};

const SNAPSHOT = snapshot as unknown as Snapshot;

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

const str = (v: unknown, fallback = ""): string => (typeof v === "string" ? v : fallback);
const arr = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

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
    cover: str(r["cover"], "paper"),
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

function warn(what: string, error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[content] ${what} unavailable (${message}) — using bundled snapshot`);
}

export async function getProjects(): Promise<Project[]> {
  try {
    const items = await list(
      "projects",
      `perPage=200&sort=num&filter=${encodeURIComponent("published = true")}`,
    );
    if (!items.length) throw new Error("no published records");
    return items.map(toProject);
  } catch (error) {
    warn("projects", error);
    return SNAPSHOT.projects;
  }
}

export async function getProject(slug: string): Promise<Project | null> {
  try {
    const filter = `slug = ${JSON.stringify(slug)} && published = true`;
    const items = await list("projects", `perPage=1&filter=${encodeURIComponent(filter)}`);
    const record = items[0];
    if (!record) throw new Error("not found");
    return toProject(record);
  } catch (error) {
    warn(`project "${slug}"`, error);
    return SNAPSHOT.projects.find((p) => p.slug === slug) ?? null;
  }
}

export async function getArticles(): Promise<Article[]> {
  try {
    const items = await list("articles", "perPage=100&sort=-publishedAt");
    if (!items.length) throw new Error("no records");
    return items.map(toArticle);
  } catch (error) {
    warn("articles", error);
    return SNAPSHOT.articles;
  }
}

export async function getArticle(slug: string): Promise<Article | null> {
  try {
    const items = await list(
      "articles",
      `perPage=1&filter=${encodeURIComponent(`slug = ${JSON.stringify(slug)}`)}`,
    );
    const record = items[0];
    if (!record) throw new Error("not found");
    return toArticle(record);
  } catch (error) {
    warn(`article "${slug}"`, error);
    return SNAPSHOT.articles.find((a) => a.slug === slug) ?? null;
  }
}

export async function getCvs(): Promise<CvFiles> {
  try {
    const items = await list("cvs", "perPage=20&sort=language");
    const out: CvFiles = {};
    for (const r of items) {
      const language = r["language"];
      const url = fileUrl("cvs", r, r["pdf"]);
      if (url && (language === "en" || language === "fr")) out[language] = url;
    }
    if (!out.en && !out.fr) throw new Error("no CV files");
    return out;
  } catch (error) {
    warn("CVs", error);
    return SNAPSHOT.cvs;
  }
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
