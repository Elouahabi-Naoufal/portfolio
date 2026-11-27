import { createFileRoute } from "@tanstack/react-router";
import { canonicalLink, TOOLKIT } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About & toolkit — Naoufal Elouahabi" },
      { name: "description", content: "How I approach data and AI engineering, and the tools I work with." },
      { property: "og:title", content: "About Naoufal Elouahabi" },
      { property: "og:description", content: "Data & AI engineering student: approach, values and toolkit." },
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
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.3fr]">
        <h1 className="text-5xl font-bold leading-[1.05] md:text-7xl">
          Hi, I'm <span className="text-primary">Naoufal</span>.
        </h1>
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>I'm a 5th-year student at EMSI (École Marocaine des Sciences de l'Ingénieur) in Tanger, in the IIR program — Data Science &amp; Artificial Intelligence.</p>
          <p>I like the unglamorous parts of data work: figuring out which records are really the same thing, making pipelines that run the same way every time, and building the plumbing that lets models actually reach people.</p>
          <p>My approach is simple — understand the data first, keep systems boring and observable, and write things down so the next person can pick them up.</p>
          <p className="font-mono text-sm text-muted-foreground">Looking for: Data Engineering · AI Engineering · MLOps — Morocco & France.</p>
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
                <div key={g.group} className={`card p-5 ${bg}`}>
                  <p className="font-mono text-xs uppercase text-muted-foreground">{String(i + 1).padStart(2, "0")} / {g.group}</p>
                  <ul className="mt-4 space-y-1.5 font-display text-lg font-semibold">
                    {g.items.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
