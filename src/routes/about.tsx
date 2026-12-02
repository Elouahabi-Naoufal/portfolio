import { createFileRoute } from "@tanstack/react-router";
import { CustomSection } from "@/components/Blocks";
import { Credentials } from "@/components/Credentials";
import { CvDownloadButton } from "@/components/CvDownloadButton";
import { SectionLabel } from "@/components/SectionLabel";
import {
  getCertifications,
  getEducation,
  getLanguages,
  getPage,
  getProfile,
  getSections,
  getSkills,
  sectionIndex,
  visibleSections,
  type Education,
  type Profile,
  type Section,
  type SkillGroup,
} from "@/lib/content";
import { canonicalLink } from "@/lib/site";

export const Route = createFileRoute("/about")({
  loader: async () => {
    const [profile, skills, education, certifications, languages, page, sections] =
      await Promise.all([
        getProfile(),
        getSkills(),
        getEducation(),
        getCertifications(),
        getLanguages(),
        getPage("about"),
        getSections("about"),
      ]);
    return { profile, skills, education, certifications, languages, page, sections };
  },
  head: ({ loaderData }) => {
    const page = loaderData?.page;
    return {
      meta: [
        { title: page?.seoTitle ?? "" },
        { name: "description", content: page?.seoDescription ?? "" },
        { property: "og:title", content: page?.seoTitle ?? "" },
        { property: "og:description", content: page?.seoDescription ?? "" },
        { property: "og:type", content: "profile" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [canonicalLink("/about")],
    };
  },
  component: About,
});

function About() {
  const { profile, skills, education, certifications, languages, sections } =
    Route.useLoaderData();

  const ordered = visibleSections(sections);
  const indices = sectionIndex(ordered);
  const school = education[0]?.school ?? "";

  const renderSection = (section: Section) => {
    const index = indices.get(section.key) ?? "";
    switch (section.key) {
      case "about":
        return <AboutIntro profile={profile} section={section} school={school} index={index} />;
      case "toolkit":
        return (
          <ToolkitSection
            profile={profile}
            skills={skills}
            education={education}
            section={section}
            index={index}
          />
        );
      case "credentials":
        return (
          <Credentials
            education={education}
            certifications={certifications}
            languages={languages}
            section={section}
            index={index}
          />
        );
      default:
        return <CustomSection section={section} />;
    }
  };

  return <>{ordered.map((section) => renderSection(section))}</>;
}

function AboutIntro({
  profile,
  section,
  school,
  index,
}: {
  profile: Profile;
  section: Section;
  school: string;
  index: string;
}) {
  return (
    <section className="wrap py-14 md:py-20">
      <div className="grid gap-14 md:grid-cols-12 md:gap-12">
        <aside className="md:col-span-4">
          {profile.photo ? (
            <>
              <img
                src={profile.photo}
                alt={profile.photoAlt}
                title={profile.photoTitle}
                className="aspect-square w-full border border-border object-cover"
                width={640}
                height={640}
                loading="eager"
              />
              {profile.photoCaption ? <p className="label mt-3">{profile.photoCaption}</p> : null}
            </>
          ) : null}
          <dl className="mt-6 border-t border-border">
            {(
              [
                ["Based", profile.location],
                ["Studying", `${school} · ${profile.studyLabel}`],
                ["Focus", profile.focus],
                ["Status", profile.availability],
              ] as Array<[string, string]>
            ).map(([label, value]) => (
              <div key={label} className="border-b border-border py-3">
                <dt className="label">{label}</dt>
                <dd className="mt-1 text-sm">{value}</dd>
              </div>
            ))}
          </dl>
          <CvDownloadButton className="btn mt-6 w-full" label="Download CV" />
        </aside>

        <div className="md:col-span-8">
          <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
          <h1 className="display mt-3 text-6xl leading-[0.95] md:text-7xl">
            {section.title} <em className="italic text-primary">{section.titleAccent}</em>.
          </h1>

          <div
            className="prose mt-8 max-w-2xl text-lg"
            dangerouslySetInnerHTML={{ __html: profile.summary }}
          />

          {profile.softSkills.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {profile.softSkills.map((skill) => (
                <li key={skill} className="tag">
                  {skill}
                </li>
              ))}
            </ul>
          )}

          {section.body ? (
            <blockquote
              className="display mt-10 max-w-2xl border-l-2 border-primary pl-5 text-2xl leading-snug md:text-3xl"
              dangerouslySetInnerHTML={{ __html: section.body }}
            />
          ) : null}

          <div className="mt-10 flex flex-wrap gap-3">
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
      </div>
    </section>
  );
}

function ToolkitSection({
  profile,
  skills,
  education,
  section,
  index,
}: {
  profile: Profile;
  skills: SkillGroup[];
  education: Education[];
  section: Section;
  index: string;
}) {
  const groups = [...skills].sort((a, b) => a.order - b.order);
  const school = education[0]?.school ?? "";

  return (
    <section className="border-y border-border">
      <div className="wrap py-16 md:py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
            <h2 className="display mt-3 text-5xl">{section.title}</h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">{section.intro}</p>
        </div>

        <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {groups.map((group, position) => (
            <div key={group.category} className="border-t border-border pt-4">
              <div className="flex items-baseline justify-between">
                <h3 className="display text-2xl">{group.category}</h3>
                <span className="num">{String(position + 1).padStart(2, "0")}</span>
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-x-6">
                {group.items.map((item) => (
                  <li key={item} className="border-b border-border/60 py-2 text-sm last:border-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="label mt-12">
          {school} · {profile.location}
        </p>
      </div>
    </section>
  );
}
