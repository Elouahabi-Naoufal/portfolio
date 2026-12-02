import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CustomSection } from "@/components/Blocks";
import { SectionLabel } from "@/components/SectionLabel";
import { downloadPdf } from "@/lib/download";
import {
  getCvs,
  getPage,
  getProfile,
  getSections,
  sectionIndex,
  visibleSections,
  type Section,
} from "@/lib/content";
import { canonicalLink } from "@/lib/site";

export const Route = createFileRoute("/cv")({
  loader: async () => {
    const [cvs, profile, page, sections] = await Promise.all([
      getCvs(),
      getProfile(),
      getPage("cv"),
      getSections("cv"),
    ]);
    return { cvs, profile, page, sections };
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
        { name: "twitter:card", content: "summary" },
      ],
      links: [canonicalLink("/cv")],
    };
  },
  component: CV,
});

const LABELS: Record<string, string> = { en: "English", fr: "Français" };
const FILENAMES: Record<string, string> = {
  en: "Naoufal_Elouahabi_CV_EN.pdf",
  fr: "Naoufal_Elouahabi_CV_FR.pdf",
};

function CV() {
  const { cvs, profile, sections } = Route.useLoaderData();
  const [language, setLanguage] = useState<"en" | "fr">("en");

  const ordered = visibleSections(sections);
  const indices = sectionIndex(ordered);

  return (
    <>
      {ordered.map((section) =>
        section.key === "viewer" ? (
          <CvViewer
            key={section.id}
            cvs={cvs}
            profile={profile}
            section={section}
            index={indices.get(section.key) ?? ""}
            language={language}
            setLanguage={setLanguage}
          />
        ) : (
          <CustomSection key={section.id} section={section} />
        ),
      )}
    </>
  );
}

function CvViewer({
  cvs,
  profile,
  section,
  index,
  language,
  setLanguage,
}: {
  cvs: { en?: string; fr?: string };
  profile: { name: string; email: string };
  section: Section;
  index: string;
  language: "en" | "fr";
  setLanguage: (value: "en" | "fr") => void;
}) {
  if (!cvs.en && !cvs.fr) {
    return (
      <section className="wrap py-10 md:py-14">
        <Link to="/" className="label transition-colors hover:text-foreground">
          ← Back
        </Link>
        <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
        <h1 className="display mt-3 text-5xl md:text-6xl">{section.title}</h1>
        <p className="mt-6 text-muted-foreground">No CV has been uploaded yet.</p>
      </section>
    );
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
          <div className="mt-3">
            <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
          </div>
          <h1 className="display mt-3 text-5xl md:text-6xl">{section.title}</h1>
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
          {section.body ? (
            <div
              className="prose mt-4 leading-relaxed text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: section.body }}
            />
          ) : null}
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
