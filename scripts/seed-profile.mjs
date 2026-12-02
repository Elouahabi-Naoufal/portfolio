/**
 * Add the CV-style collections to the portfolio PocketBase, seeded from the CV.
 *
 * Creates (and re-seeds) profile, experience, skills, education, certifications
 * and languages. Leaves projects / articles / cvs untouched.
 *
 * Usage:
 *   PB_URL=https://pb.naoufalelouahabi.com \
 *   PB_SUPERUSER_EMAIL=... PB_SUPERUSER_PASSWORD=... \
 *   node scripts/seed-profile.mjs
 */
import PocketBase from "pocketbase";

const url = process.env.PB_URL || "http://127.0.0.1:8090";
const email = process.env.PB_SUPERUSER_EMAIL;
const password = process.env.PB_SUPERUSER_PASSWORD;
if (!email || !password) {
  console.error("Set PB_SUPERUSER_EMAIL and PB_SUPERUSER_PASSWORD.");
  process.exit(1);
}

const pb = new PocketBase(url);

const profile = {
  name: "Naoufal Elouahabi",
  title: "Data & AI engineer",
  tagline: "I make data trustworthy.",
  availability: "Open to PFE internships and junior roles · Morocco or France",
  location: "Tanger, Morocco",
  email: "naoufal.elouahabi@emsi-edu.ma",
  github: "https://github.com/Elouahabi-Naoufal",
  linkedin: "https://www.linkedin.com/in/naoufal-elouahabi-53939",
  summary:
    "<p>I got into data through a boring question: <em>why don&rsquo;t two systems agree on the same customer?</em> That question turned into an interest in the unglamorous parts — identity, deduplication, provenance, and pipelines that behave the same way twice.</p>" +
    "<p>The project that shaped how I work was the entity-resolution platform at the Office des Changes. The same operator appeared hundreds of times under different spellings, and exact matching could not solve it. Building a probabilistic pipeline that analysts could review and trust taught me more than any course: the model is the easy part, the trust is the product.</p>" +
    "<p>Outside work I run a three-server homelab, write about pipelines and tooling, and keep breaking my own infrastructure so production does not have to.</p>",
  softSkills: [],
  heroHeadline: "I make data",
  heroHeadlineAccent: "trustworthy.",
  heroIntro:
    "Fifth-year Data Science & AI student at EMSI Tanger. I build pipelines, probabilistic matching systems and small products — the unglamorous infrastructure that makes data usable.",
  workPreference: "Tanger · remote or relocation",
  currently: "Currently reading about record linkage and building a homelab that stays up.",
  portraitBadge: "EMSI · 2026",
  studyLabel: "5th year",
  focus: "Data engineering · ML systems · MLOps",
  aboutQuote: "Understand the data first, then build the smallest system that holds up.",
  contactIntro:
    "Open to PFE internships and junior engineering roles in Morocco and France — and to interesting data problems in general.",
  responseTime: "Usually within 24–48 hours",
};

const experience = [
  {
    company: "Office des Changes, Rabat",
    role: "Entity Resolution & ML Intern",
    period: "Jul. – Aug. 2026",
    location: "Rabat, Morocco",
    current: false,
    order: 1,
    bullets: [
      "Built a 12-step entity-resolution platform on Splink 4 that merges duplicate operator records in national banking declarations: cleaning, multi-pass blocking, EM training, scoring, clustering, golden record.",
      "Cut the comparison space from 5 billion candidate pairs to ~2 million with 7 blocking rules covering ≥99% of true matches; tuned the 0.80 threshold and compared Leiden against connected-component clustering.",
      "Shipped it as a Dockerised Flask/React control plane on PostgreSQL with write-back into the client's SQL Server, so non-technical reviewers accept or reject merges with full field provenance.",
    ],
  },
  {
    company: "EXPLEO, Tangier",
    role: "Data Engineering Intern",
    period: "Jul. – Aug. 2025",
    location: "Tangier, Morocco",
    current: false,
    order: 2,
    bullets: [
      "Built 15 Apache Airflow DAGs moving 70+ AdventureWorks tables (sales, finance, HR) through a 5-layer architecture into Snowflake, at a 97.8% DAG success rate over 2.3 GB of source data.",
      "Added retry policies, idempotent loads and cross-stage data-quality checks; modelled 25 warehouse tables consumed directly by BI dashboards.",
    ],
  },
];

const skills = [
  {
    category: "Languages",
    items: ["Python", "SQL", "TypeScript", "Java", "C/C++", "JavaScript"],
    order: 1,
  },
  {
    category: "Data engineering",
    items: ["Apache Airflow", "Snowflake", "dbt", "Kafka", "Spark", "DuckDB", "MinIO", "Hadoop"],
    order: 2,
  },
  {
    category: "AI & ML",
    items: ["scikit-learn", "XGBoost", "PyTorch", "Splink", "NLP", "LLM APIs", "Ollama"],
    order: 3,
  },
  {
    category: "MLOps & infrastructure",
    items: ["Docker", "Docker Compose", "Traefik", "Dokploy", "Git", "CI/CD", "Linux"],
    order: 4,
  },
  {
    category: "Web & product",
    items: ["React", "Next.js", "Node.js", "FastAPI", "Flask", "Spring Boot", "PostgreSQL"],
    order: 5,
  },
];

const education = [
  {
    school: "EMSI Tanger — École Marocaine des Sciences de l'Ingénieur",
    degree: "Engineering degree — Data Science & AI (IIR)",
    period: "2022 – 2027",
    details:
      "Coursework: data warehousing and BI, statistics, machine learning, distributed systems, databases.",
    order: 1,
  },
];

const certifications = [
  { name: "Machine Learning", issuer: "Duke University", year: "", order: 1 },
  { name: "Big Data", issuer: "University of California San Diego", year: "", order: 2 },
  { name: "Agile Project Management", issuer: "Google", year: "", order: 3 },
];

const languages = [
  { name: "Arabic", level: "Native", order: 1 },
  { name: "French", level: "Intermediate", order: 2 },
  { name: "English", level: "Advanced", order: 3 },
];

const text = (name) => ({ name, type: "text", required: false });
const jsonf = (name) => ({ name, type: "json", required: false, maxSize: 0 });
const boolf = (name) => ({ name, type: "bool", required: false });
const numf = (name) => ({ name, type: "number", required: false });

const COLLECTIONS = [
  {
    name: "profile",
    fields: [
      text("name"),
      text("title"),
      text("tagline"),
      text("availability"),
      text("location"),
      { name: "email", type: "email", required: false },
      text("phone"),
      { name: "github", type: "url", required: false },
      { name: "linkedin", type: "url", required: false },
      { name: "summary", type: "editor", required: false },
      jsonf("softSkills"),
      {
        name: "photo",
        type: "file",
        required: false,
        maxSelect: 1,
        maxSize: 5242880,
        mimeTypes: ["image/jpeg", "image/png", "image/webp"],
      },
      text("photoAlt"),
      text("photoTitle"),
      text("photoCaption"),
      text("heroHeadline"),
      text("heroHeadlineAccent"),
      text("heroIntro"),
      text("workPreference"),
      text("currently"),
      text("portraitBadge"),
      text("studyLabel"),
      text("focus"),
      text("aboutQuote"),
      text("contactIntro"),
      text("responseTime"),
    ],
    records: [profile],
  },
  {
    name: "experience",
    fields: [
      text("company"),
      text("role"),
      text("period"),
      text("location"),
      jsonf("bullets"),
      boolf("current"),
      numf("order"),
    ],
    records: experience,
  },
  { name: "skills", fields: [text("category"), jsonf("items"), numf("order")], records: skills },
  {
    name: "education",
    fields: [text("school"), text("degree"), text("period"), text("details"), numf("order")],
    records: education,
  },
  {
    name: "certifications",
    fields: [text("name"), text("issuer"), text("year"), numf("order")],
    records: certifications,
  },
  { name: "languages", fields: [text("name"), text("level"), numf("order")], records: languages },
];

async function main() {
  console.log(`→ ${url}`);
  await pb.collection("_superusers").authWithPassword(email, password);

  for (const def of COLLECTIONS) {
    try {
      const existing = await pb.collections.getOne(def.name);
      await pb.collections.delete(existing.id);
      console.log(`  · dropped existing "${def.name}"`);
    } catch {
      /* not found */
    }
    const created = await pb.collections.create({
      name: def.name,
      type: "base",
      listRule: "",
      viewRule: "",
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: def.fields,
    });
    for (const record of def.records) await pb.collection(created.name).create(record);
    console.log(`  ✓ ${def.name}: ${def.records.length} record(s)`);
  }
  console.log("\n✓ Done.");
}

main().catch((error) => {
  console.error("Failed:", error?.response?.data || error?.message || error);
  process.exit(1);
});
