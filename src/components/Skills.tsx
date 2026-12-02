import { Link } from "@tanstack/react-router";
import type { Project, Section, SkillGroup } from "@/lib/content";
import { SectionLabel } from "./SectionLabel";

function evidenceFor(skill: string, projects: Project[]): Project | undefined {
  const needle = skill.toLowerCase().replace(/\s+/g, "");
  return (
    projects.find((p) =>
      p.stack.some((s) => {
        const value = s.toLowerCase().replace(/\s+/g, "");
        return value === needle || value.includes(needle) || needle.includes(value);
      }),
    ) ?? undefined
  );
}

export function Skills({
  groups,
  projects,
  section,
  index,
}: {
  groups: SkillGroup[];
  projects: Project[];
  section: Section;
  index: string;
}) {
  const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)];
  const sorted = [...groups].sort((a, b) => a.order - b.order);

  return (
    <section id="skills" className="scroll-mt-20 border-b border-border">
      <div className="wrap py-16 md:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
            <h2 className="display mt-3 text-5xl md:text-6xl">{section.title}</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {section.intro}
          </p>
        </div>

        <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {sorted.map((group, index) => (
            <div key={group.category} className="border-t border-border pt-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="display text-2xl">{group.category}</h3>
                <span className="num">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <ul className="mt-4">
                {group.items.map((item) => {
                  const project = evidenceFor(item, ordered);
                  return (
                    <li
                      key={item}
                      className="flex items-baseline justify-between gap-4 border-b border-border/60 py-2 last:border-0"
                    >
                      <span className="text-sm">{item}</span>
                      {project ? (
                        <Link
                          to="/work/$slug"
                          params={{ slug: project.slug }}
                          title={project.title}
                          aria-label={`${item} used in ${project.title}`}
                          className="num shrink-0 transition-opacity hover:opacity-70"
                        >
                          {project.num} ↗
                        </Link>
                      ) : (
                        <span className="label shrink-0" aria-hidden>
                          —
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
