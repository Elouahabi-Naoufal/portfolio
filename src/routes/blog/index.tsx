import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionLabel } from "@/components/SectionLabel";
import { getArticles } from "@/lib/content";
import { canonicalLink, formatDate } from "@/lib/site";

export const Route = createFileRoute("/blog/")({
  loader: async () => ({ articles: await getArticles() }),
  staleTime: 30_000,
  head: () => ({
    meta: [
      { title: "Writing — Naoufal Elouahabi" },
      {
        name: "description",
        content: "Notes on data engineering, AI systems and building things.",
      },
      { property: "og:title", content: "Writing — Naoufal Elouahabi" },
      { property: "og:description", content: "Data engineering, AI, and project deep-dives." },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/blog")],
  }),
  component: BlogList,
});

function BlogList() {
  const { articles } = Route.useLoaderData();

  return (
    <section className="wrap py-14 md:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <SectionLabel index="01">Writing</SectionLabel>
          <h1 className="display mt-3 text-6xl md:text-7xl">Notes</h1>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          Longer explanations of things I had to figure out the hard way.
        </p>
      </div>

      {articles.length === 0 ? (
        <p className="mt-16 text-muted-foreground">Nothing published yet.</p>
      ) : (
        <ol className="mt-14 border-t border-border">
          {articles.map((article) => (
            <li key={article.slug} className="border-b border-border">
              <Link
                to="/blog/$slug"
                params={{ slug: article.slug }}
                className="group grid gap-4 py-8 md:grid-cols-[140px_1fr] md:gap-8"
              >
                <div className="label pt-1.5">
                  <p>{formatDate(article.publishedAt)}</p>
                  <p className="mt-1">{article.readingTime || "Essay"}</p>
                </div>
                <div>
                  <h2 className="display text-3xl leading-tight transition-colors group-hover:text-primary md:text-4xl">
                    {article.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {article.excerpt}
                  </p>
                  {article.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap">
                      {article.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
