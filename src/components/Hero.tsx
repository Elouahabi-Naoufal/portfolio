import { ArrowDownRight } from "lucide-react";
import type { Profile } from "@/lib/content";
import { FACTS } from "@/lib/site";

export function Hero({ profile }: { profile: Profile }) {
  const portrait = profile.photo || "/photos/naoufal.png";
  const portraitAlt = profile.photoAlt || `Portrait of ${profile.name}, ${profile.title}`;
  const portraitTitle = profile.photoTitle || `${profile.name} — ${profile.title}`;
  const portraitCaption = profile.photoCaption || profile.name;

  return (
    <section className="border-b border-border">
      <div className="wrap grid gap-14 py-14 md:grid-cols-12 md:gap-10 md:py-20">
        <div className="md:col-span-8">
          <div className="flex items-center gap-4">
            <span className="label whitespace-nowrap">Portfolio · 2026</span>
            <span className="h-px flex-1 bg-border" aria-hidden />
            <span className="num whitespace-nowrap">N° 01</span>
          </div>

          <p className="label mt-12">
            {profile.name} — {profile.location}
          </p>

          <h1 className="display mt-4 text-[clamp(3.1rem,8vw,7rem)] leading-[0.9]">
            I make data
            <br />
            <em className="italic text-primary">trustworthy.</em>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Fifth-year Data Science &amp; AI student at EMSI Tanger. I build pipelines,
            probabilistic matching systems and small products — the unglamorous infrastructure that
            makes data usable.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-solid">
              Selected work <ArrowDownRight className="h-3.5 w-3.5" aria-hidden />
            </a>
            <a href={`mailto:${profile.email}`} className="btn">
              Email me
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-border pt-5">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em]">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              {profile.availability}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
              Tanger · remote or relocation
            </p>
          </div>
        </div>

        <aside className="md:col-span-4 md:border-l md:border-border md:pl-8">
          <figure>
            <img
              src={portrait}
              alt={portraitAlt}
              title={portraitTitle}
              className="aspect-square w-full border border-border object-cover"
              width={640}
              height={640}
              loading="eager"
            />
            <figcaption className="label mt-3 flex items-baseline justify-between gap-3">
              <span>{portraitCaption}</span>
              <span>EMSI · 2026</span>
            </figcaption>
          </figure>

          <dl className="mt-9 border-y border-border">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline justify-between border-b border-border py-3 last:border-0"
              >
                <dt className="label">{fact.label}</dt>
                <dd className="display text-2xl leading-none text-primary">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Currently reading about record linkage and building a homelab that stays up.
          </p>
        </aside>
      </div>
    </section>
  );
}
