import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getArticle } from "@/lib/content";
import { renderMd } from "@/lib/markdown";
import { canonicalLink, formatDate } from "@/lib/site";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const article = await getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  staleTime: 30_000,
  head: ({ loaderData, params }) => {
    const article = loaderData?.article;
    const title = article
      ? `${article.seoTitle || article.title} — Naoufal Elouahabi`
      : "Article not found";
    return {
      meta: [
        { title },
        {
          name: "description",
          content: article?.seoDescription || article?.excerpt || "Article not found",
        },
        { property: "og:title", content: title },
        { property: "og:description", content: article?.excerpt ?? "Article not found" },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(article ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: [canonicalLink(`/blog/${params.slug}`)],
    };
  },
  notFoundComponent: () => (
    <section className="wrap py-24">
      <p className="label">404 / Article</p>
      <h1 className="display mt-4 text-6xl">No such article.</h1>
      <Link to="/blog" className="btn mt-8">
        All writing
      </Link>
    </section>
  ),
  component: ArticlePage,
});

function ArticlePage() {
  const { article } = Route.useLoaderData();

  return (
    <article className="wrap py-12 md:py-16">
      <Link to="/blog" className="label transition-colors hover:text-foreground">
        ← All writing
      </Link>

      <header className="mt-10 max-w-3xl">
        <div className="label flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{formatDate(article.publishedAt)}</span>
          {article.readingTime && (
            <>
              <span aria-hidden>·</span>
              <span>{article.readingTime}</span>
            </>
          )}
          {article.category && (
            <>
              <span aria-hidden>·</span>
              <span>{article.category}</span>
            </>
          )}
        </div>
        <h1 className="display mt-4 text-5xl leading-[0.98] md:text-7xl">{article.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{article.excerpt}</p>
      </header>

      {article.coverImage && (
        <img
          src={article.coverImage}
          alt=""
          className="mt-10 w-full border border-border"
          loading="eager"
        />
      )}

      <div
        className="prose mt-10 max-w-3xl text-lg"
        dangerouslySetInnerHTML={{ __html: renderMd(article.content) }}
      />

      <footer className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6">
        {article.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
        {article.projectSlug && (
          <Link
            to="/work/$slug"
            params={{ slug: article.projectSlug }}
            className="link ml-auto font-mono text-[11px] uppercase tracking-[0.1em]"
          >
            Related case study ↗
          </Link>
        )}
      </footer>
    </article>
  );
}
