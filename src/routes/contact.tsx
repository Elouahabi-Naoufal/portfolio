import { createFileRoute, Link } from "@tanstack/react-router";
import { CustomSection } from "@/components/Blocks";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { SectionLabel } from "@/components/SectionLabel";
import {
  getPage,
  getProfile,
  getSections,
  sectionIndex,
  visibleSections,
  type Profile,
  type Section,
} from "@/lib/content";
import { canonicalLink, SITE_URL } from "@/lib/site";

function structuredData(profile: Profile) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    url: SITE_URL,
    sameAs: [profile.github, profile.linkedin].filter(Boolean),
    address: { "@type": "PostalAddress", addressLocality: profile.location },
  };
}

export const Route = createFileRoute("/contact")({
  loader: async () => {
    const [profile, page, sections] = await Promise.all([
      getProfile(),
      getPage("contact"),
      getSections("contact"),
    ]);
    return { profile, page, sections };
  },
  head: ({ loaderData }) => {
    const page = loaderData?.page;
    return {
      meta: [
        { title: page?.seoTitle ?? "" },
        { name: "description", content: page?.seoDescription ?? "" },
        { property: "og:title", content: page?.seoTitle ?? "" },
        { property: "og:description", content: page?.seoDescription ?? "" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [canonicalLink("/contact")],
      scripts: loaderData
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify(structuredData(loaderData.profile)),
            },
          ]
        : [],
    };
  },
  component: Contact,
});

function Contact() {
  const { profile, sections } = Route.useLoaderData();

  const ordered = visibleSections(sections);
  const indices = sectionIndex(ordered);

  const renderSection = (section: Section) => {
    const index = indices.get(section.key) ?? "";
    switch (section.key) {
      case "contact":
        return <ContactSection profile={profile} section={section} index={index} />;
      case "faq":
        return <FaqSection section={section} index={index} />;
      default:
        return <CustomSection section={section} />;
    }
  };

  return <>{ordered.map((section) => renderSection(section))}</>;
}

function ContactSection({
  profile,
  section,
  index,
}: {
  profile: Profile;
  section: Section;
  index: string;
}) {
  return (
    <section className="wrap py-14 md:py-20">
      <div className="grid gap-14 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
          <h1 className="display mt-3 text-6xl leading-[0.95] md:text-7xl">
            {section.title} <em className="italic text-primary">{section.titleAccent}</em>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            {section.intro}
          </p>

          <dl className="mt-10 border-t border-border">
            <div className="border-b border-border py-4">
              <dt className="label">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${profile.email}`} className="link text-sm">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div className="border-b border-border py-4">
              <dt className="label">Location</dt>
              <dd className="mt-1 text-sm">
                {profile.location} · {profile.workPreference}
              </dd>
            </div>
            <div className="border-b border-border py-4">
              <dt className="label">Response</dt>
              <dd className="mt-1 text-sm">{profile.responseTime}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <a href={profile.github} target="_blank" rel="noreferrer" className="link text-sm">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link text-sm">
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
            <ContactForm email={profile.email} />
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection({ section, index }: { section: Section; index: string }) {
  return (
    <section className="border-t border-border">
      <div className="wrap py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
            <h2 className="display mt-3 text-4xl">{section.title}</h2>
          </div>
          <div className="md:col-span-8">
            <Faq items={section.items} />
          </div>
        </div>
      </div>
    </section>
  );
}
