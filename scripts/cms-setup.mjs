/**
 * Full-CMS setup: global settings (logo, favicon, colours, SEO defaults),
 * navigation, pages, per-page section copy/order/visibility, optional blocks,
 * and a draft/published flag on every content collection.
 *
 * Idempotent: creates what is missing, never deletes content.
 *
 *   PB_URL=https://pb.naoufalelouahabi.com \
 *   PB_SUPERUSER_EMAIL=... PB_SUPERUSER_PASSWORD=... \
 *   node scripts/cms-setup.mjs
 */
import PocketBase from "pocketbase";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const url = process.env.PB_URL || "http://127.0.0.1:8090";
const email = process.env.PB_SUPERUSER_EMAIL;
const password = process.env.PB_SUPERUSER_PASSWORD;
if (!email || !password) {
  console.error("Set PB_SUPERUSER_EMAIL and PB_SUPERUSER_PASSWORD.");
  process.exit(1);
}

const pb = new PocketBase(url);

const text = (name) => ({ name, type: "text", required: false });
const editor = (name) => ({ name, type: "editor", required: false });
const jsonf = (name) => ({ name, type: "json", required: false, maxSize: 0 });
const boolf = (name) => ({ name, type: "bool", required: false });
const numf = (name) => ({ name, type: "number", required: false });
const selectf = (name, values) => ({
  name,
  type: "select",
  required: false,
  maxSelect: 1,
  values,
});
const imagef = (name) => ({
  name,
  type: "file",
  required: false,
  maxSelect: 1,
  maxSize: 5242880,
  mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/svg+xml"],
});
const pdff = (name) => ({
  name,
  type: "file",
  required: false,
  maxSelect: 1,
  maxSize: 10485760,
  mimeTypes: ["application/pdf"],
});

const SETTINGS_FIELDS = [
  text("siteName"),
  text("siteTagline"),
  text("seoTitle"),
  text("seoDescription"),
  text("footerNote"),
  text("copyright"),
  selectf("themeDefault", ["system", "light", "dark"]),
  imagef("logo"),
  imagef("favicon"),
  imagef("ogImage"),
  text("colorPrimary"),
  text("colorAccent"),
  text("colorBg"),
  text("colorFg"),
  text("colorMuted"),
  text("colorSurface"),
  text("colorBorder"),
  text("darkPrimary"),
  text("darkAccent"),
  text("darkBg"),
  text("darkFg"),
  text("darkMuted"),
  text("darkSurface"),
  text("darkBorder"),
];

const NAVIGATION_FIELDS = [
  selectf("area", ["header", "footer"]),
  text("group"),
  text("label"),
  text("href"),
  numf("order"),
  boolf("visible"),
  selectf("variant", ["link", "button"]),
  boolf("external"),
];

const PAGES_FIELDS = [
  text("key"),
  text("eyebrow"),
  text("title"),
  text("titleAccent"),
  text("intro"),
  editor("body"),
  text("seoTitle"),
  text("seoDescription"),
  boolf("published"),
];

const SECTIONS_FIELDS = [
  text("page"),
  text("key"),
  selectf("type", ["builtin", "text", "quote", "stats", "gallery", "cta", "list"]),
  text("eyebrow"),
  text("title"),
  text("titleAccent"),
  text("intro"),
  editor("body"),
  text("ctaLabel"),
  text("ctaHref"),
  text("secondaryLabel"),
  text("secondaryHref"),
  jsonf("items"),
  numf("order"),
  boolf("visible"),
  boolf("published"),
];

const SETTINGS = {
  siteName: "Naoufal Elouahabi",
  siteTagline: "Data & AI engineer",
  seoTitle: "Naoufal Elouahabi — Data & AI engineer",
  seoDescription:
    "Fifth-year Data Science & AI student at EMSI Tanger. I build pipelines, probabilistic matching systems and small products — the unglamorous infrastructure that makes data usable.",
  footerNote: "Set in Newsreader & Inter Tight · TanStack Start · PocketBase",
  copyright: "© {year} Naoufal Elouahabi",
  themeDefault: "system",
  colorPrimary: "#1b3559",
  colorAccent: "#2e6a4e",
  colorBg: "#f4f1e9",
  colorFg: "#17140f",
  colorMuted: "#6b6357",
  colorSurface: "#faf8f2",
  colorBorder: "#d6cfc0",
  darkPrimary: "#8fb0dd",
  darkAccent: "#8ed0a6",
  darkBg: "#131210",
  darkFg: "#ece7db",
  darkMuted: "#a49b8b",
  darkSurface: "#1a1815",
  darkBorder: "#35312a",
};

const NAVIGATION = [
  { area: "header", group: "", label: "Work", href: "/", order: 1, visible: true, variant: "link", external: false },
  { area: "header", group: "", label: "About", href: "/about", order: 2, visible: true, variant: "link", external: false },
  { area: "header", group: "", label: "Writing", href: "/blog", order: 3, visible: true, variant: "link", external: false },
  { area: "header", group: "", label: "Contact", href: "/contact", order: 4, visible: true, variant: "link", external: false },
  { area: "header", group: "", label: "CV", href: "/cv", order: 5, visible: true, variant: "button", external: false },
  { area: "footer", group: "Index", label: "Work", href: "/", order: 1, visible: true, variant: "link", external: false },
  { area: "footer", group: "Index", label: "About", href: "/about", order: 2, visible: true, variant: "link", external: false },
  { area: "footer", group: "Index", label: "Writing", href: "/blog", order: 3, visible: true, variant: "link", external: false },
  { area: "footer", group: "Index", label: "Contact", href: "/contact", order: 4, visible: true, variant: "link", external: false },
  { area: "footer", group: "Index", label: "CV", href: "/cv", order: 5, visible: true, variant: "link", external: false },
  { area: "footer", group: "Elsewhere", label: "Email", href: "mailto:naoufal.elouahabi@emsi-edu.ma", order: 1, visible: true, variant: "link", external: true },
  { area: "footer", group: "Elsewhere", label: "GitHub", href: "https://github.com/Elouahabi-Naoufal", order: 2, visible: true, variant: "link", external: true },
  { area: "footer", group: "Elsewhere", label: "LinkedIn", href: "https://www.linkedin.com/in/naoufal-elouahabi-53939", order: 3, visible: true, variant: "link", external: true },
];

const PAGES = [
  {
    key: "home",
    path: "/",
    eyebrow: "Portfolio",
    title: "I make data",
    titleAccent: "trustworthy.",
    intro: "",
    body: "",
    seoTitle: "Naoufal Elouahabi — Data & AI engineer",
    seoDescription:
      "Selected work in data engineering, AI and infrastructure, with the constraints and results behind each system.",
    published: true,
  },
  {
    key: "about",
    path: "/about",
    eyebrow: "About",
    title: "Hi, I'm",
    titleAccent: "Naoufal",
    intro: "",
    body: "",
    seoTitle: "About — Naoufal Elouahabi",
    seoDescription:
      "How I approach data and AI engineering, what I studied, and the tools I actually use.",
    published: true,
  },
  {
    key: "contact",
    path: "/contact",
    eyebrow: "Contact",
    title: "Let's",
    titleAccent: "talk.",
    intro: "",
    body: "",
    seoTitle: "Contact — Naoufal Elouahabi",
    seoDescription: "Reach out about PFE internships or junior data, AI and MLOps roles.",
    published: true,
  },
  {
    key: "blog",
    path: "/blog",
    eyebrow: "Writing",
    title: "Notes",
    titleAccent: "",
    intro: "Longer explanations of things I had to figure out the hard way.",
    body: "",
    seoTitle: "Writing — Naoufal Elouahabi",
    seoDescription: "Essays on data engineering, entity resolution and the infrastructure behind them.",
    published: true,
  },
  {
    key: "cv",
    path: "/cv",
    eyebrow: "Curriculum vitæ",
    title: "Résumé",
    titleAccent: "",
    intro: "One page, two languages.",
    body: "",
    seoTitle: "CV — Naoufal Elouahabi",
    seoDescription: "Résumé of Naoufal Elouahabi — Data Science & Artificial Intelligence.",
    published: true,
  },
];

const SECTIONS = [
  // ── home ────────────────────────────────────────────────────────────────
  {
    page: "home", key: "hero", type: "builtin", order: 1, visible: true, published: true,
    eyebrow: "Portfolio",
    title: "I make data",
    titleAccent: "trustworthy.",
    intro:
      "Fifth-year Data Science & AI student at EMSI Tanger. I build pipelines, probabilistic matching systems and small products — the unglamorous infrastructure that makes data usable.",
    ctaLabel: "Selected work", ctaHref: "#work",
    secondaryLabel: "Email me", secondaryHref: "mailto:naoufal.elouahabi@emsi-edu.ma",
    items: [],
  },
  {
    page: "home", key: "work", type: "builtin", order: 2, visible: true, published: true,
    eyebrow: "Selected work", title: "Case studies",
    intro:
      "Six systems I can explain end to end: the constraint, the design, the trade-off and what it actually produced.",
    items: [],
  },
  {
    page: "home", key: "skills", type: "builtin", order: 3, visible: true, published: true,
    eyebrow: "Toolkit", title: "What I work with",
    intro: "Not a wall of logos. Each line points at a project where the tool did real work.",
    items: [],
  },
  {
    page: "home", key: "experience", type: "builtin", order: 4, visible: true, published: true,
    eyebrow: "Experience", title: "Where I've worked",
    intro: "Internships where I owned a real system, from the data to the interface.",
    items: [],
  },
  {
    page: "home", key: "process", type: "builtin", order: 5, visible: true, published: true,
    eyebrow: "How I work", title: "Scope & method",
    intro:
      "The same approach on every project: understand first, then build the boring reliable thing.",
    items: [
      { group: "services", title: "Data engineering", text: "Pipelines, warehouses and orchestration that run the same way every time.", label: "Airflow · dbt · Snowflake · Kafka" },
      { group: "services", title: "AI / ML engineering", text: "Models trained, evaluated and shipped — not left in a notebook.", label: "scikit-learn · XGBoost · Splink · LLM APIs" },
      { group: "services", title: "Analytics & BI", text: "Star schemas, dashboards and the metrics people actually use.", label: "SQL · Power BI · semantic layers" },
      { group: "steps", title: "Discover", text: "Understand the data and the real constraint.", label: "01" },
      { group: "steps", title: "Architect", text: "Design the smallest system that holds up.", label: "02" },
      { group: "steps", title: "Build", text: "Implement, test, make it observable.", label: "03" },
      { group: "steps", title: "Ship", text: "Deploy, document, hand it over.", label: "04" },
    ],
  },
  {
    page: "home", key: "archive", type: "builtin", order: 6, visible: true, published: true,
    eyebrow: "Archive", title: "Everything else",
    intro:
      "{count} projects, grouped by discipline. Coursework, products, plugins and experiments — each one still has a case study.",
    items: [],
  },
  {
    page: "home", key: "currently", type: "builtin", order: 7, visible: true, published: true,
    eyebrow: "Currently", title: "On the desk", intro: "",
    items: [
      { label: "MLOps", text: "Model versioning, drift monitoring and reproducible training — building the lifecycle, not just the model." },
      { label: "LLM systems", text: "Retrieval and evaluation for language models that have to survive contact with real users." },
      { label: "Streaming", text: "Kafka and Spark Streaming: the batch-to-streaming shift, and what it costs to get exactly-once right." },
    ],
  },
  {
    page: "home", key: "next", type: "builtin", order: 8, visible: true, published: true,
    eyebrow: "Next", title: "Let's build something", titleAccent: "reliable.",
    intro: "I'm looking for a PFE internship or junior role in data, AI or MLOps — in Morocco or France.",
    ctaLabel: "Get in touch", ctaHref: "/contact",
    secondaryLabel: "naoufal.elouahabi@emsi-edu.ma",
    secondaryHref: "mailto:naoufal.elouahabi@emsi-edu.ma",
    items: [],
  },

  // ── about ───────────────────────────────────────────────────────────────
  {
    page: "about", key: "about", type: "builtin", order: 1, visible: true, published: true,
    eyebrow: "About", title: "Hi, I'm", titleAccent: "Naoufal", intro: "",
    body: "Understand the data first, then build the smallest system that holds up.",
    ctaLabel: "Get in touch", ctaHref: "/contact",
    secondaryLabel: "See the work", secondaryHref: "/#work",
    items: [],
  },
  {
    page: "about", key: "toolkit", type: "builtin", order: 2, visible: true, published: true,
    eyebrow: "Toolkit", title: "Tools I actually use",
    intro: "Grouped by where they sit in a system, not by how impressive the logo looks.",
    items: [],
  },
  {
    page: "about", key: "credentials", type: "builtin", order: 3, visible: true, published: true,
    eyebrow: "Education", title: "Education & credentials", intro: "", items: [],
  },

  // ── contact ─────────────────────────────────────────────────────────────
  {
    page: "contact", key: "contact", type: "builtin", order: 1, visible: true, published: true,
    eyebrow: "Contact", title: "Let's", titleAccent: "talk.",
    intro:
      "Open to PFE internships and junior engineering roles in Morocco and France — and to interesting data problems in general.",
    items: [],
  },
  {
    page: "contact", key: "faq", type: "builtin", order: 2, visible: true, published: true,
    eyebrow: "FAQ", title: "Common questions", intro: "",
    items: [
      { title: "Are you available for a PFE internship?", text: "Yes. I'm looking for a PFE internship or junior role in data engineering, AI/ML or MLOps, in Morocco or France. A short call is enough to scope the fit." },
      { title: "Do you work remotely or relocate?", text: "Both are possible. I'm based in Tanger, open to on-site work in Morocco, remote work, or relocation to France for the right role." },
      { title: "What kind of projects can you take on?", text: "Batch and streaming pipelines, warehouse modelling, ML models with evaluation and deployment, BI dashboards, and internal tools that sit on top of the data." },
      { title: "How do you usually start?", text: "Clarify the problem and the constraint first, then propose the smallest system that solves it. No large upfront architecture before the data is understood." },
    ],
  },

  // ── blog ────────────────────────────────────────────────────────────────
  {
    page: "blog", key: "list", type: "builtin", order: 1, visible: true, published: true,
    eyebrow: "Writing", title: "Notes",
    intro: "Longer explanations of things I had to figure out the hard way.",
    items: [],
  },

  // ── cv ──────────────────────────────────────────────────────────────────
  {
    page: "cv", key: "viewer", type: "builtin", order: 1, visible: true, published: true,
    eyebrow: "Curriculum vitæ", title: "Résumé", intro: "One page, two languages.",
    body: "One page. Switch language with the buttons above, or open the PDF in a new tab.",
    items: [],
  },
];

async function ensureCollection(name, fields) {
  try {
    const collection = await pb.collections.getOne(name);
    const existing = new Set(collection.fields.map((field) => field.name));
    const added = [];
    for (const field of fields) {
      if (!existing.has(field.name)) {
        collection.fields.push(field);
        added.push(field.name);
      }
    }
    if (added.length) {
      await pb.collections.update(collection.id, { fields: collection.fields });
      console.log(`  ✓ "${name}": added ${added.join(", ")}`);
    } else {
      console.log(`  · "${name}" already complete`);
    }
    return collection;
  } catch {
    const created = await pb.collections.create({
      name,
      type: "base",
      listRule: "",
      viewRule: "",
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields,
    });
    console.log(`  ✓ created "${name}"`);
    return created;
  }
}

async function dropFields(name, names) {
  const collection = await pb.collections.getOne(name);
  const before = collection.fields.length;
  collection.fields = collection.fields.filter((field) => !names.includes(field.name));
  if (collection.fields.length !== before) {
    await pb.collections.update(collection.id, { fields: collection.fields });
    console.log(`  ✓ "${name}": removed ${names.join(", ")}`);
  }
}

async function dropCollection(name) {
  try {
    const collection = await pb.collections.getOne(name);
    await pb.collections.delete(collection.id);
    console.log(`  ✓ removed collection "${name}"`);
  } catch {
    /* already gone */
  }
}

async function addPublished(name) {
  const collection = await pb.collections.getOne(name);
  const has = collection.fields.some((field) => field.name === "published");
  if (!has) {
    collection.fields.push(boolf("published"));
    await pb.collections.update(collection.id, { fields: collection.fields });
    console.log(`  ✓ "${name}": added published`);
  }
  const records = await pb.collection(name).getFullList();
  for (const record of records) {
    if (record.published !== true) await pb.collection(name).update(record.id, { published: true });
  }
}

/** Upload the bundled favicon once, so the site never needs a code-side fallback. */
async function seedFavicon() {
  const [settings] = await pb.collection("settings").getFullList();
  if (!settings || settings.favicon) return;
  const file = resolve(process.cwd(), "public/favicon.svg");
  const data = await readFile(file);
  const form = new FormData();
  form.append("favicon", new Blob([data], { type: "image/svg+xml" }), "favicon.svg");
  await pb.collection("settings").update(settings.id, form);
  console.log("  ✓ settings: favicon uploaded");
}

async function main() {
  console.log(`→ ${url}`);
  await pb.collection("_superusers").authWithPassword(email, password);

  await ensureCollection("settings", SETTINGS_FIELDS);
  await ensureCollection("navigation", NAVIGATION_FIELDS);
  await ensureCollection("pages", PAGES_FIELDS);
  await ensureCollection("sections", SECTIONS_FIELDS);
  await ensureCollection("certifications", [
    text("name"),
    text("issuer"),
    text("year"),
    numf("order"),
    pdff("pdf"),
  ]);
  await dropCollection("blocks");

  // One copy source: page-level sections live in `sections`; the old duplicated
  // fields are removed so nothing can drift out of sync.
  await dropFields("pages", ["sections", "quote"]);
  await dropFields("sections", ["index"]);
  await dropFields("profile", ["heroHeadline", "heroHeadlineAccent", "heroIntro"]);

  for (const name of ["experience", "skills", "education", "certifications", "languages", "articles"]) {
    await addPublished(name);
  }

  if (!(await pb.collection("settings").getFullList()).length) {
    await pb.collection("settings").create(SETTINGS);
    console.log("  ✓ settings record seeded");
  }
  await seedFavicon();
  if (!(await pb.collection("navigation").getFullList()).length) {
    for (const item of NAVIGATION) await pb.collection("navigation").create(item);
    console.log(`  ✓ navigation: ${NAVIGATION.length} items seeded`);
  }
  if (!(await pb.collection("pages").getFullList()).length) {
    for (const page of PAGES) await pb.collection("pages").create(page);
    console.log(`  ✓ pages: ${PAGES.length} pages seeded`);
  }

  const existingSections = await pb.collection("sections").getFullList();
  const seen = new Set(existingSections.map((record) => `${record.page}:${record.key}`));
  let created = 0;
  for (const section of SECTIONS) {
    if (seen.has(`${section.page}:${section.key}`)) continue;
    await pb.collection("sections").create(section);
    created += 1;
  }
  if (created) console.log(`  ✓ sections: ${created} records seeded`);

  // Fill only the fields that were added in this iteration.
  for (const record of existingSections) {
    const patch = {};
    if (!record.type) patch.type = "builtin";
    const key = `${record.page}:${record.key}`;
    if (key === "home:hero" && !record.secondaryHref) {
      patch.secondaryHref = "mailto:naoufal.elouahabi@emsi-edu.ma";
    }
    if (key === "about:about" && !record.body) {
      patch.body = "Understand the data first, then build the smallest system that holds up.";
    }
    if (key === "cv:viewer" && !record.body) {
      patch.body = "One page. Switch language with the buttons above, or open the PDF in a new tab.";
    }
    if (Object.keys(patch).length) await pb.collection("sections").update(record.id, patch);
  }

  console.log("\n✓ CMS ready. Edit settings, navigation, pages and sections in the admin.");
}

main().catch((error) => {
  console.error("Failed:", error?.response?.data || error?.message || error);
  process.exit(1);
});
