import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Deliverables } from "@/components/Deliverables";
import { getProject, getProjects } from "@/lib/content";
import { renderMd } from "@/lib/markdown";
import { canonicalLink, splitOrg } from "@/lib/site";

export const Route = createFileRoute("/work/$slug")({
  loader: async ({ params }) => {
    const [project, projects] = await Promise.all([getProject(params.slug), getProjects()]);
    if (!project) throw notFound();
    const index = projects.findIndex((item) => item.slug === project.slug);
    const next = projects[(index + 1) % projects.length] ?? project;
    return { project, next };
  },
  staleTime: 30_000,
  head: ({ loaderData, params }) => {
    const project = loaderData?.project;
    const title = project
      ? `${project.title} — case study · Naoufal Elouahabi`
      : "Project not found";
    return {
      meta: [
        { title },
        { name: "description", content: project?.summary ?? "Project not found" },
        { property: "og:title", content: title },
        { property: "og:description", content: project?.summary ?? "Project not found" },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(project ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: [canonicalLink(`/work/${params.slug}`)],
    };
  },
  notFoundComponent: () => (
    <section className="wrap py-24">
      <p className="label">404 / Project</p>
      <h1 className="display mt-4 text-6xl">No such project.</h1>
      <Link to="/" className="btn mt-8">
        Back to work
      </Link>
    </section>
  ),
  component: CaseStudy,
});

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border pt-6">
      <div className="flex items-baseline gap-4">
        <span className="label">{index}</span>
        <h2 className="display text-3xl">{title}</h2>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function CaseStudy() {
  const { project, next } = Route.useLoaderData();
  const { org, kind } = splitOrg(project.org);

  const contents = [
    project.context && ["problem", "The problem"],
    project.description && ["built", "What I built"],
    project.approach.length > 0 && ["how", "How it works"],
    project.metrics.length > 0 && ["results", "Results"],
    project.architecture && ["architecture", "Architecture"],
    project.features.length > 0 && ["decisions", "Key decisions"],
    ["stack", "Stack"],
    project.github && ["source", "Source"],
  ].filter(Boolean) as Array<[string, string]>;

  return (
    <article className="wrap py-10 md:py-14">
      <Link to="/" hash="work" className="label transition-colors hover:text-foreground">
        ← All work
      </Link>

      <header className="mt-10 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <p className="label">
            {project.category} · {kind}
          </p>
          <h1 className="display mt-4 text-5xl leading-[0.98] md:text-7xl">{project.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {project.summary}
          </p>
        </div>

        <aside className="md:col-span-4 md:border-l md:border-border md:pl-8">
          <dl className="border-t border-border">
            <div className="flex items-baseline justify-between gap-4 border-b border-border py-3">
              <dt className="label">Organisation</dt>
              <dd className="text-right text-sm">{org}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-border py-3">
              <dt className="label">Context</dt>
              <dd className="text-right text-sm">{kind}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-border py-3">
              <dt className="label">Discipline</dt>
              <dd className="text-right text-sm">{project.category}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="label">Code</dt>
              <dd className="text-right text-sm">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    Repository ↗
                  </a>
                ) : (
                  <span className="text-muted-foreground">On request</span>
                )}
              </dd>
            </div>
          </dl>
        </aside>
      </header>

      <div className="mt-14 grid gap-12 md:grid-cols-[170px_1fr] md:gap-16">
        <nav aria-label="Contents" className="hidden self-start md:sticky md:top-24 md:block">
          <p className="label">Contents</p>
          <ul className="mt-3 space-y-2">
            {contents.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-sm text-muted-foreground hover:text-foreground">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-3xl space-y-12">
          {project.context && (
            <Section id="problem" index="01" title="The problem">
              <div
                className="prose"
                dangerouslySetInnerHTML={{ __html: renderMd(project.context) }}
              />
            </Section>
          )}

          {project.description && (
            <Section id="built" index="02" title="What I built">
              <div
                className="prose"
                dangerouslySetInnerHTML={{ __html: renderMd(project.description) }}
              />
            </Section>
          )}

          {project.approach.length > 0 && (
            <Section id="how" index="03" title="How it works">
              <p className="mb-4 text-sm text-muted-foreground">
                The pipeline, step by step. Open any row for the full explanation.
              </p>
              <Deliverables items={project.approach} />
            </Section>
          )}

          {project.metrics.length > 0 && (
            <Section id="results" index="04" title="Results">
              <dl className="grid border-t border-border sm:grid-cols-2">
                {project.metrics.map((metric, index) => (
                  <div key={metric} className="flex gap-4 border-b border-border py-4 sm:pr-6">
                    <span className="label shrink-0">{String(index + 1).padStart(2, "0")}</span>
                    <dd className="text-sm leading-relaxed">{metric}</dd>
                  </div>
                ))}
              </dl>
            </Section>
          )}

          {project.architecture && (
            <Section id="architecture" index="05" title="Architecture">
              <div
                className="prose border-l-2 border-border pl-5"
                dangerouslySetInnerHTML={{ __html: renderMd(project.architecture) }}
              />
            </Section>
          )}

          {project.features.length > 0 && (
            <Section id="decisions" index="06" title="Key decisions">
              <ul className="border-t border-border">
                {project.features.map((feature, index) => (
                  <li
                    key={feature}
                    className="flex gap-4 border-b border-border py-3.5 text-sm leading-relaxed"
                  >
                    <span className="label shrink-0">{String(index + 1).padStart(2, "0")}</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section id="stack" index="07" title="Stack">
            <div className="flex flex-wrap gap-x-2 gap-y-3">
              {project.stack.map((item) => (
                <span key={item} className="border border-border px-2.5 py-1 font-mono text-[11px]">
                  {item}
                </span>
              ))}
            </div>
          </Section>

          {project.github && (
            <Section id="source" index="08" title="Source">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
              >
                {project.github.replace(/^https?:\/\//, "")}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </Section>
          )}
        </div>
      </div>

      <nav aria-label="Next project" className="mt-20 border-t border-border pt-8">
        <p className="label">Next project</p>
        <Link
          to="/work/$slug"
          params={{ slug: next.slug }}
          className="group mt-2 flex items-baseline justify-between gap-6"
        >
          <span className="display text-4xl leading-tight transition-colors group-hover:text-primary md:text-5xl">
            {next.title}
          </span>
          <ArrowUpRight className="h-6 w-6 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
        </Link>
      </nav>
    </article>
  );
}
