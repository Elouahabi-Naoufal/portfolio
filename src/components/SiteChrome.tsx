import { useRouterState } from "@tanstack/react-router";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { formatCopyright, type NavItem, type Profile, type Settings } from "@/lib/content";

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

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function externalProps(item: NavItem) {
  return item.external || /^https?:|^mailto:|^tel:/.test(item.href)
    ? { target: "_blank", rel: "noreferrer" }
    : {};
}

export function Header({
  profile,
  settings,
  nav,
}: {
  profile: Profile;
  settings: Settings;
  nav: NavItem[];
}) {
  const [open, setOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  const items = nav
    .filter((item) => item.area === "header" && item.visible)
    .sort((a, b) => a.order - b.order);
  const links = items.filter((item) => item.variant !== "button");
  const buttons = items.filter((item) => item.variant === "button");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/92 backdrop-blur-sm">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a
          href="/"
          className="flex items-baseline gap-3"
          aria-label={`${settings.siteName} — home`}
        >
          {settings.logo ? (
            <img src={settings.logo} alt={settings.siteName} className="h-8 w-auto" />
          ) : (
            <span className="display text-xl leading-none">
              {settings.siteName}
              <span className="text-primary">.</span>
            </span>
          )}
          {settings.siteTagline ? (
            <span className="label hidden sm:inline">{settings.siteTagline}</span>
          ) : null}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {links.map((item) => (
            <a
              key={item.id}
              href={item.href}
              {...externalProps(item)}
              className={
                isActive(pathname, item.href)
                  ? "font-mono text-[11px] uppercase tracking-[0.12em] text-foreground underline decoration-primary decoration-2 underline-offset-[6px]"
                  : "font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
              }
            >
              {item.label}
            </a>
          ))}
          <ThemeButton dark={dark} toggle={toggle} />
          {buttons.map((item) => (
            <a key={item.id} href={item.href} {...externalProps(item)} className="btn">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5 md:hidden">
          <ThemeButton dark={dark} toggle={toggle} />
          <button
            type="button"
            className="font-mono text-[11px] uppercase tracking-[0.12em]"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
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
            {items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                {...externalProps(item)}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-border py-4 last:border-0"
              >
                <span className="display text-3xl">{item.label}</span>
                <span className="label">↗</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer({
  profile,
  settings,
  nav,
}: {
  profile: Profile;
  settings: Settings;
  nav: NavItem[];
}) {
  const items = nav
    .filter((item) => item.area === "footer" && item.visible)
    .sort((a, b) => a.order - b.order);
  const groups = [...new Set(items.map((item) => item.group).filter(Boolean))];

  return (
    <footer className="mt-24 border-t border-border">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="display text-3xl">{settings.siteName}</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            {settings.siteTagline}
            {profile.location ? ` · ${profile.location}` : ""}
          </p>
          {profile.availability ? (
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              {profile.availability}
            </p>
          ) : null}
        </div>

        {groups.map((group) => (
          <nav key={group} aria-label={group} className="flex flex-col gap-2 text-sm">
            <p className="label mb-1">{group}</p>
            {items
              .filter((item) => item.group === group)
              .map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  {...externalProps(item)}
                  className="w-fit text-muted-foreground hover:text-foreground"
                >
                  {item.label}
                  {item.external || /^https?:/.test(item.href) ? " ↗" : ""}
                </a>
              ))}
          </nav>
        ))}
      </div>

      <div className="wrap flex flex-col gap-2 border-t border-border py-6 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>{formatCopyright(settings)}</p>
        {settings.footerNote ? <p>{settings.footerNote}</p> : null}
      </div>
    </footer>
  );
}
