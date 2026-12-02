import { createFileRoute, Link } from "@tanstack/react-router";
import { Credentials } from "@/components/Credentials";
import { CvDownloadButton } from "@/components/CvDownloadButton";
import { SectionLabel } from "@/components/SectionLabel";
import {
  getCertifications,
  getEducation,
  getLanguages,
  getProfile,
  getSkills,
} from "@/lib/content";
import { canonicalLink } from "@/lib/site";

export const Route = createFileRoute("/about")({
  loader: async () => ({
    profile: await getProfile(),
    skills: await getSkills(),
    education: await getEducation(),
    certifications: await getCertifications(),
    languages: await getLanguages(),
  }),
  staleTime: 30_000,
  head: () => ({
    meta: [
      { title: "About — Naoufal Elouahabi" },
      {
        name: "description",
        content:
          "How I approach data and AI engineering, what I studied, and the tools I actually use.",
      },
      { property: "og:title", content: "About Naoufal Elouahabi" },
      {
        property: "og:description",
        content: "Data & AI engineering student: approach, background and toolkit.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/about")],
  }),
  component: About,
});

function About() {
  const { profile, skills, education, certifications, languages } = Route.useLoaderData();
  const portrait = profile.photo || "/photos/naoufal.png";
  const school = education[0]?.school ?? "EMSI Tanger";

  const facts: [string, string][] = [
    ["Based", profile.location],
    ["Studying", `${school} · 5th year`],
    ["Focus", "Data engineering · ML systems · MLOps"],
    ["Status", profile.availability],
  ];

  const groups = [...skills].sort((a, b) => a.order - b.order);
  const softSkills = profile.softSkills ?? [];

  return (
    <>
      <section className="wrap py-14 md:py-20">
        <div className="grid gap-14 md:grid-cols-12 md:gap-12">
          <aside className="md:col-span-4">
            <img
              src={portrait}
              alt={profile.photoAlt || `Portrait of ${profile.name}, ${profile.title}`}
              title={profile.photoTitle || `${profile.name} — ${profile.title}`}
              className="aspect-square w-full border border-border object-cover"
              width={640}
              height={640}
              loading="eager"
            />
            {profile.photoCaption ? (
              <p className="label mt-3">{profile.photoCaption}</p>
            ) : null}
            <dl className="mt-6 border-t border-border">
              {facts.map(([label, value]) => (
                <div key={label} className="border-b border-border py-3">
                  <dt className="label">{label}</dt>
                  <dd className="mt-1 text-sm">{value}</dd>
                </div>
              ))}
            </dl>
            <CvDownloadButton className="btn mt-6 w-full" label="Download CV" />
          </aside>

          <div className="md:col-span-8">
            <SectionLabel index="01">About</SectionLabel>
            <h1 className="display mt-3 text-6xl leading-[0.95] md:text-7xl">
              Hi, I&rsquo;m <em className="italic text-primary">Naoufal</em>.
            </h1>

            <div
              className="prose mt-8 max-w-2xl text-lg"
              dangerouslySetInnerHTML={{ __html: profile.summary }}
            />

            {softSkills.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <li key={skill} className="tag">
                    {skill}
                  </li>
                ))}
              </ul>
            )}

            <blockquote className="display mt-10 max-w-2xl border-l-2 border-primary pl-5 text-2xl leading-snug md:text-3xl">
              Understand the data first, then build the smallest system that holds up.
            </blockquote>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-solid">
                Get in touch
              </Link>
              <Link to="/" hash="work" className="btn">
                See the work
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border">
        <div className="wrap py-16 md:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel index="02">Toolkit</SectionLabel>
              <h2 className="display mt-3 text-5xl">Tools I actually use</h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Grouped by where they sit in a system, not by how impressive the logo looks.
            </p>
          </div>

          <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {groups.map((group, index) => (
              <div key={group.category} className="border-t border-border pt-4">
                <div className="flex items-baseline justify-between">
                  <h3 className="display text-2xl">{group.category}</h3>
                  <span className="num">{String(index + 1).padStart(2, "0")}</span>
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

      <Credentials
        education={education}
        certifications={certifications}
        languages={languages}
        index="03"
      />
    </>
  );
}
