import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { downloadPdf } from "@/lib/download";
import {
  getCvs,
  getExperience,
  getProfile,
  getProjects,
  getSkills,
  type Experience,
  type Profile,
  type SkillGroup,
} from "@/lib/content";
import { canonicalLink } from "@/lib/site";

export const Route = createFileRoute("/cv")({
  loader: async () => {
    const [cvs, projects, profile, skills, experience] = await Promise.all([
      getCvs(),
      getProjects(),
      getProfile(),
      getSkills(),
      getExperience(),
    ]);
    return { cvs, projects, profile, skills, experience };
  },
  staleTime: 60_000,
  head: () => ({
    meta: [
      { title: "CV — Naoufal Elouahabi" },
      {
        name: "description",
        content:
          "Résumé of Naoufal Elouahabi, 5th-year student at EMSI (IIR) — Data Science & Artificial Intelligence.",
      },
      { property: "og:title", content: "CV — Naoufal Elouahabi" },
      {
        property: "og:description",
        content: "Experience, projects and skills in data and AI engineering.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [canonicalLink("/cv")],
  }),
  component: CV,
});

const LABELS: Record<string, string> = { en: "English", fr: "Français" };
const FILENAMES: Record<string, string> = {
  en: "Naoufal_Elouahabi_CV_EN.pdf",
  fr: "Naoufal_Elouahabi_CV_FR.pdf",
};

function CV() {
  const { cvs, projects, profile, skills, experience } = Route.useLoaderData();
  const [language, setLanguage] = useState<"en" | "fr">("en");

  if (!cvs.en && !cvs.fr) {
    return <HtmlCv profile={profile} skills={skills} experience={experience} projects={projects} />;
  }

  const active = (cvs[language] ? language : cvs.en ? "en" : "fr") as "en" | "fr";
  const src = cvs[active]!;

  return (
    <section className="wrap py-10 md:py-14">
      <div className="flex flex-col gap-6 border-b border-border pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <Link to="/" className="label transition-colors hover:text-foreground">
            ← Back
          </Link>
          <h1 className="display mt-3 text-5xl md:text-6xl">Résumé</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex border border-border" role="group" aria-label="CV language">
            {(["en", "fr"] as const)
              .filter((code) => cvs[code])
              .map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLanguage(code)}
                  aria-pressed={active === code}
                  className={`px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] ${
                    active === code
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {LABELS[code]}
                </button>
              ))}
          </div>
          <button
            type="button"
            className="btn-solid"
            onClick={() => void downloadPdf(src, FILENAMES[active]!)}
          >
            Download PDF ↓
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_230px]">
        <iframe
          key={active}
          src={src}
          title={`${profile.name} — CV (${LABELS[active]})`}
          className="h-[78vh] min-h-[640px] w-full border border-border bg-card"
        />

        <aside className="text-sm">
          <p className="label">Viewing</p>
          <p className="mt-1">{LABELS[active]} CV</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            One page. Switch language with the buttons above, or open the PDF in a new tab.
          </p>
          <a href={src} target="_blank" rel="noreferrer" className="link mt-4 inline-block">
            Open PDF ↗
          </a>
          <p className="label mt-8">Contact</p>
          <a href={`mailto:${profile.email}`} className="link mt-1 inline-block break-all">
            {profile.email}
          </a>
        </aside>
      </div>
    </section>
  );
}

/** Printed fallback if the database holds no PDFs at all. */
function HtmlCv({
  profile,
  skills,
  experience,
  projects,
}: {
  profile: Profile;
  skills: SkillGroup[];
  experience: Experience[];
  projects: Array<{ slug: string; title: string; org: string; summary: string }>;
}) {
  const groups = [...skills].sort((a, b) => a.order - b.order);
  const jobs = [...experience].sort((a, b) => a.order - b.order);

  return (
    <section className="wrap py-12">
      <div className="flex flex-wrap items-baseline justify-between gap-3 print:hidden">
        <Link to="/" className="label">
          ← Back
        </Link>
        <button type="button" onClick={() => window.print()} className="btn">
          Print / save as PDF
        </button>
      </div>

      <article className="mt-8 max-w-3xl">
        <h1 className="display text-6xl">{profile.name}</h1>
        <p className="label mt-3">
          {profile.title} · {profile.location} · {profile.email}
        </p>

        <h2 className="display mt-10 border-t border-border pt-4 text-3xl">Experience</h2>
        <div className="mt-4 space-y-4">
          {jobs.map((job) => (
            <div key={`${job.company}-${job.period}`} className="border-b border-border pb-3">
              <p className="text-base font-semibold">
                {job.role} — {job.company}
              </p>
              <p className="label mt-1">{job.period}</p>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                {job.bullets.map((bullet, i) => (
                  <li key={i}>• {bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="display mt-10 border-t border-border pt-4 text-3xl">Projects</h2>
        <div className="mt-4 space-y-4">
          {projects.map((project) => (
            <div key={project.slug} className="border-b border-border pb-3">
              <p className="text-base font-semibold">
                {project.title} — {project.org}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{project.summary}</p>
            </div>
          ))}
        </div>

        <h2 className="display mt-10 border-t border-border pt-4 text-3xl">Skills</h2>
        <div className="mt-4 space-y-2">
          {groups.map((group) => (
            <p key={group.category} className="text-sm">
              <span className="font-semibold">{group.category}:</span>{" "}
              <span className="text-muted-foreground">{group.items.join(", ")}</span>
            </p>
          ))}
        </div>
      </article>
    </section>
  );
}
