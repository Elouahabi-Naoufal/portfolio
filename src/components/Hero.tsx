import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail } from "lucide-react";
import { SITE } from "@/lib/site";
import { TypingRoles } from "./TypingRoles";

const ROLES = ["data pipelines", "ML systems", "entity resolution engines", "streaming platforms"];

const STATS = [
  { k: "Projects", v: "36" },
  { k: "Internships", v: "2" },
  { k: "Articles", v: "4" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A] text-[#F8FAFC]">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{ background: "#4F46E5" }}
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.35fr_1fr] md:items-center md:py-24">
        <div>
          <p className="font-mono text-sm text-[#94A3B8]">{SITE.name} · Morocco</p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
            I build{" "}
            <span className="text-[#818CF8]">
              <TypingRoles roles={ROLES} />
            </span>
            <br className="hidden sm:block" />
            that people can trust.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#CBD5E1] md:text-lg">
            5th-year Data Science &amp; AI student at EMSI Tanger. I turn messy data, complex
            workflows and technical ideas into useful, reliable systems.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA]"
            >
              View work <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-white/40 hover:bg-white/5"
            >
              <Mail className="h-4 w-4" /> Contact me
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-[#94A3B8]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden />
              Open to PFE / junior roles
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#818CF8]" aria-hidden />
              Tanger, Morocco · remote or relocation
            </span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xs">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl ring-1 ring-white/10">
            <img
              src="/photos/naoufal.png"
              alt="Naoufal Elouahabi"
              className="aspect-square w-full object-cover"
              loading="eager"
              width={640}
              height={640}
            />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 text-center">
            {STATS.map((s) => (
              <div key={s.k} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="font-display text-2xl font-bold text-[#818CF8]">{s.v}</p>
                <p className="font-mono text-[11px] text-[#94A3B8]">{s.k}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
