import type { Experience as ExperienceItem } from "@/lib/content";
import { SectionLabel } from "./SectionLabel";

export function Experience({ items, index = "03" }: { items: ExperienceItem[]; index?: string }) {
  const sorted = [...items].sort((a, b) => a.order - b.order);
  if (!sorted.length) return null;

  return (
    <section id="experience" className="scroll-mt-20 border-b border-border">
      <div className="wrap py-16 md:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index={index}>Experience</SectionLabel>
            <h2 className="display mt-3 text-5xl md:text-6xl">Where I&rsquo;ve worked</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Internships where I owned a real system, from the data to the interface.
          </p>
        </div>

        <ol className="mt-12 border-t border-border">
          {sorted.map((item) => (
            <li
              key={`${item.company}-${item.period}`}
              className="grid gap-4 border-b border-border py-7 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-3">
                <p className="label">{item.period}</p>
                {item.location ? (
                  <p className="mt-1 text-xs text-muted-foreground">{item.location}</p>
                ) : null}
              </div>
              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="display text-2xl">{item.role}</h3>
                  {item.current ? (
                    <span className="label rounded-full border border-border px-2 py-0.5 text-primary">
                      Current
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-primary">
                  {item.company}
                </p>
                <ul className="mt-4 space-y-2">
                  {item.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
