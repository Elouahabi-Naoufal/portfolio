import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, Github, Layers, User, Wrench } from "lucide-react";
import { CountUp } from "@/components/CountUp";
import { Deliverables } from "@/components/Deliverables";
import { ProjectCover } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { fetchPublishedProject } from "@/lib/pb";
import { renderMd } from "@/lib/markdown";
import { PROJECT_DETAILS } from "@/lib/details";
import { HIGHLIGHTS } from "@/lib/highlights";
import { canonicalLink, PROJECTS, roleOf, withCategory } from "@/lib/site";

export const Route = createFileRoute("/work/$slug")({
  loader: async ({ params }) => {
    const live = await fetchPublishedProject(params.slug);
    if (live) {
      return { project: live.project, details: live.details ?? PROJECT_DETAILS[params.slug] };
    }
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return {
      project: withCategory(project),
      details: PROJECT_DETAILS[params.slug],
    };
  },
  staleTime: 60_000,
  head: ({ loaderData, params }) => {
    const p = loaderData?.project;
    const title = p ? `${p.title} — case study · Naoufal Elouahabi` : "Project not found";
    return {
      meta: [
        { title },
        { name: "description", content: p?.summary ?? "Project not found" },
        { property: "og:title", content: title },
        { property: "og:description", content: p?.summary ?? "Project not found" },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(p ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: [canonicalLink(`/work/${params.slug}`)],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-24">
      <h1 className="text-4xl font-bold">No such project.</h1>
      <Link to="/" className="btn mt-6 bg-primary text-primary-foreground">
        Back to work
      </Link>
    </div>
  ),
  component: CaseStudy,
});

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-semibold">{value}</dd>
    </div>
  );
}

function CaseStudy() {
  const { project: p, details: d } = Route.useLoaderData();
  const idx = PROJECTS.findIndex((x) => x.slug === p.slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length] ?? p;
  const highlights = HIGHLIGHTS[p.slug] ?? [];
  const deliverables = p.approach.map((s) => ({ title: s.title, body: s.body }));

  return (
    <article className="mx-auto max-w-5xl px-5 py-12">
      <Link
        to="/"
        hash="work"
        className="font-mono text-sm text-muted-foreground hover:text-foreground"
      >
        ← all work
      </Link>

      {/* Full-width hero image */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-border shadow-lg">
        {p.coverImage ? (
          <img src={p.coverImage} alt={p.title} className="w-full object-contain" loading="eager" />
        ) : (
          <ProjectCover p={p} big />
        )}
      </div>

      <header className="mt-10">
        <p className="font-mono text-sm text-muted-foreground">{p.org}</p>
        <h1 className="mt-2 text-4xl font-bold leading-[1.05] md:text-5xl">{p.title}</h1>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="tag bg-primary/10 text-primary">
              {t}
            </span>
          ))}
        </div>
      </header>

      {/* Meta + links (how strong portfolios label a project up front) */}
      <section className="mt-8 grid gap-6 rounded-2xl border border-border bg-card p-6 sm:grid-cols-3">
        <MetaItem label="Role" value={roleOf(p.org)} />
        <MetaItem label="Discipline" value={p.category ?? "Project"} />
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
            Links
          </dt>
          <dd className="mt-2 flex flex-wrap gap-3">
            {p.github ? (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                <Github className="h-4 w-4" /> Code
              </a>
            ) : (
              <span className="text-sm text-muted-foreground">Code on request</span>
            )}
          </dd>
        </div>
      </section>

      {/* TL;DR — the one-line pitch */}
      <section className="mt-10 rounded-2xl border-l-4 border-primary bg-primary/5 p-6">
        <p className="font-mono text-[11px] uppercase tracking-wide text-primary">In one line</p>
        <p className="mt-2 text-lg font-semibold leading-relaxed">{p.summary}</p>
      </section>

      {/* The problem */}
      {p.context && (
        <section className="mt-12">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
            <User className="h-5 w-5 text-primary" aria-hidden /> The problem
          </h2>
          <div
            className="mt-4 text-base leading-relaxed text-muted-foreground prose"
            dangerouslySetInnerHTML={{ __html: renderMd(p.context) }}
          />
        </section>
      )}

      {/* What I built */}
      {d && d.description && (
        <Reveal>
          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold">What I built</h2>
            <div
              className="mt-4 text-base leading-relaxed text-muted-foreground prose"
              dangerouslySetInnerHTML={{ __html: renderMd(d.description) }}
            />
          </section>
        </Reveal>
      )}

      {/* How it works */}
      {deliverables.length > 0 && (
        <section className="mt-12">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
            <Layers className="h-5 w-5 text-primary" aria-hidden /> How it works
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The pipeline, step by step. Open any card for the full explanation.
          </p>
          <div className="mt-6">
            <Deliverables items={deliverables} />
          </div>
        </section>
      )}

      {/* Results */}
      {(highlights.length > 0 || (d?.metrics.length ?? 0) > 0) && (
        <section className="mt-12 rounded-2xl border border-border bg-muted/40 p-6">
          <h2 className="font-display text-xl font-bold">Results</h2>
          {highlights.length > 0 ? (
            <dl className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
              {highlights.map((h) => (
                <div key={h.label}>
                  <dd className="font-display text-3xl font-bold text-primary">
                    <CountUp value={h.value} suffix={h.suffix} decimals={h.decimals ?? 0} />
                  </dd>
                  <dt className="mt-1 text-xs text-muted-foreground">{h.label}</dt>
                </div>
              ))}
            </dl>
          ) : (
            <ul className="mt-4 flex flex-wrap gap-2">
              {d!.metrics.map((m) => (
                <li
                  key={m}
                  className="rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-xs"
                >
                  {m}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* Architecture */}
      {d && d.architecture && (
        <Reveal>
          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold">Architecture &amp; structure</h2>
            <div
              className="mt-4 rounded-xl border border-border bg-card p-6 prose"
              dangerouslySetInnerHTML={{ __html: renderMd(d.architecture) }}
            />
          </section>
        </Reveal>
      )}

      {/* Key decisions */}
      {d && d.features.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold">Key decisions &amp; features</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {d.features.map((f) => (
              <li
                key={f}
                className="rounded-lg border border-border bg-card p-4 text-sm leading-relaxed"
              >
                <span className="mr-2 font-mono text-xs text-primary">▸</span>
                {f}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Stack */}
      <section className="mt-12">
        <div className="flex items-center gap-2">
          <Wrench className="h-4 w-4 text-primary" aria-hidden />
          <h2 className="font-display text-xl font-bold">Stack</h2>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <span
              key={s}
              className="rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-xs"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Links */}
      {p.github && (
        <section className="mt-12 rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-xl font-bold">Source &amp; links</h2>
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <Github className="h-4 w-4" /> {p.github.replace(/^https?:\/\//, "")}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        </section>
      )}

      {/* Next project */}
      <nav className="mt-16 border-t border-border pt-8" aria-label="Next project">
        <p className="font-mono text-xs uppercase text-muted-foreground">Next project</p>
        <Link
          to="/work/$slug"
          params={{ slug: next.slug }}
          className="group mt-2 inline-flex items-center gap-3 font-display text-2xl font-bold hover:text-primary"
        >
          {next.title}
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </nav>
    </article>
  );
}
