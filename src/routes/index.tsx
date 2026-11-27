import { createFileRoute, Link } from "@tanstack/react-router";
import { ProjectCard } from "@/components/ProjectCard";
import { CvDownloadButton } from "@/components/CvDownloadButton";
import { fetchPublishedProjects } from "@/lib/pb";
import { ARCHIVE, canonicalLink, EXPLORING, PROJECTS, SITE } from "@/lib/site";
import { PROJECT_DETAILS } from "@/lib/details";

export const Route = createFileRoute("/")({
  loader: async () =>
    (await fetchPublishedProjects()) ?? { projects: PROJECTS, details: PROJECT_DETAILS },
  staleTime: 60_000,
  head: () => ({
    meta: [
      { title: "Naoufal Elouahabi — Data Science & AI · EMSI" },
      { name: "description", content: "5th-year student at EMSI (IIR) — Data Science & Artificial Intelligence. Building data pipelines, entity resolution and AI systems. Open to PFE and junior roles." },
      { property: "og:title", content: "Naoufal Elouahabi — I build things with data, AI, and code" },
      { property: "og:description", content: "Portfolio of a 5th-year EMSI student (IIR — Data Science & AI) in Morocco. Selected work and case studies." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/")],
  }),
  component: Index,
});

function Index() {
  const { projects } = Route.useLoaderData();
  const FEATURED = projects.filter((p) => p.featured);
  const archiveGroups = ARCHIVE.map((group) => ({
    ...group,
    items: projects
      .filter((p) => p.category === group.category)
      .sort((a, b) => a.num.localeCompare(b.num)),
  })).filter((g) => g.items.length > 0);
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/5 to-background">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
          <div>
            <p className="font-mono text-sm text-muted-foreground">{SITE.name} · Morocco</p>
            <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
              5th-year student at EMSI · IIR — Data Science &amp; AI
            </span>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
              I build things with{" "}
              <span className="bg-primary/10 px-2 text-primary">data</span>, AI, and code.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              5th-year student at EMSI Tanger, in the IIR program — Data Science &amp; Artificial Intelligence. I turn messy data, complex workflows, and technical ideas into useful, reliable systems.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 font-mono text-xs text-accent-foreground">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
              Open to PFE / junior engineering opportunities
            </span>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="btn bg-primary text-primary-foreground hover:bg-primary/90">Explore my projects →</a>
              <CvDownloadButton />
            </div>
          </div>
          <div className="relative hidden md:block" aria-hidden>
            <div className="mx-auto max-w-xs">
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                <img
                  src="/photos/naoufal.png"
                  alt=""
                  className="aspect-square w-full object-cover"
                  loading="eager"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                />
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[
                  { k: "Projects", v: "36+" },
                  { k: "Pipelines", v: "15+" },
                  { k: "Articles", v: "4" },
                ].map((s) => (
                  <div key={s.k} className="rounded-xl border border-border bg-card p-3 shadow-sm">
                    <p className="font-display text-2xl font-bold text-primary">{s.v}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">{s.k}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-sm text-primary">/selected-work</p>
            <h2 className="mt-2 text-4xl font-bold md:text-5xl">Selected work</h2>
          </div>
          <p className="font-mono text-sm text-muted-foreground">{FEATURED.length} flagships</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <section id="archive" className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-5 py-20">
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
                  <span className="font-mono text-sm text-muted-foreground">{group.items.length} projects</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{group.blurb}</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((p) => {
                    const slug = p.slug;
                    return (
                      <Link
                        key={slug}
                        to="/work/$slug"
                        params={{ slug }}
                        className="group flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:border-primary/40 hover:bg-muted/40"
                      >
                        <div>
                          <span className="font-mono text-xs text-muted-foreground">{p.num}</span>
                          <p className="font-display font-semibold">{p.title}</p>
                        </div>
                        <span className="font-mono text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">→</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="font-mono text-sm text-primary">/currently-exploring</p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {EXPLORING.map((e) => (
              <div key={e.label} className="card">
                <div className="h-1.5 bg-primary" aria-hidden />
                <div className="p-5">
                  <h3 className="text-xl font-bold">{e.label}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{e.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 text-center">
        <h2 className="text-4xl font-bold md:text-5xl">Got messy data?</h2>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          I'm looking for a PFE internship or junior role in data, AI or MLOps — in Morocco or France.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="btn bg-primary text-primary-foreground">Get in touch</Link>
          <Link to="/about" className="btn">More about me</Link>
        </div>
      </section>
    </>
  );
}
