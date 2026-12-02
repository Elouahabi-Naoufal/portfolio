import type { SectionItem } from "@/lib/content";

export function Faq({ items }: { items: SectionItem[] }) {
  return (
    <div className="border-t border-border">
      {items.map((item, index) => (
        <details key={`${item.title}-${index}`} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <span className="display text-xl leading-snug transition-colors group-hover:text-primary">
              {item.title}
            </span>
            <span className="label shrink-0 group-open:hidden">+</span>
            <span className="label hidden shrink-0 group-open:inline">−</span>
          </summary>
          <p className="max-w-2xl pb-5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
        </details>
      ))}
    </div>
  );
}
