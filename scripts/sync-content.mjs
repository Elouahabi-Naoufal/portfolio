#!/usr/bin/env node
/**
 * Pulls the published content out of PocketBase and writes it to
 * src/content/snapshot.json. The snapshot is only a fallback for when the
 * database is unreachable — the live site always reads PocketBase first.
 *
 *   npm run sync
 */
import { writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PB = (process.env.VITE_POCKETBASE_URL || "https://pb.naoufalelouahabi.com").replace(
  /\/+$/,
  "",
);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "src/content/snapshot.json");

async function list(collection, query) {
  const res = await fetch(`${PB}/api/collections/${collection}/records?${query}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`${collection}: HTTP ${res.status}`);
  const body = await res.json();
  return body.items ?? [];
}

const fileUrl = (collection, record, name) =>
  name ? `${PB}/api/files/${collection}/${record.id}/${name}` : undefined;

const projects = (await list("projects", "perPage=200&sort=num"))
  .filter((r) => r.published !== false)
  .map((r) => ({
    slug: r.slug,
    num: r.num,
    title: r.title,
    org: r.org ?? "",
    summary: r.summary ?? "",
    context: r.context ?? "",
    category: r.category,
    tags: r.tags ?? [],
    stack: r.stack ?? [],
    cover: r.cover ?? "paper",
    featured: Boolean(r.featured),
    github: r.github ?? "",
    coverImage: fileUrl("projects", r, r.coverImage),
    approach: (r.approach ?? []).map((s) => ({ title: s.title, body: s.body })),
    description: r.description ?? "",
    architecture: r.architecture ?? "",
    features: r.features ?? [],
    metrics: r.metrics ?? [],
  }));

const articles = (await list("articles", "perPage=100&sort=-publishedAt")).map((r) => ({
  slug: r.slug,
  title: r.title,
  excerpt: r.excerpt ?? "",
  content: r.content ?? "",
  tags: r.tags ?? [],
  category: r.category ?? "",
  readingTime: r.readingTime ?? "",
  featured: Boolean(r.featured),
  publishedAt: r.publishedAt ?? "",
  seoTitle: r.seoTitle ?? "",
  seoDescription: r.seoDescription ?? "",
  projectSlug: r.projectSlug ?? "",
  coverImage: fileUrl("articles", r, r.coverImage),
}));

const cvs = {};
for (const r of await list("cvs", "perPage=20")) {
  if (r.pdf && (r.language === "en" || r.language === "fr")) {
    cvs[r.language] = fileUrl("cvs", r, r.pdf);
  }
}

const profileRec = (await list("profile", "perPage=1"))[0] ?? {};
const profile = {
  name: profileRec.name ?? "",
  title: profileRec.title ?? "",
  tagline: profileRec.tagline ?? "",
  availability: profileRec.availability ?? "",
  location: profileRec.location ?? "",
  email: profileRec.email ?? "",
  github: profileRec.github ?? "",
  linkedin: profileRec.linkedin ?? "",
  summary: profileRec.summary ?? "",
  softSkills: profileRec.softSkills ?? [],
  photo: fileUrl("profile", profileRec, profileRec.photo),
  photoAlt: profileRec.photoAlt ?? "",
  photoTitle: profileRec.photoTitle ?? "",
  photoCaption: profileRec.photoCaption ?? "",
  heroHeadline: profileRec.heroHeadline ?? "",
  heroHeadlineAccent: profileRec.heroHeadlineAccent ?? "",
  heroIntro: profileRec.heroIntro ?? "",
  workPreference: profileRec.workPreference ?? "",
  currently: profileRec.currently ?? "",
  portraitBadge: profileRec.portraitBadge ?? "",
  studyLabel: profileRec.studyLabel ?? "",
  focus: profileRec.focus ?? "",
  aboutQuote: profileRec.aboutQuote ?? "",
  contactIntro: profileRec.contactIntro ?? "",
  responseTime: profileRec.responseTime ?? "",
};

const experience = (await list("experience", "perPage=100&sort=order")).map((r) => ({
  company: r.company ?? "",
  role: r.role ?? "",
  period: r.period ?? "",
  location: r.location ?? "",
  bullets: r.bullets ?? [],
  current: Boolean(r.current),
  order: r.order ?? 0,
}));

const skills = (await list("skills", "perPage=100&sort=order")).map((r) => ({
  category: r.category ?? "",
  items: r.items ?? [],
  order: r.order ?? 0,
}));

const education = (await list("education", "perPage=100&sort=order")).map((r) => ({
  school: r.school ?? "",
  degree: r.degree ?? "",
  period: r.period ?? "",
  details: r.details ?? "",
  order: r.order ?? 0,
}));

const certifications = (await list("certifications", "perPage=100&sort=order")).map((r) => ({
  name: r.name ?? "",
  issuer: r.issuer ?? "",
  year: r.year ?? "",
  order: r.order ?? 0,
}));

const languages = (await list("languages", "perPage=100&sort=order")).map((r) => ({
  name: r.name ?? "",
  level: r.level ?? "",
  order: r.order ?? 0,
}));

const snapshot = {
  generatedAt: new Date().toISOString(),
  profile,
  experience,
  skills,
  education,
  certifications,
  languages,
  projects,
  articles,
  cvs,
};

await mkdir(dirname(OUT), { recursive: true });
await writeFile(OUT, JSON.stringify(snapshot, null, 2) + "\n");

console.log(
  `snapshot: profile, ${experience.length} experience, ${skills.length} skill groups, ` +
    `${education.length} education, ${certifications.length} certifications, ${languages.length} languages, ` +
    `${projects.length} projects, ${articles.length} articles, ${Object.keys(cvs).length} CVs`,
);
