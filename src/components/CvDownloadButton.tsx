import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { downloadPdf } from "@/lib/download";
import { getCvs, type CvFiles } from "@/lib/content";

const FILENAMES: Record<string, string> = {
  en: "Naoufal_Elouahabi_CV_EN.pdf",
  fr: "Naoufal_Elouahabi_CV_FR.pdf",
};
const LABELS: Record<string, string> = { en: "English", fr: "Français" };

let cache: Promise<CvFiles> | null = null;
function loadCvs(): Promise<CvFiles> {
  cache ??= getCvs();
  return cache;
}

type Props = { className?: string; label?: string };

/** CV button with a small language menu; falls back to the /cv page. */
export function CvDownloadButton({ className = "btn", label = "Download CV" }: Props) {
  const [open, setOpen] = useState(false);
  const [cvs, setCvs] = useState<CvFiles | undefined>(undefined);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    loadCvs().then((value) => {
      if (alive) setCvs(value);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  if (cvs && !cvs.en && !cvs.fr) {
    return (
      <Link to="/cv" className={className}>
        {label}
      </Link>
    );
  }

  const available = (["en", "fr"] as const).filter((language) => cvs?.[language]);

  return (
    <div className="relative inline-block" ref={wrap}>
      <button
        type="button"
        className={className}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
      >
        {label}
      </button>
      {open && (
        <div
          role="menu"
          className="absolute left-0 top-full z-50 mt-2 w-52 border border-border bg-card"
        >
          {!cvs && <p className="label px-4 py-3">Loading…</p>}
          {available.map((language) => (
            <button
              key={language}
              type="button"
              role="menuitem"
              className="block w-full border-b border-border px-4 py-3 text-left font-mono text-[11px] uppercase tracking-[0.1em] hover:bg-muted hover:text-primary"
              onClick={() => {
                setOpen(false);
                const url = cvs?.[language];
                if (url) void downloadPdf(url, FILENAMES[language]!);
              }}
            >
              {LABELS[language]} ↓
            </button>
          ))}
          <Link
            to="/cv"
            className="label block px-4 py-3 hover:text-primary"
            onClick={() => setOpen(false)}
          >
            View online ↗
          </Link>
        </div>
      )}
    </div>
  );
}
