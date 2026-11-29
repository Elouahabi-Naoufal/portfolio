export const SITE_URL = "https://naoufalelouahabi.com";

export function canonicalLink(path: string) {
  return { rel: "canonical", href: `${SITE_URL}${path}` };
}

export const SITE = {
  name: "Naoufal Elouahabi",
  shortName: "Naoufal",
  role: "Data & AI engineer",
  standing: "5th-year Data Science & AI student, EMSI Tanger",
  school: "École Marocaine des Sciences de l'Ingénieur · Tanger",
  email: "naoufal.elouahabi@emsi-edu.ma",
  github: "https://github.com/Elouahabi-Naoufal",
  linkedin: "https://www.linkedin.com/in/naoufal-elouahabi-53939",
  location: "Tanger, Morocco",
  availability: "Open to PFE internships and junior roles · Morocco or France",
};

export type ProjectCategory =
  | "Data Engineering"
  | "AI / ML"
  | "Big Data"
  | "Full-Stack"
  | "Microservices"
  | "Mobile & Desktop"
  | "Dev Tooling"
  | "Obsidian"
  | "Infrastructure";

type CategoryMeta = { blurb: string; index: string };

/** Display order and one-line description for each discipline. */
export const CATEGORIES: Record<ProjectCategory, CategoryMeta> = {
  "Data Engineering": {
    index: "01",
    blurb: "Pipelines, warehouses and orchestration — raw data turned into tables people trust.",
  },
  "AI / ML": {
    index: "02",
    blurb: "Models, agents and probabilistic systems, evaluated before they are shipped.",
  },
  "Big Data": {
    index: "03",
    blurb: "Distributed computation on Hadoop and Spark, where one machine stops being enough.",
  },
  "Full-Stack": {
    index: "04",
    blurb: "Products with a database, an interface and a reason to exist.",
  },
  Microservices: {
    index: "05",
    blurb: "Service-per-resource backends with gateways and inter-service messaging.",
  },
  "Mobile & Desktop": {
    index: "06",
    blurb: "Android, JavaFX and desktop utilities — software that lives on a device.",
  },
  "Dev Tooling": {
    index: "07",
    blurb: "CLI workflows and small tools built to remove friction from my own work.",
  },
  Obsidian: {
    index: "08",
    blurb: "Plugins written for my own knowledge workflow; one is on the community registry.",
  },
  Infrastructure: {
    index: "09",
    blurb: "Self-hosted services, reverse proxies and the machines that run them.",
  },
};

export const CATEGORY_ORDER = Object.keys(CATEGORIES) as ProjectCategory[];

export function isCategory(value: unknown): value is ProjectCategory {
  return typeof value === "string" && value in CATEGORIES;
}

export const TOOLKIT: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "SQL", "TypeScript", "Java", "C/C++", "JavaScript"] },
  {
    group: "Data engineering",
    items: ["Apache Airflow", "Snowflake", "dbt", "Kafka", "Spark", "DuckDB", "MinIO", "Hadoop"],
  },
  {
    group: "AI & ML",
    items: ["scikit-learn", "XGBoost", "PyTorch", "Splink", "NLP", "LLM APIs", "Ollama"],
  },
  {
    group: "MLOps & infrastructure",
    items: ["Docker", "Docker Compose", "Traefik", "Dokploy", "Git", "CI/CD", "Linux"],
  },
  {
    group: "Web & product",
    items: ["React", "Next.js", "Node.js", "FastAPI", "Flask", "Spring Boot", "PostgreSQL"],
  },
];

export const EXPLORING = [
  {
    label: "MLOps",
    text: "Model versioning, drift monitoring and reproducible training — building the lifecycle, not just the model.",
  },
  {
    label: "LLM systems",
    text: "Retrieval and evaluation for language models that have to survive contact with real users.",
  },
  {
    label: "Streaming",
    text: "Kafka and Spark Streaming: the batch-to-streaming shift, and what it costs to get exactly-once right.",
  },
];

/** Facts shown in the hero. Every number is countable in this repository or on GitHub. */
export const FACTS = [
  { label: "Projects", value: "36" },
  { label: "Internships", value: "2" },
  { label: "Essays", value: "4" },
];

const KIND_BY_ROLE: Record<string, string> = {
  Internship: "Internship",
  "PFA Capstone": "Capstone",
  "Decisional SI Module": "Coursework",
  "3rd Year PFM": "Coursework",
  "Obsidian Plugin": "Open source",
  "Obsidian Plugin · In construction": "Open source",
  "Self-hosted": "Personal",
};

/**
 * Splits an `org` string ("Office des Changes · Internship") into the
 * organisation and a short context label used on cards and case studies.
 */
export function splitOrg(org: string): { org: string; kind: string } {
  const [name, ...rest] = org.split("·").map((s) => s.trim());
  const role = rest.join(" · ");
  if (!role) return { org: name ?? org, kind: "Project" };
  const known = Object.keys(KIND_BY_ROLE).find((k) => role.startsWith(k));
  return { org: name ?? org, kind: known ? KIND_BY_ROLE[known]! : "Coursework" };
}

export function formatDate(value: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
