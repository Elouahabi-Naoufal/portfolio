import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ = [
  {
    q: "Are you available for a PFE internship?",
    a: "Yes. I'm looking for a PFE internship and junior roles in data engineering, AI/ML or MLOps, in Morocco or France. I can start with a short call to scope the fit.",
  },
  {
    q: "Do you work remotely or relocate?",
    a: "Both are possible. I'm based in Tangier, open to on-site in Morocco, remote work, or relocation to France for the right role.",
  },
  {
    q: "What kind of projects can you take on?",
    a: "Batch and streaming pipelines, warehouse modelling, ML models with evaluation and deployment, BI dashboards, and internal tools that sit on top of the data.",
  },
  {
    q: "How do you usually start?",
    a: "We clarify the problem and the constraint first, then I propose the smallest system that solves it. No big upfront architecture before the data is understood.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-border rounded-xl border border-border bg-card">
      {FAQ.map((item, i) => {
        const expanded = open === i;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(expanded ? null : i)}
                aria-expanded={expanded}
                aria-controls={`faq-panel-${i}`}
                id={`faq-button-${i}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display font-semibold hover:bg-muted/50"
              >
                {item.q}
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${expanded ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-button-${i}`}
              hidden={!expanded}
              className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
