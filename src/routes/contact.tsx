import { createFileRoute, Link } from "@tanstack/react-router";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { SectionLabel } from "@/components/SectionLabel";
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
    scripts: [{ type: "application/ld+json", children: JSON.stringify(STRUCTURED_DATA) }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <section className="wrap py-14 md:py-20">
        <div className="grid gap-14 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionLabel index="01">Contact</SectionLabel>
            <h1 className="display mt-3 text-6xl leading-[0.95] md:text-7xl">
              Let&rsquo;s <em className="italic text-primary">talk.</em>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Open to PFE internships and junior engineering roles in Morocco and France — and to
              interesting data problems in general.
            </p>

            <dl className="mt-10 border-t border-border">
              <div className="border-b border-border py-4">
                <dt className="label">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${SITE.email}`} className="link text-sm">
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div className="border-b border-border py-4">
                <dt className="label">Location</dt>
                <dd className="mt-1 text-sm">{SITE.location} · remote or relocation</dd>
              </div>
              <div className="border-b border-border py-4">
                <dt className="label">Response</dt>
                <dd className="mt-1 text-sm">Usually within 24–48 hours</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <a href={SITE.github} target="_blank" rel="noreferrer" className="link text-sm">
                GitHub ↗
              </a>
              <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="link text-sm">
                LinkedIn ↗
              </a>
              <Link to="/cv" className="link text-sm">
                CV
              </Link>
            </div>
          </div>

          <div className="md:col-span-7 md:border-l md:border-border md:pl-10">
            <p className="label">Project brief</p>
            <h2 className="display mt-3 text-3xl">What are you working on?</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="wrap py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <SectionLabel index="02">FAQ</SectionLabel>
              <h2 className="display mt-3 text-4xl">Common questions</h2>
            </div>
            <div className="md:col-span-8">
              <Faq />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
