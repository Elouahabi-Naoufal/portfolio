import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CustomSection } from "@/components/Blocks";
import { SectionLabel } from "@/components/SectionLabel";
import { getPage, getSections, visibleSections } from "@/lib/content";
import { canonicalLink } from "@/lib/site";

export const Route = createFileRoute("/p/$slug")({
  loader: async ({ params }) => {
    const page = await getPage(params.slug);
    if (!page) throw notFound();
    const sections = await getSections(params.slug);
    return { page, sections };
  },
  head: ({ loaderData, params }) => {
    const page = loaderData?.page;
    return {
      meta: [
        { title: page?.seoTitle ?? "" },
        { name: "description", content: page?.seoDescription ?? "" },
        { property: "og:title", content: page?.seoTitle ?? "" },
        { property: "og:description", content: page?.seoDescription ?? "" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(page ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: [canonicalLink(`/p/${params.slug}`)],
    };
  },
  notFoundComponent: () => (
    <section className="wrap py-24">
      <p className="label">404 / Page</p>
      <h1 className="display mt-4 text-6xl">No such page.</h1>
      <Link to="/" className="btn mt-8">
        Back home
      </Link>
    </section>
  ),
  component: CustomPage,
});

function CustomPage() {
  const { page, sections } = Route.useLoaderData();

  return (
    <>
      <article className="wrap py-14 md:py-20">
        <SectionLabel index="00">{page.eyebrow}</SectionLabel>
        <h1 className="display mt-3 max-w-4xl text-5xl leading-[0.98] md:text-7xl">
          {page.title}
          {page.titleAccent ? (
            <>
              {" "}
              <em className="italic text-primary">{page.titleAccent}</em>
            </>
          ) : null}
        </h1>

        {page.intro ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {page.intro}
          </p>
        ) : null}

        {page.body ? (
          <div
            className="prose mt-10 max-w-3xl text-lg"
            dangerouslySetInnerHTML={{ __html: page.body }}
          />
        ) : null}
      </article>

      {visibleSections(sections).map((section) => (
        <CustomSection key={section.id} section={section} />
      ))}
    </>
  );
}
