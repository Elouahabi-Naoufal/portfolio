import { createFileRoute, Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { canonicalLink, SITE, SITE_URL } from "@/lib/site";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: SITE.name,
    url: SITE_URL,
    email: `mailto:${SITE.email}`,
    jobTitle: "Data & AI Engineering Student",
    description:
      "5th-year Data Science & Artificial Intelligence student at EMSI Tanger, building data pipelines, entity resolution and AI systems.",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "EMSI — École Marocaine des Sciences de l'Ingénieur",
    },
    address: { "@type": "PostalAddress", addressLocality: "Tanger", addressCountry: "MA" },
    sameAs: [SITE.github, SITE.linkedin],
  },
};

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Naoufal Elouahabi" },
      {
        name: "description",
        content: "Reach out about PFE internships or junior data, AI and MLOps roles.",
      },
      { property: "og:title", content: "Contact Naoufal Elouahabi" },
      { property: "og:description", content: "Email, GitHub, LinkedIn and CV." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/contact")],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(STRUCTURED_DATA),
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="font-mono text-sm text-primary">/contact</p>
          <h1 className="mt-2 text-4xl font-bold leading-[1.05] md:text-6xl">Let's talk.</h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Open to PFE internships and junior engineering roles in Morocco and France — and to
            interesting data problems in general.
          </p>

          <a
            href={`mailto:${SITE.email}`}
            className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline"
          >
            <Mail className="h-4 w-4" /> {SITE.email}
          </a>

          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" /> Tanger, Morocco
          </div>

          <div className="mt-8 flex gap-3">
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <Link
              to="/cv"
              className="inline-flex h-10 items-center rounded-lg border border-border px-4 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              CV
            </Link>
          </div>

          <div className="mt-10 rounded-xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Response time</p>
            <p className="mt-1">
              Usually within 24–48 hours. For internships, mention the start date and duration.
            </p>
          </div>
        </div>

        <ContactForm />
      </div>

      <div className="mt-20">
        <p className="font-mono text-sm text-primary">/faq</p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">Common questions</h2>
        <div className="mt-6">
          <Faq />
        </div>
      </div>
    </section>
  );
}
