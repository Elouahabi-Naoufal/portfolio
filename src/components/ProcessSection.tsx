import { BarChart3, Brain, Code2, Database, Rocket, Search, PenTool } from "lucide-react";
import { Reveal } from "./Reveal";

const SERVICES = [
  {
    icon: Database,
    title: "Data engineering",
    text: "Pipelines, warehouses and orchestration that run the same way every time.",
    scope: "Airflow · dbt · Snowflake · Kafka",
  },
  {
    icon: Brain,
    title: "AI / ML engineering",
    text: "Models trained, evaluated and shipped — not stuck in a notebook.",
    scope: "scikit-learn · XGBoost · Splink · LLM APIs",
  },
  {
    icon: BarChart3,
    title: "Analytics & BI",
    text: "Star schemas, dashboards and the metrics people actually use.",
    scope: "SQL · Power BI · semantic layers",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Discover",
    text: "Understand the data and the real constraint.",
    icon: Search,
  },
  { n: "02", title: "Architect", text: "Design the smallest system that holds up.", icon: PenTool },
  { n: "03", title: "Build", text: "Implement, test, and make it observable.", icon: Code2 },
  { n: "04", title: "Ship", text: "Deploy, document, and hand it over.", icon: Rocket },
];

export function ProcessSection() {
  return (
    <section className="border-y border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-sm text-primary">/what-i-do</p>
            <h2 className="mt-2 text-4xl font-bold md:text-5xl">Services &amp; process</h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Same approach on every engagement: understand first, then build the boring reliable
            thing.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="card h-full p-6">
                <s.icon className="h-6 w-6 text-primary" aria-hidden />
                <h3 className="mt-4 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                <p className="mt-4 font-mono text-[11px] text-muted-foreground">{s.scope}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="relative mt-14">
          <div
            className="absolute left-0 right-0 top-6 hidden border-t-2 border-dotted border-border md:block"
            aria-hidden
          />
          <ol className="grid gap-8 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <li className="relative flex gap-4 md:block">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background font-display font-bold text-primary">
                    {s.n}
                  </div>
                  <div className="md:mt-4">
                    <h3 className="font-display text-lg font-bold">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
