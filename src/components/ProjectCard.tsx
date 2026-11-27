import { Link } from "@tanstack/react-router";
import type { Project } from "@/lib/site";

const NODES: [number, number][] = [[30, 30], [60, 80], [40, 100], [150, 30], [170, 70], [130, 90]];
const coverBg: Record<string, string> = {
  blue: "bg-primary/15",
  steel: "bg-secondary",
  paper: "bg-muted",
  amber: "bg-amber/30",
  coral: "bg-coral/20",
  green: "bg-green/20",
  violet: "bg-violet/20",
  ink: "bg-foreground text-background",
};

export function ProjectCover({ p, big }: { p: Project; big?: boolean | undefined }) {
  const coverBgClass = p.coverImage ? "bg-muted" : coverBg[p.cover] ?? "bg-muted";
  return (
    <div className={`relative overflow-hidden border-b border-border ${coverBgClass} ${p.coverImage ? "h-auto min-h-40" : big ? "h-64 md:h-80" : "h-48"}`}>
      {p.coverImage ? (
        <img src={p.coverImage} alt={p.title} className="w-full object-contain" loading="eager" />
      ) : p.photo ? (
        <img
          src={p.photo}
          alt={p.title}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
      ) : null}
      {!p.coverImage && (
        <span className="absolute left-5 top-4 font-display text-6xl font-bold text-foreground/80 md:text-7xl">{p.num}</span>
      )}
      {p.slug === "entity-resolution" && (
        <svg viewBox="0 0 200 120" className="absolute bottom-3 right-3 h-3/4 opacity-60" aria-hidden>
          {NODES.map(([x, y], i) => (
            <line key={i} x1={x} y1={y} x2={i < 3 ? 90 : 120} y2={60} stroke="currentColor" strokeWidth="1.5" />
          ))}
          <circle cx="90" cy="60" r="8" className="fill-primary" />
          <circle cx="120" cy="60" r="8" className="fill-card" stroke="currentColor" strokeWidth="1.5" />
          {NODES.map(([x, y], i) => (
            <rect key={i} x={x - 5} y={y - 5} width="10" height="10" className="fill-card" stroke="currentColor" strokeWidth="1.5" />
          ))}
        </svg>
      )}
      {p.slug === "dataops-platform" && (
        <div className="absolute bottom-4 right-4 flex flex-col items-end gap-1.5 font-mono text-xs" aria-hidden>
          {["raw", "staging", "marts"].map((l, i) => (
            <div key={l} className="flex items-center gap-2">
              <span className="rounded border border-border bg-card px-2 py-1" style={{ width: 70 + i * 30 }}>{l}</span>
            </div>
          ))}
          <span className="rounded border border-border bg-primary px-2 py-1 text-primary-foreground">15 DAGs →</span>
        </div>
      )}
      {p.upcoming && (
        <span className="absolute bottom-4 right-4 rotate-[-4deg] rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs">coming soon</span>
      )}
    </div>
  );
}

export function ProjectCard({ p, big }: { p: Project; big?: boolean | undefined }) {
  return (
    <Link to="/work/$slug" params={{ slug: p.slug }} className="card group block overflow-hidden">
      <ProjectCover p={p} big={big} />
      <div className="p-5">
        <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">{p.org}</p>
        <h3 className="mt-1 font-display text-xl font-bold leading-tight">{p.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
        <div className="mt-5 flex items-center justify-between">
          <p className="text-sm font-semibold text-primary group-hover:underline">
            {p.upcoming ? "Peek at the slot →" : "Read case study →"}
          </p>
          {p.github && (
            <span className="font-mono text-xs text-muted-foreground">↗ github</span>
          )}
        </div>
      </div>
    </Link>
  );
}
