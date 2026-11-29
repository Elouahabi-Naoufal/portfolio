import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content";
import { CATEGORY_ORDER, splitOrg, type ProjectCategory } from "@/lib/site";

function headline(metrics: string[]): string {
  return metrics.find((m) => /[%→]/.test(m)) ?? metrics[0] ?? "";
}

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const featured = useMemo(() => projects.filter((p) => p.featured), [projects]);

  const counts = useMemo(() => {
    const map = new Map<ProjectCategory, number>();
    for (const p of projects) map.set(p.category, (map.get(p.category) ?? 0) + 1);
    return map;
  }, [projects]);

  const filters: Array<"All" | ProjectCategory> = [
    "All",
    ...CATEGORY_ORDER.filter((c) => (counts.get(c) ?? 0) > 0),
  ];

  const list = filter === "All" ? featured : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="scroll-mt-20 border-b border-border">
      <div className="wrap py-16 md:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label">01 / Selected work</p>
            <h2 className="display mt-3 text-5xl md:text-6xl">Case studies</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Six systems I can explain end to end: the constraint, the design, the trade-off and what
            it actually produced.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-3 border-y border-border py-3">
          {filters.map((name) => {
            const active = filter === name;
            const count = name === "All" ? featured.length : (counts.get(name) ?? 0);
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(name)}
                className={`font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? "text-foreground underline decoration-primary decoration-2 underline-offset-[6px]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {name} <span className="text-muted-foreground">({count})</span>
              </button>
            );
          })}
          <span
            className="ml-auto font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground"
            aria-live="polite"
          >
            {list.length} shown
          </span>
        </div>

        {list.length === 0 ? (
          <p className="py-16 text-muted-foreground">Nothing in this discipline yet.</p>
        ) : (
          <ol className="border-b border-border">
            {list.map((project) => {
              const { kind } = splitOrg(project.org);
              const metric = headline(project.metrics);
              return (
                <li key={project.slug} className="border-t border-border first:border-t-0">
                  <Link
                    to="/work/$slug"
                    params={{ slug: project.slug }}
                    className="group grid gap-5 py-8 md:grid-cols-[52px_1fr_230px] md:gap-8"
                  >
                    <span className="label pt-1.5">{project.num}</span>

                    <div className="min-w-0">
                      <p className="label flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span>{project.category}</span>
                        <span aria-hidden>·</span>
                        <span>{kind}</span>
                      </p>
                      <h3 className="display mt-2 text-3xl leading-tight transition-colors group-hover:text-primary md:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        {project.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap">
                        {project.stack.slice(0, 5).map((item) => (
                          <span key={item} className="tag">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between gap-4 md:items-end md:text-right">
                      {metric ? (
                        <p className="font-mono text-[11px] leading-relaxed text-foreground">
                          {metric}
                        </p>
                      ) : (
                        <span />
                      )}
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground transition-colors group-hover:text-primary">
                        Read case study
                        <ArrowUpRight className="h-3 w-3" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        )}

        <div className="mt-6 flex justify-end">
          <Link
            to="/"
            hash="archive"
            className="link font-mono text-[11px] uppercase tracking-[0.1em]"
          >
            Browse all {projects.length} projects
          </Link>
        </div>
      </div>
    </section>
  );
}
