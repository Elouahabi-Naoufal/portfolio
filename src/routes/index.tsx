import { createFileRoute, Link } from "@tanstack/react-router";
import { CustomSection } from "@/components/Blocks";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { SectionLabel } from "@/components/SectionLabel";
import { Skills } from "@/components/Skills";
import {
  getArticles,
  getExperience,
  getPage,
  getProfile,
  getProjects,
  getSections,
  getSkills,
  groupByCategory,
  sectionIndex,
  visibleSections,
  type Section,
} from "@/lib/content";
import { CATEGORIES, CATEGORY_ORDER, canonicalLink, splitOrg } from "@/lib/site";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [profile, projects, skills, experience, articles, page, sections] = await Promise.all([
      getProfile(),
      getProjects(),
      getSkills(),
      getExperience(),
      getArticles(),
      getPage("home"),
      getSections("home"),
    ]);
    return { profile, projects, skills, experience, articles, page, sections };
  },
  head: ({ loaderData }) => {
    const page = loaderData?.page;
    const title = page?.seoTitle ?? "";
    const description = page?.seoDescription ?? "";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [canonicalLink("/")],
    };
  },
  component: Index,
});

function Index() {
  const { profile, projects, skills, experience, articles, sections } = Route.useLoaderData();
  const groups = groupByCategory(projects, CATEGORY_ORDER);

  const facts = [
    { label: "Projects", value: String(projects.length) },
    { label: "Internships", value: String(experience.length) },
    { label: "Essays", value: String(articles.length) },
  ];

  const ordered = visibleSections(sections);
  const indices = sectionIndex(ordered);

  const renderSection = (section: Section) => {
    const index = indices.get(section.key) ?? "";
    switch (section.key) {
      case "hero":
        return <Hero profile={profile} section={section} facts={facts} />;
      case "work":
        return <ProjectShowcase projects={projects} section={section} index={index} />;
      case "skills":
        return <Skills groups={skills} projects={projects} section={section} index={index} />;
      case "experience":
        return <Experience items={experience} section={section} index={index} />;
      case "process":
        return <ProcessSection section={section} index={index} />;
      case "archive":
        return (
          <ArchiveSection
            projects={projects}
            groups={groups}
            section={section}
            index={index}
          />
        );
      case "currently":
        return <CurrentlySection section={section} index={index} />;
      case "next":
        return <NextSection section={section} index={index} />;
      default:
        return <CustomSection section={section} />;
    }
  };

  return <>{ordered.map((section) => renderSection(section))}</>;
}

function ArchiveSection({
  projects,
  groups,
  section,
  index,
}: {
  projects: Array<{
    slug: string;
    num: string;
    title: string;
    org: string;
    summary: string;
    stack: string[];
  }>;
  groups: ReturnType<typeof groupByCategory>;
  section: Section;
  index: string;
}) {
  return (
    <section id="archive" className="scroll-mt-20 border-b border-border">
      <div className="wrap py-16 md:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
            <h2 className="display mt-3 text-5xl md:text-6xl">{section.title}</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {section.intro.replace(/\{count\}/g, String(projects.length))}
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
  );
}

function CurrentlySection({ section, index }: { section: Section; index: string }) {
  return (
    <section className="border-b border-border">
      <div className="wrap py-16 md:py-20">
        <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
        <h2 className="display mt-3 text-5xl md:text-6xl">{section.title}</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {section.items.map((item, position) => (
            <div key={`${item.label}-${position}`} className="border-t border-border pt-4">
              <div className="flex items-baseline justify-between">
                <h3 className="display text-2xl">{item.label}</h3>
                <span className="num">{String(position + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NextSection({ section, index }: { section: Section; index: string }) {
  return (
    <section className="wrap py-20 md:py-28">
      <div className="grid items-end gap-10 border-t border-border pt-10 md:grid-cols-[1fr_auto]">
        <div>
          <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
          <h2 className="display mt-3 text-5xl leading-[0.95] md:text-7xl">
            {section.title}
            <br />
            <em className="italic text-primary">{section.titleAccent}</em>
          </h2>
          <p className="mt-5 max-w-md text-muted-foreground">{section.intro}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {section.ctaLabel && section.ctaHref ? (
            <a href={section.ctaHref} className="btn-solid">
              {section.ctaLabel}
            </a>
          ) : null}
          {section.secondaryLabel && section.secondaryHref ? (
            <a href={section.secondaryHref} className="btn">
              {section.secondaryLabel}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
