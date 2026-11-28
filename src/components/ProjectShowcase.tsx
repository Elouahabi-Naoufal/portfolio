import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, TrendingUp } from "lucide-react";
import { IMPACT } from "@/lib/highlights";
import type { Project, ProjectCategory } from "@/lib/site";
import { roleOf } from "@/lib/site";
import { ProjectCover } from "./ProjectCard";
import { Reveal } from "./Reveal";

const TABS: Array<"All" | ProjectCategory> = [
  "All",
  "Data Engineering",
  "AI / ML",
  "Full-Stack",
  "Infrastructure",
  "Big Data",
];

function firstSentence(text: string) {
  const i = text.indexOf(". ");
  return i === -1 ? text : text.slice(0, i + 1);
}

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const featured = useMemo(() => projects.filter((p) => p.featured), [projects]);
  const list = useMemo(
    () => (tab === "All" ? featured : projects.filter((p) => p.category === tab)),
    [tab, projects, featured],
  );

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-sm text-primary">/selected-work</p>
          <h2 className="mt-2 text-4xl font-bold md:text-5xl">Case studies</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Real systems, real constraints, real numbers. Filter by discipline.
          </p>
        </div>
        <Link to="/" hash="archive" className="text-sm font-semibold text-primary hover:underline">
          All 36 projects →
        </Link>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
        {TABS.map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>

      <p className="mt-4 font-mono text-xs text-muted-foreground" aria-live="polite">
        {list.length} project{list.length === 1 ? "" : "s"}
        {tab !== "All" ? ` in ${tab}` : " featured"}
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Reveal
            key={p.slug}
            dir={i % 2 === 0 ? "left" : "right"}
            delay={(i % 3) * 70}
            className="h-full"
          >
            <Link
              to="/work/$slug"
              params={{ slug: p.slug }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <div className="relative">
                <ProjectCover p={p} />
                <div className="absolute inset-0 flex items-end justify-center bg-slate-950/55 p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900">
                    View case study →
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="tag self-start">{p.category ?? "Project"}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {roleOf(p.org)}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold leading-tight group-hover:text-primary">
                  {p.title}
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {p.summary}
                </p>

                <p className="mt-3 inline-flex items-start gap-2 text-sm font-semibold text-primary">
                  <TrendingUp className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>{IMPACT[p.slug] ?? firstSentence(p.summary)}</span>
                </p>

                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 4).map((s) => (
                      <span key={s} className="tag font-mono text-[11px]">
                        {s}
                      </span>
                    ))}
                    {p.stack.length > 4 && (
                      <span className="tag font-mono text-[11px]">+{p.stack.length - 4}</span>
                    )}
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
                    <span className="min-w-0 truncate font-mono text-[11px] text-muted-foreground">
                      {p.org}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-primary group-hover:underline">
                      Read case study <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      {list.length === 0 && (
        <p className="mt-10 text-muted-foreground">No projects in this category yet.</p>
      )}
    </section>
  );
}
