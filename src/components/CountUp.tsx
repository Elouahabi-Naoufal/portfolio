import { useEffect, useRef, useState } from "react";

/**
 * Animates a number when it scrolls into view.
 *
 * The final value is rendered on the server and kept as the initial state, so
 * the number is always correct without JavaScript and in the first paint.
 * Animation only starts once the element actually intersects the viewport, and
 * a timeout guarantees the final value even if requestAnimationFrame is
 * throttled (background tab, crawler, headless capture).
 */
export function CountUp({
  value,
  suffix = "",
  decimals = 0,
  duration = 1000,
  className = "",
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const p = Math.max(0, Math.min(1, (now - start) / duration));
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          start = 0;
          raf = requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);

    // Safety net: the displayed number can never be left wrong.
    const snap = window.setTimeout(() => setDisplay(value), duration + 2000);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(snap);
    };
  }, [value, duration]);

  const text = display.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {text}
      {suffix}
    </span>
  );
}
