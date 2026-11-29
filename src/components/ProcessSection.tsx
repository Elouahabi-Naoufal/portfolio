import { SectionLabel } from "./SectionLabel";

const SERVICES = [
  {
    title: "Data engineering",
    text: "Pipelines, warehouses and orchestration that run the same way every time.",
    scope: "Airflow · dbt · Snowflake · Kafka",
  },
  {
    title: "AI / ML engineering",
    text: "Models trained, evaluated and shipped — not left in a notebook.",
    scope: "scikit-learn · XGBoost · Splink · LLM APIs",
  },
  {
    title: "Analytics & BI",
    text: "Star schemas, dashboards and the metrics people actually use.",
    scope: "SQL · Power BI · semantic layers",
  },
];

const STEPS = [
  { n: "01", title: "Discover", text: "Understand the data and the real constraint." },
  { n: "02", title: "Architect", text: "Design the smallest system that holds up." },
  { n: "03", title: "Build", text: "Implement, test, make it observable." },
  { n: "04", title: "Ship", text: "Deploy, document, hand it over." },
];

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-20 border-b border-border">
      <div className="wrap py-16 md:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="03">How I work</SectionLabel>
            <h2 className="display mt-3 text-5xl md:text-6xl">Scope &amp; method</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            The same approach on every project: understand first, then build the boring reliable
            thing.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {SERVICES.map((service, index) => (
            <div key={service.title} className="border-t border-border pt-4">
              <span className="num">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="display mt-3 text-2xl">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
              <p className="label mt-5">{service.scope}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-border pt-6">
          <p className="label">Working method</p>
          <ol className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.n} className="flex gap-4">
                <span className="display text-3xl leading-none text-accent">{step.n}</span>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.06em]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
