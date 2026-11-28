import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { IMPACT } from "@/lib/highlights";
import type { Project, ProjectCategory } from "@/lib/site";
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

      <div className="mt-6 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
        {list.map((p, i) => (
          <Reveal key={p.slug} dir={i % 2 === 0 ? "left" : "right"} delay={(i % 3) * 70}>
            <Link
              to="/work/$slug"
              params={{ slug: p.slug }}
              className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <div className="relative">
                <ProjectCover p={p} big={i % 4 === 0} />
                <div className="absolute inset-0 flex items-end justify-center bg-slate-950/55 p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900">
                    View case study →
                  </span>
                </div>
              </div>
              <div className="p-5">
                <span className="tag">{p.category ?? "Project"}</span>
                <h3 className="mt-3 font-display text-xl font-bold leading-tight group-hover:text-primary">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-primary">
                  {IMPACT[p.slug] ?? firstSentence(p.summary)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.org}</p>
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
