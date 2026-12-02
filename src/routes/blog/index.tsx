import { createFileRoute, Link } from "@tanstack/react-router";
import { CustomSection } from "@/components/Blocks";
import { SectionLabel } from "@/components/SectionLabel";
import {
  getArticles,
  getPage,
  getSections,
  sectionIndex,
  visibleSections,
  type Article,
  type Section,
} from "@/lib/content";
import { canonicalLink, formatDate } from "@/lib/site";

export const Route = createFileRoute("/blog/")({
  loader: async () => {
    const [articles, page, sections] = await Promise.all([
      getArticles(),
      getPage("blog"),
      getSections("blog"),
    ]);
    return { articles, page, sections };
  },
  head: ({ loaderData }) => {
    const page = loaderData?.page;
    return {
      meta: [
        { title: page?.seoTitle ?? "" },
        { name: "description", content: page?.seoDescription ?? "" },
        { property: "og:title", content: page?.seoTitle ?? "" },
        { property: "og:description", content: page?.seoDescription ?? "" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [canonicalLink("/blog")],
    };
  },
  component: BlogList,
});

function BlogList() {
  const { articles, sections } = Route.useLoaderData();

  const ordered = visibleSections(sections);
  const indices = sectionIndex(ordered);

  return (
    <>
      {ordered.map((section) =>
        section.key === "list" ? (
          <div key={section.id}>
            <BlogHeader section={section} index={indices.get(section.key) ?? ""} />
            <ArticleList articles={articles} />
          </div>
        ) : (
          <CustomSection key={section.id} section={section} />
        ),
      )}
    </>
  );
}

function BlogHeader({ section, index }: { section: Section; index: string }) {
  return (
    <section className="wrap pt-14 md:pt-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
          <h1 className="display mt-3 text-6xl md:text-7xl">
            {section.title}
            {section.titleAccent ? (
              <>
                {" "}
                <em className="italic text-primary">{section.titleAccent}</em>
              </>
            ) : null}
          </h1>
        </div>
        {section.intro ? (
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{section.intro}</p>
        ) : null}
      </div>
    </section>
  );
}

function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <section className="wrap pb-14 md:pb-20">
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
