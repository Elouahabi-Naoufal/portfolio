import { createFileRoute, Link } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { Reveal } from "@/components/Reveal";
import { SkillsConstellation } from "@/components/SkillsConstellation";
import { fetchPublishedProjects } from "@/lib/pb";
import { ARCHIVE, canonicalLink, EXPLORING, PROJECTS, SITE, withCategory } from "@/lib/site";
import { PROJECT_DETAILS } from "@/lib/details";

export const Route = createFileRoute("/")({
  loader: async () => {
    const live = await fetchPublishedProjects();
    if (live) return live;
    return {
      projects: PROJECTS.map(withCategory),
      details: PROJECT_DETAILS,
    };
  },
  staleTime: 60_000,
  head: () => ({
    meta: [
      { title: "Naoufal Elouahabi — Data Science & AI · EMSI" },
      {
        name: "description",
        content:
          "5th-year student at EMSI (IIR) — Data Science & Artificial Intelligence. Building data pipelines, entity resolution and AI systems. Open to PFE and junior roles.",
      },
      {
        property: "og:title",
        content: "Naoufal Elouahabi — I build things with data, AI, and code",
      },
      {
        property: "og:description",
        content:
          "Portfolio of a 5th-year EMSI student (IIR — Data Science & AI) in Morocco. Selected work and case studies.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/")],
  }),
  component: Index,
});

function Index() {
  const { projects } = Route.useLoaderData();
  const archiveGroups = ARCHIVE.map((group) => ({
    ...group,
    items: projects
      .filter((p) => group.slugs.includes(p.slug))
      .sort((a, b) => a.num.localeCompare(b.num)),
  })).filter((g) => g.items.length > 0);

  return (
    <>
      <Hero />

      <ProjectShowcase projects={projects} />

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-sm text-primary">/skills</p>
              <h2 className="mt-2 text-4xl font-bold md:text-5xl">What I work with</h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Not a list of logos — a map of what I actually use, and where.
            </p>
          </div>
          <div className="mt-10">
            <SkillsConstellation projects={projects} />
          </div>
        </div>
      </section>

      <ProcessSection />

      <section id="archive" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <p className="font-mono text-sm text-primary">/all-projects</p>
        <h2 className="mt-2 text-4xl font-bold md:text-5xl">All projects</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Every project I've built, grouped by category. Click through for case studies.
        </p>
        <div className="mt-12 space-y-12">
          {archiveGroups.map((group) => (
            <div key={group.category}>
              <div className="flex items-baseline gap-3 border-b border-border pb-3">
                <span className="inline-block h-4 w-4 shrink-0 rounded-sm bg-primary" aria-hidden />
                <h3 className="text-2xl font-bold">{group.category}</h3>
                <span className="font-mono text-sm text-muted-foreground">
                  {group.items.length} projects
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{group.blurb}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((p) => (
                  <Link
                    key={p.slug}
                    to="/work/$slug"
                    params={{ slug: p.slug }}
                    className="group flex flex-col rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:border-primary/40 hover:bg-muted/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-muted-foreground">{p.num}</span>
                      <span className="font-mono text-xs text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        →
                      </span>
                    </div>
                    <p className="mt-1 font-display font-semibold leading-snug group-hover:text-primary">
                      {p.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {p.summary}
                    </p>
                    {p.stack.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {p.stack.slice(0, 3).map((s) => (
                          <span key={s} className="tag font-mono text-[10px]">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="font-mono text-sm text-primary">/currently-exploring</p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {EXPLORING.map((e, i) => (
              <Reveal key={e.label} delay={i * 80}>
                <div className="card h-full">
                  <div
                    className="h-1.5 rounded-t-[calc(var(--radius)-1px)] bg-primary"
                    aria-hidden
                  />
                  <div className="p-5">
                    <h3 className="text-xl font-bold">{e.label}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{e.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 text-center">
        <h2 className="text-4xl font-bold md:text-5xl">Got messy data?</h2>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          I'm looking for a PFE internship or junior role in data, AI or MLOps — in Morocco or
          France.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="btn bg-primary text-primary-foreground">
            Get in touch
          </Link>
          <Link to="/about" className="btn">
            More about me
          </Link>
        </div>
      </section>
    </>
  );
}
