import { ArrowDownRight } from "lucide-react";
import type { Profile, Section } from "@/lib/content";

export type HeroFact = { label: string; value: string };

export function Hero({
  profile,
  section,
  facts,
}: {
  profile: Profile;
  section: Section;
  facts: HeroFact[];
}) {
  const year = new Date().getFullYear();

  return (
    <section className="border-b border-border">
      <div className="wrap grid gap-14 py-14 md:grid-cols-12 md:gap-10 md:py-20">
        <div className="md:col-span-8">
          <div className="flex items-center gap-4">
            <span className="label whitespace-nowrap">
              {section.eyebrow} · {year}
            </span>
            <span className="h-px flex-1 bg-border" aria-hidden />
            <span className="num whitespace-nowrap">N° 01</span>
          </div>

          <p className="label mt-12">
            {profile.name} — {profile.location}
          </p>

          <h1 className="display mt-4 text-[clamp(3.1rem,8vw,7rem)] leading-[0.9]">
            {section.title}
            <br />
            <em className="italic text-primary">{section.titleAccent}</em>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {section.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            {section.ctaLabel && section.ctaHref ? (
              <a href={section.ctaHref} className="btn-solid">
                {section.ctaLabel} <ArrowDownRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            ) : null}
            {section.secondaryLabel && section.secondaryHref ? (
              <a href={section.secondaryHref} className="btn">
                {section.secondaryLabel}
              </a>
            ) : null}
          </div>

          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-border pt-5">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em]">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              {profile.availability}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
              {profile.workPreference}
            </p>
          </div>
        </div>

        <aside className="md:col-span-4 md:border-l md:border-border md:pl-8">
          {profile.photo ? (
            <figure>
              <img
                src={profile.photo}
                alt={profile.photoAlt}
                title={profile.photoTitle}
                className="aspect-square w-full border border-border object-cover"
                width={640}
                height={640}
                loading="eager"
              />
              <figcaption className="label mt-3 flex items-baseline justify-between gap-3">
                <span>{profile.photoCaption}</span>
                <span>{profile.portraitBadge}</span>
              </figcaption>
            </figure>
          ) : null}

          <dl className="mt-9 border-y border-border">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline justify-between border-b border-border py-3 last:border-0"
              >
                <dt className="label">{fact.label}</dt>
                <dd className="display text-2xl leading-none text-primary">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{profile.currently}</p>
        </aside>
      </div>
    </section>
  );
}
