const FAQ = [
  {
    q: "Are you available for a PFE internship?",
    a: "Yes. I'm looking for a PFE internship or junior role in data engineering, AI/ML or MLOps, in Morocco or France. A short call is enough to scope the fit.",
  },
  {
    q: "Do you work remotely or relocate?",
    a: "Both are possible. I'm based in Tanger, open to on-site work in Morocco, remote work, or relocation to France for the right role.",
  },
  {
    q: "What kind of projects can you take on?",
    a: "Batch and streaming pipelines, warehouse modelling, ML models with evaluation and deployment, BI dashboards, and internal tools that sit on top of the data.",
  },
  {
    q: "How do you usually start?",
    a: "Clarify the problem and the constraint first, then propose the smallest system that solves it. No large upfront architecture before the data is understood.",
  },
];

export function Faq() {
  return (
    <div className="border-t border-border">
      {FAQ.map((item) => (
        <details key={item.q} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <span className="display text-xl leading-snug transition-colors group-hover:text-primary">
              {item.q}
            </span>
            <span className="label shrink-0 group-open:hidden">+</span>
            <span className="label hidden shrink-0 group-open:inline">−</span>
          </summary>
          <p className="max-w-2xl pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
