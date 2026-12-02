import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Certification } from "@/lib/content";

/**
 * Keeps the open certificate in state and locks the page while the viewer is
 * open, so closing it lands the visitor back exactly where they were.
 */
export function useCertificateViewer() {
  const [active, setActive] = useState<Certification | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((cert: Certification) => {
    triggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setActive(cert);
  }, []);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const { body, documentElement } = document;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;

    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
      triggerRef.current?.focus();
    };
  }, [active, close]);

  return { active, open, close };
}

/** Full-screen in-page viewer for a certificate PDF. */
export function CertificateViewer({
  cert,
  onClose,
}: {
  cert: Certification | null;
  onClose: () => void;
}) {
  if (!cert?.pdf) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-black/70 p-3 backdrop-blur-sm md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.name} certificate`}
    >
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 rounded-t-xl border border-border bg-background px-4 py-3">
        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </button>
        <p className="hidden truncate text-sm font-medium sm:block">{cert.name}</p>
        <a
          href={cert.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="hidden sm:inline">Open in new tab</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
      <div className="mx-auto w-full max-w-5xl flex-1 overflow-hidden rounded-b-xl border border-t-0 border-border bg-white">
        <iframe
          src={`${cert.pdf}#view=FitH`}
          title={`${cert.name} certificate (PDF)`}
          className="h-full min-h-[60vh] w-full"
        />
      </div>
    </div>
  );
}
