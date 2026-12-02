import { createFileRoute, Link } from "@tanstack/react-router";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { SectionLabel } from "@/components/SectionLabel";
import { Skills } from "@/components/Skills";
import {
  getArticles,
  getExperience,
  getProfile,
  getProjects,
  getSkills,
  groupByCategory,
} from "@/lib/content";
import { CATEGORIES, CATEGORY_ORDER, canonicalLink, EXPLORING, splitOrg } from "@/lib/site";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [profile, projects, skills, experience, articles] = await Promise.all([
      getProfile(),
      getProjects(),
      getSkills(),
      getExperience(),
      getArticles(),
    ]);
    return { profile, projects, skills, experience, articles };
  },
  staleTime: 30_000,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.profile.name ?? "Naoufal Elouahabi"} — ${loaderData?.profile.title ?? "Data & AI engineer"}`,
      },
      {
        name: "description",
        content: loaderData?.profile.heroIntro ?? "",
      },
      {
        property: "og:title",
        content: `${loaderData?.profile.name ?? "Naoufal Elouahabi"} — ${loaderData?.profile.title ?? "Data & AI engineer"}`,
      },
      {
        property: "og:description",
        content:
          "Selected work in data engineering, AI and infrastructure, with the constraints and results behind each system.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/")],
  }),
  component: Index,
});

function Index() {
  const { profile, projects, skills, experience, articles } = Route.useLoaderData();
  const groups = groupByCategory(projects, CATEGORY_ORDER);

  const facts = [
    { label: "Projects", value: String(projects.length) },
    { label: "Internships", value: String(experience.length) },
    { label: "Essays", value: String(articles.length) },
  ];

  return (
    <>
      <Hero profile={profile} facts={facts} />
      <ProjectShowcase projects={projects} />
      <Skills groups={skills} projects={projects} />
      <Experience items={experience} />

      <ProcessSection />

      <section id="archive" className="scroll-mt-20 border-b border-border">
        <div className="wrap py-16 md:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel index="05">Archive</SectionLabel>
              <h2 className="display mt-3 text-5xl md:text-6xl">Everything else</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {projects.length} projects, grouped by discipline. Coursework, products, plugins and
              experiments — each one still has a case study.
            </p>
          </div>

          <div className="mt-14 space-y-14">
            {groups.map((group) => {
              const meta = CATEGORIES[group.category];
              return (
                <div key={group.category}>
                  <div className="flex items-baseline gap-4 border-t border-border pt-4">
                    <span className="num">{meta.index}</span>
                    <h3 className="display text-2xl">{group.category}</h3>
                    <span className="label ml-auto">
                      {group.items.length} {group.items.length === 1 ? "project" : "projects"}
                    </span>
                  </div>
                  <p className="mt-1 max-w-xl text-sm text-muted-foreground">{meta.blurb}</p>

                  <ul className="mt-6 grid gap-x-12 sm:grid-cols-2">
                    {group.items.map((project) => (
                      <li key={project.slug} className="border-b border-border/70">
                        <Link
                          to="/work/$slug"
                          params={{ slug: project.slug }}
                          className="group block py-4"
                        >
                          <div className="flex items-baseline gap-3">
                            <span className="num shrink-0">{project.num}</span>
                            <span className="display text-lg leading-snug transition-colors group-hover:text-primary">
                              {project.title}
                            </span>
                            <span className="label ml-auto shrink-0">
                              {splitOrg(project.org).kind}
                            </span>
                          </div>
                          <p className="mt-1.5 line-clamp-2 pl-8 text-xs leading-relaxed text-muted-foreground">
                            {project.summary}
                          </p>
                          {project.stack.length > 0 && (
                            <div className="mt-2 flex flex-wrap pl-8">
                              {project.stack.slice(0, 3).map((item) => (
                                <span key={item} className="tag">
                                  {item}
                                </span>
                              ))}
                            </div>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="wrap py-16 md:py-20">
          <SectionLabel index="06">Currently</SectionLabel>
          <h2 className="display mt-3 text-5xl md:text-6xl">On the desk</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {EXPLORING.map((item, index) => (
              <div key={item.label} className="border-t border-border pt-4">
                <div className="flex items-baseline justify-between">
                  <h3 className="display text-2xl">{item.label}</h3>
                  <span className="num">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <div className="grid items-end gap-10 border-t border-border pt-10 md:grid-cols-[1fr_auto]">
          <div>
            <SectionLabel index="07">Next</SectionLabel>
            <h2 className="display mt-3 text-5xl leading-[0.95] md:text-7xl">
              Let&rsquo;s build something
              <br />
              <em className="italic text-primary">reliable.</em>
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              I&rsquo;m looking for a PFE internship or junior role in data, AI or MLOps — in
              Morocco or France.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn-solid">
              Get in touch
            </Link>
            <a href={`mailto:${profile.email}`} className="btn">
              {profile.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
