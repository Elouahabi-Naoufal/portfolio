import type { Section } from "@/lib/content";

/** Renders a content section added in PocketBase (not one of the built-in page blocks). */
export function CustomSection({ section }: { section: Section }) {
  const Heading = () =>
    section.eyebrow || section.title ? (
      <>
        {section.eyebrow ? <p className="label">{section.eyebrow}</p> : null}
        {section.title ? (
          <h2 className="display mt-3 text-4xl md:text-5xl">{section.title}</h2>
        ) : null}
      </>
    ) : null;

  if (section.type === "quote") {
    return (
      <section className="border-b border-border">
        <div className="wrap py-16 md:py-20">
          <blockquote className="display max-w-3xl border-l-2 border-primary pl-5 text-2xl leading-snug md:text-3xl">
            {section.title ? <p>{section.title}</p> : null}
            {section.body ? (
              <footer
                className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] not-italic text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: section.body }}
              />
            ) : null}
          </blockquote>
        </div>
      </section>
    );
  }

  if (section.type === "stats") {
    return (
      <section className="border-b border-border">
        <div className="wrap py-16 md:py-20">
          <Heading />
          <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {section.items.map((item, index) => (
              <div key={`${item.label ?? index}`} className="border-t border-border pt-4">
                <dd className="display text-4xl leading-none text-primary">{item.value ?? ""}</dd>
                <dt className="label mt-2">{item.label ?? item.title ?? ""}</dt>
                {item.text ? (
                  <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
                ) : null}
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  }

  if (section.type === "gallery") {
    return (
      <section className="border-b border-border">
        <div className="wrap py-16 md:py-20">
          <Heading />
          {section.body ? (
            <div
              className="prose mt-4 max-w-2xl"
              dangerouslySetInnerHTML={{ __html: section.body }}
            />
          ) : null}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {section.items
              .filter((item) => item.src)
              .map((item, index) => (
                <figure key={`${item.src}-${index}`}>
                  <img
                    src={item.src}
                    alt={item.alt ?? item.title ?? ""}
                    className="aspect-[4/3] w-full border border-border object-cover"
                  />
                  {item.title || item.text ? (
                    <figcaption className="label mt-2">
                      {item.title}
                      {item.text ? ` — ${item.text}` : ""}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.type === "cta") {
    return (
      <section className="border-b border-border">
        <div className="wrap py-16 md:py-24">
          <div className="grid items-end gap-8 border-t border-border pt-8 md:grid-cols-[1fr_auto]">
            <div>
              <Heading />
              {section.body ? (
                <div
                  className="prose mt-4 max-w-xl"
                  dangerouslySetInnerHTML={{ __html: section.body }}
                />
              ) : null}
            </div>
            <div className="flex flex-wrap gap-3">
              {section.items.map((item, index) =>
                item.href ? (
                  <a
                    key={`${item.href}-${index}`}
                    href={item.href}
                    className={index === 0 ? "btn-solid" : "btn"}
                    {...(/^https?:/.test(item.href) ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {item.label ?? item.title ?? item.href}
                  </a>
                ) : null,
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (section.type === "list") {
    return (
      <section className="border-b border-border">
        <div className="wrap py-16 md:py-20">
          <Heading />
          {section.body ? (
            <div
              className="prose mt-4 max-w-2xl"
              dangerouslySetInnerHTML={{ __html: section.body }}
            />
          ) : null}
          <ul className="mt-10 border-t border-border">
            {section.items.map((item, index) => (
              <li
                key={`${item.title ?? index}`}
                className="flex gap-5 border-b border-border py-4"
              >
                <span className="num shrink-0">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  {item.title ? <p className="display text-xl">{item.title}</p> : null}
                  {item.text ? (
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  ) : null}
                  {item.href ? (
                    <a href={item.href} className="link mt-1 inline-block text-sm">
                      {item.label ?? item.href}
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  // Default: rich text section.
  return (
    <section className="border-b border-border">
      <div className="wrap py-16 md:py-20">
        <Heading />
        {section.body ? (
          <div
            className="prose mt-6 max-w-3xl text-lg"
            dangerouslySetInnerHTML={{ __html: section.body }}
          />
        ) : null}
        {section.items.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-2">
            {section.items.map((item, index) => (
              <li key={`${item.label ?? index}`} className="tag">
                {item.label ?? item.title ?? item.value ?? ""}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
