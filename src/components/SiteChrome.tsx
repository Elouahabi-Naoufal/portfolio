import { Link } from "@tanstack/react-router";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

const NAV = [
  { to: "/", label: "Work" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  };
  return { dark, toggle };
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { dark, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="font-display text-lg font-bold tracking-tight">
          {SITE.name.split(" ")[0]!.toLowerCase()}
          <span className="text-primary">.</span>
          <span className="ml-2 hidden font-mono text-xs font-normal text-muted-foreground sm:inline">data &amp; ai eng</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:bg-muted"
              activeProps={{ className: "rounded-md px-3 py-2 text-sm font-medium text-foreground bg-muted" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:text-foreground hover:bg-muted"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link to="/cv" className="btn ml-2 py-2 text-sm">CV ↓</Link>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button className="btn py-2 text-sm" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mnav" className="border-t border-border bg-background md:hidden" aria-label="Mobile">
          {[...NAV, { to: "/cv", label: "CV" } as const].map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block border-b border-border px-5 py-4 font-display text-xl font-semibold">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl font-bold">{SITE.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">Data &amp; AI engineer · EMSI Tanger · Morocco</p>
        </div>
        <div className="flex flex-wrap gap-4 font-mono text-sm text-muted-foreground">
          <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-foreground">email</a>
          <a href={SITE.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">github</a>
          <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">linkedin</a>
          <Link to="/cv" className="transition-colors hover:text-foreground">cv</Link>
        </div>
        <p className="font-mono text-xs text-muted-foreground">© {new Date().getFullYear()} · Built by hand</p>
      </div>
    </footer>
  );
}
