import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail } from "lucide-react";
import { SITE } from "@/lib/site";
import { TypingRoles } from "./TypingRoles";

const ROLES = ["data pipelines", "ML systems", "entity resolution engines", "streaming platforms"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A] text-[#F8FAFC]">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{ background: "#4F46E5" }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
        <p className="font-mono text-sm text-[#94A3B8]">{SITE.name} · Morocco</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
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

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs text-[#94A3B8]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden />
            Open to PFE / junior roles
          </span>
          <span>36 projects</span>
          <span>2 internships</span>
          <span>4 articles</span>
        </div>
      </div>
    </section>
  );
}
