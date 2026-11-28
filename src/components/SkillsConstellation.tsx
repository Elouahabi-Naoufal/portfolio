import { useMemo, useState } from "react";
import type { Project } from "@/lib/site";

type Skill = { name: string; x: number; y: number; w: 1 | 2 | 3; used: string; level: string };
type Cluster = { name: string; x: number; y: number; color: string; skills: Skill[] };

const CLUSTERS: Cluster[] = [
  {
    name: "Data Engineering",
    x: 190,
    y: 150,
    color: "#4F46E5",
    skills: [
      { name: "Airflow", x: 105, y: 78, w: 3, used: "dataops-platform", level: "Core" },
      { name: "Snowflake", x: 255, y: 68, w: 3, used: "data-warehouse-etl", level: "Core" },
      { name: "dbt", x: 305, y: 145, w: 2, used: "data-warehouse-etl", level: "Working" },
      { name: "Kafka", x: 250, y: 220, w: 2, used: "nids-cic-ids2017", level: "Working" },
      { name: "Spark", x: 145, y: 232, w: 2, used: "nids-cic-ids2017", level: "Working" },
      { name: "DuckDB", x: 88, y: 160, w: 2, used: "entity-resolution", level: "Working" },
    ],
  },
  {
    name: "AI / ML",
    x: 600,
    y: 140,
    color: "#0891B2",
    skills: [
      { name: "Python", x: 520, y: 62, w: 3, used: "entity-resolution", level: "Core" },
      { name: "scikit-learn", x: 640, y: 52, w: 3, used: "nids-cic-ids2017", level: "Core" },
      { name: "XGBoost", x: 715, y: 118, w: 3, used: "nids-cic-ids2017", level: "Core" },
      { name: "PyTorch", x: 690, y: 205, w: 2, used: "sentiment-imdb", level: "Working" },
      { name: "Splink", x: 540, y: 150, w: 3, used: "entity-resolution", level: "Core" },
      { name: "LLM APIs", x: 600, y: 228, w: 2, used: "chatsphere", level: "Working" },
    ],
  },
  {
    name: "MLOps & Infra",
    x: 610,
    y: 400,
    color: "#059669",
    skills: [
      { name: "Docker", x: 525, y: 338, w: 3, used: "homelab", level: "Core" },
      { name: "Traefik", x: 640, y: 330, w: 3, used: "homelab", level: "Core" },
      { name: "Dokploy", x: 715, y: 392, w: 3, used: "homelab", level: "Core" },
      { name: "CI/CD", x: 650, y: 458, w: 2, used: "entity-resolution", level: "Working" },
      { name: "Linux", x: 535, y: 452, w: 3, used: "homelab", level: "Core" },
    ],
  },
  {
    name: "Web & Product",
    x: 190,
    y: 400,
    color: "#B45309",
    skills: [
      { name: "React", x: 112, y: 342, w: 3, used: "entity-resolution", level: "Core" },
      { name: "Next.js", x: 228, y: 332, w: 2, used: "chatsphere", level: "Working" },
      { name: "FastAPI", x: 108, y: 442, w: 2, used: "medical-microservices", level: "Working" },
      { name: "Flask", x: 185, y: 468, w: 3, used: "entity-resolution", level: "Core" },
      { name: "PostgreSQL", x: 272, y: 422, w: 3, used: "entity-resolution", level: "Core" },
    ],
  },
];

const CROSS: Array<[string, string]> = [
  ["Python", "Splink"],
  ["Docker", "Airflow"],
  ["PostgreSQL", "Flask"],
  ["React", "Flask"],
  ["Kafka", "Spark"],
  ["Airflow", "Snowflake"],
  ["Python", "XGBoost"],
  ["Docker", "Linux"],
];

const ALL_SKILLS = CLUSTERS.flatMap((c) =>
  c.skills.map((s) => ({ ...s, cluster: c.name, color: c.color })),
);
const byName = new Map(ALL_SKILLS.map((s) => [s.name, s]));

export function SkillsConstellation({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string>("Python");
  const titles = useMemo(() => new Map(projects.map((p) => [p.slug, p.title])), [projects]);
  const current = byName.get(active) ?? ALL_SKILLS[0]!;
  const usedTitle = titles.get(current.used) ?? current.used;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:items-center">
      <div className="hidden md:block">
        <svg
          viewBox="0 0 800 520"
          className="h-auto w-full"
          role="img"
          aria-label="Skills constellation"
        >
          {CROSS.map(([a, b]) => {
            const A = byName.get(a);
            const B = byName.get(b);
            if (!A || !B) return null;
            return (
              <line
                key={`${a}-${b}`}
                x1={A.x}
                y1={A.y}
                x2={B.x}
                y2={B.y}
                stroke="currentColor"
                className="text-muted-foreground/25"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
            );
          })}

          {CLUSTERS.map((c) => (
            <g key={c.name}>
              {c.skills.map((s) => (
                <line
                  key={s.name}
                  x1={c.x}
                  y1={c.y}
                  x2={s.x}
                  y2={s.y}
                  stroke={c.color}
                  strokeOpacity="0.25"
                  strokeWidth="1.5"
                />
              ))}
              <circle cx={c.x} cy={c.y} r="30" fill={c.color} fillOpacity="0.12" />
              <circle cx={c.x} cy={c.y} r="6" fill={c.color} />
            </g>
          ))}

          {ALL_SKILLS.map((s) => {
            const isActive = s.name === active;
            const r = 5 + s.w * 3;
            return (
              <g
                key={s.name}
                role="button"
                tabIndex={0}
                aria-label={`${s.name} — ${s.level}, used in ${titles.get(s.used) ?? s.used}`}
                onMouseEnter={() => setActive(s.name)}
                onFocus={() => setActive(s.name)}
                onClick={() => setActive(s.name)}
                className="cursor-pointer outline-none"
              >
                {isActive && (
                  <circle cx={s.x} cy={s.y} r={r + 6} fill={s.color} fillOpacity="0.15" />
                )}
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={r}
                  fill={isActive ? s.color : "var(--card)"}
                  stroke={s.color}
                  strokeWidth="2"
                />
                <text
                  x={s.x}
                  y={s.y + r + 13}
                  textAnchor="middle"
                  className="fill-current font-mono text-[10px] text-muted-foreground"
                >
                  {s.name}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {CLUSTERS.map((c) => (
            <span
              key={c.name}
              className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: c.color }}
                aria-hidden
              />
              {c.name}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <p className="font-mono text-xs uppercase text-muted-foreground">{current.cluster}</p>
        <h3 className="mt-2 font-display text-2xl font-bold">{current.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">Level: {current.level}</p>
        <div className="mt-4 rounded-lg border border-border bg-muted/50 p-3">
          <p className="font-mono text-[11px] uppercase text-muted-foreground">Recent project</p>
          <p className="mt-1 text-sm font-semibold">{usedTitle}</p>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Hover or focus a node to inspect it. Node size reflects depth of use.
        </p>
      </div>

      {/* Mobile fallback: grouped chips */}
      <div className="space-y-6 md:hidden">
        {CLUSTERS.map((c) => (
          <div key={c.name}>
            <p className="font-mono text-xs uppercase text-muted-foreground">{c.name}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {c.skills.map((s) => (
                <span key={s.name} className="tag" style={{ borderColor: c.color }}>
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
