import type { Section } from "@/lib/content";
import { SectionLabel } from "./SectionLabel";

export function ProcessSection({ section, index }: { section: Section; index: string }) {
  const services = section.items.filter((item) => item.group === "services");
  const steps = section.items.filter((item) => item.group === "steps");

  return (
    <section id="process" className="scroll-mt-20 border-b border-border">
      <div className="wrap py-16 md:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index={index}>{section.eyebrow}</SectionLabel>
            <h2 className="display mt-3 text-5xl md:text-6xl">{section.title}</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {section.intro}
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {services.map((service, position) => (
            <div key={`${service.title}-${position}`} className="border-t border-border pt-4">
              <span className="num">{String(position + 1).padStart(2, "0")}</span>
              <h3 className="display mt-3 text-2xl">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
              <p className="label mt-5">{service.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-border pt-6">
          <p className="label">Working method</p>
          <ol className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, position) => (
              <li key={`${step.title}-${position}`} className="flex gap-4">
                <span className="display text-3xl leading-none text-accent">
                  {step.label || String(position + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.06em]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
