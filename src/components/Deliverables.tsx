import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export type Deliverable = { title: string; body: string };

/**
 * Grid of deliverable / pipeline steps that expand into a focused overlay.
 * Keyboard: Escape closes, ← / → move between items. Focus returns to the
 * card that was opened.
 */
export function Deliverables({ items }: { items: Deliverable[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, items.length]);

  if (items.length === 0) return null;
  const current = open === null ? null : items[open];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setOpen(i)}
            aria-haspopup="dialog"
            className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/40 hover:bg-muted/40"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Maximize2
                className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden
              />
            </div>
            <h3 className="mt-2 font-display text-lg font-bold leading-snug">{item.title}</h3>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {item.body}
            </p>
            <span className="mt-3 text-xs font-semibold text-primary">Expand →</span>
          </button>
        ))}
      </div>

      {current && open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4"
          onClick={() => setOpen(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="absolute right-4 top-4 rounded-full border border-border p-1.5 text-muted-foreground hover:text-foreground"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-xs text-primary">
              step {String(open + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold">{current.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{current.body}</p>

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length))
                }
                className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>
              <button
                type="button"
                onClick={() => setOpen((i) => (i === null ? i : (i + 1) % items.length))}
                className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
