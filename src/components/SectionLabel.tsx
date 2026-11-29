import type { ReactNode } from "react";

/**
 * Section marker: an orange index numeral, a hairline slash, then the label.
 * The orange is reserved for numerals and counts across the whole site, so it
 * always means "position" rather than decoration.
 */
export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="label flex items-baseline gap-2">
      <span className="num">{index}</span>
      <span aria-hidden className="text-border">
        /
      </span>
      <span>{children}</span>
    </p>
  );
}
