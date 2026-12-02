import { Link } from "@tanstack/react-router";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import type { Profile } from "@/lib/content";

const NAV = [
  { to: "/", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Writing" },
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
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage may be blocked */
    }
  };
  return { dark, toggle };
}

function ThemeButton({
  dark,
  toggle,
  className = "",
}: {
  dark: boolean;
  toggle: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground ${className}`}
    >
      {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
      <span className="hidden sm:inline">{dark ? "Light" : "Dark"}</span>
    </button>
  );
}

export function Header({ profile }: { profile: Profile }) {
  const [open, setOpen] = useState(false);
  const { dark, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/92 backdrop-blur-sm">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex items-baseline gap-3" aria-label={`${profile.name} — home`}>
          <span className="display text-xl leading-none">
            {profile.name}
            <span className="text-primary">.</span>
          </span>
          <span className="label hidden sm:inline">Data &amp; AI</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{
                className:
                  "font-mono text-[11px] uppercase tracking-[0.12em] text-foreground underline decoration-primary decoration-2 underline-offset-[6px]",
              }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
          <ThemeButton dark={dark} toggle={toggle} />
          <Link to="/cv" className="btn">
            CV
          </Link>
        </nav>

        <div className="flex items-center gap-5 md:hidden">
          <ThemeButton dark={dark} toggle={toggle} />
          <button
            type="button"
            className="font-mono text-[11px] uppercase tracking-[0.12em]"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-background md:hidden"
        >
          <div className="wrap py-2">
            {[...NAV, { to: "/cv", label: "CV" } as const].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-border py-4 last:border-0"
              >
                <span className="display text-3xl">{item.label}</span>
                <span className="label">↗</span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display text-3xl">{profile.name}</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            {profile.title} · {profile.location}
          </p>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
            {profile.availability}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <p className="label mb-1">Index</p>
          {[...NAV, { to: "/cv", label: "CV" } as const].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="w-fit text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-2 text-sm">
          <p className="label mb-1">Elsewhere</p>
          <a
            href={`mailto:${profile.email}`}
            className="w-fit text-muted-foreground hover:text-foreground"
          >
            Email
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="w-fit text-muted-foreground hover:text-foreground"
          >
            GitHub ↗
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="w-fit text-muted-foreground hover:text-foreground"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className="wrap flex flex-col gap-2 border-t border-border py-6 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Set in Newsreader &amp; Inter Tight · TanStack Start · PocketBase</p>
      </div>
    </footer>
  );
}
