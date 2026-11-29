export type Deliverable = { title: string; body: string };

/**
 * Pipeline steps as native disclosure elements: no JavaScript, keyboard and
 * screen-reader behaviour for free, and it still works if hydration fails.
 */
export function Deliverables({ items }: { items: Deliverable[] }) {
  if (items.length === 0) return null;

  return (
    <div className="border-t border-border">
      {items.map((item, index) => (
        <details key={item.title} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-baseline gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <span className="label shrink-0">{String(index + 1).padStart(2, "0")}</span>
            <span className="display flex-1 text-xl leading-snug transition-colors group-hover:text-primary">
              {item.title}
            </span>
            <span className="label shrink-0 group-open:hidden">Open +</span>
            <span className="label hidden shrink-0 group-open:inline">Close −</span>
          </summary>
          <p className="max-w-3xl pb-5 pl-10 text-sm leading-relaxed text-muted-foreground">
            {item.body}
          </p>
        </details>
      ))}
    </div>
  );
}
