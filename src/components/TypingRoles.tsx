import { useEffect, useState } from "react";

/** Typewriter that cycles through roles. Static when reduced motion is on. */
export function TypingRoles({ roles, className = "" }: { roles: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  // Start with the first role fully typed so the headline is never empty.
  const [text, setText] = useState(roles[0] ?? "");
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) {
      setText(roles[0] ?? "");
      return;
    }
    const current = roles[index % roles.length] ?? "";
    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), 1700);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % roles.length);
      return;
    }
    const t = setTimeout(
      () =>
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)),
      deleting ? 40 : 80,
    );
    return () => clearTimeout(t);
  }, [text, deleting, index, roles, reduced]);

  return (
    <span className={className}>
      <span aria-hidden>{text}</span>
      <span aria-hidden className="typing-caret">
        |
      </span>
      <span className="sr-only">{roles.join(", ")}</span>
    </span>
  );
}
