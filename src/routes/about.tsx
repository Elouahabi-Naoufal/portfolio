import { createFileRoute, Link } from "@tanstack/react-router";
import { CvDownloadButton } from "@/components/CvDownloadButton";
import { Reveal } from "@/components/Reveal";
import { canonicalLink, TOOLKIT } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About & toolkit — Naoufal Elouahabi" },
      {
        name: "description",
        content: "How I approach data and AI engineering, and the tools I work with.",
      },
      { property: "og:title", content: "About Naoufal Elouahabi" },
      {
        property: "og:description",
        content: "Data & AI engineering student: approach, values and toolkit.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/about")],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:items-start">
        <div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
            <img
              src="/photos/naoufal.png"
              alt="Naoufal Elouahabi"
              className="aspect-square w-full object-cover"
              loading="eager"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
          <div className="mt-6">
            <CvDownloadButton
              className="btn w-full justify-center bg-primary text-primary-foreground"
              label="Download resume"
            />
          </div>
          <p className="mt-4 font-mono text-xs text-muted-foreground">
            Open to Data Engineering · AI Engineering · MLOps — Morocco &amp; France.
          </p>
        </div>

        <div>
          <p className="font-mono text-sm text-primary">/about</p>
          <h1 className="mt-2 text-4xl font-bold leading-[1.05] md:text-6xl">
            Hi, I'm <span className="text-primary">Naoufal</span>.
          </h1>

          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              I got into data through a boring question:{" "}
              <em>why don't two systems agree on the same customer?</em> That question turned into
              an obsession with the unglamorous parts — identity, deduplication, provenance, and
              pipelines that behave the same way twice.
            </p>
            <p>
              The project that shaped how I work was the entity-resolution platform at the Office
              des Changes. The same operator appeared hundreds of times under different spellings,
              and exact matching simply could not solve it. Building a probabilistic pipeline that
              analysts could review and trust taught me more than any course: the model is the easy
              part, the trust is the product.
            </p>
            <p>
              My philosophy is one sentence:{" "}
              <strong className="text-foreground">
                understand the data first, then build the smallest system that holds up.
              </strong>
            </p>
            <p>
              Outside work I run a three-server homelab, write about pipelines and tooling, and keep
              breaking my own infrastructure so production doesn't have to.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <CvDownloadButton
              className="btn bg-primary text-primary-foreground"
              label="Download resume"
            />
            <Link to="/contact" className="btn">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="font-mono text-sm text-primary">/toolkit</p>
          <h2 className="mt-2 text-4xl font-bold md:text-5xl">Toolkit</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLKIT.map((g, i) => {
              const bg = ["bg-primary/10", "bg-muted", "bg-accent/15", "bg-secondary"][i % 4];
              return (
                <Reveal key={g.group} delay={(i % 4) * 70}>
                  <div className={`card h-full p-5 ${bg}`}>
                    <p className="font-mono text-xs uppercase text-muted-foreground">
                      {String(i + 1).padStart(2, "0")} / {g.group}
                    </p>
                    <ul className="mt-4 space-y-1.5 font-display text-lg font-semibold">
                      {g.items.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
