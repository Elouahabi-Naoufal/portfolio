import { createFileRoute, Link } from "@tanstack/react-router";
import { canonicalLink, SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Naoufal Elouahabi" },
      { name: "description", content: "Reach out about PFE internships or junior data, AI and MLOps roles." },
      { property: "og:title", content: "Contact Naoufal Elouahabi" },
      { property: "og:description", content: "Email, GitHub, LinkedIn and CV." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/contact")],
  }),
  component: Contact,
});

function Contact() {
  const links = [
    { label: "Email", value: SITE.email, href: `mailto:${SITE.email}`, c: "bg-primary/10 text-primary" },
    { label: "GitHub", value: "github.com", href: SITE.github, c: "bg-muted text-foreground", ext: true },
    { label: "LinkedIn", value: "linkedin.com", href: SITE.linkedin, c: "bg-accent/15 text-accent-foreground", ext: true },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <p className="font-mono text-sm text-primary">/contact</p>
      <h1 className="mt-2 text-5xl font-bold md:text-7xl">Let's talk.</h1>
      <p className="mt-5 max-w-lg text-lg text-muted-foreground">Open to PFE internships and junior engineering roles in Morocco and France.</p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {links.map((l) => (
          <a key={l.label} href={l.href} target={l.ext ? "_blank" : undefined} rel={l.ext ? "noreferrer" : undefined} className={`lift block rounded-xl border border-border p-6 ${l.c}`}>
            <p className="font-mono text-xs uppercase opacity-70">{l.label}</p>
            <p className="mt-2 font-display text-2xl font-bold break-all">{l.value} ↗</p>
          </a>
        ))}
        <Link to="/cv" className="lift block rounded-xl border border-border bg-foreground p-6 text-background">
          <p className="font-mono text-xs uppercase opacity-70">CV</p>
          <p className="mt-2 font-display text-2xl font-bold">View & download →</p>
        </Link>
      </div>
    </section>
  );
}
