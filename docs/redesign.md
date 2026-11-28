# Portfolio redesign — how the 15 prompts were applied

This site was rebuilt from a library of 15 portfolio prompts. The prompts were
written for four different personas (minimalist developer, creative brand
designer, freelancer, motion-heavy showcase) and several of them contradict each
other — there are four different heroes and three different project layouts in
the set. Rather than implement all of them literally, we merged the strongest
prompt per section and adapted the content to the real data.

Rule followed throughout: **no invented social proof.** Prompt 3 asks for a
"50+ projects delivered" counter and Prompt 11 asks for six client testimonials
with names and companies. Those were replaced with facts and counts that are
actually verifiable from this repository and the CV.

## Section → prompt mapping

| Section | Prompt used | Where | Adaptation |
| --- | --- | --- | --- |
| Hero | P1 (dark minimalist) + P3 (value proposition) | `src/components/Hero.tsx` | Dark `#0F172A` band, `#4F46E5` accent, subtle grid lines, typing roles, profile photo + stat cards. P1 says "no stock photography" — the owner's own photo is kept (nothing stock). P3's "50+ projects" counter replaced with real facts: 36 projects · 2 internships · 4 articles. |
| Project showcase | P5 (filterable case-study grid) | `src/components/ProjectShowcase.tsx` | Uniform grid, category filter tabs, hover "View case study", scroll reveal. Each card shows category, title, summary, real impact metric, stack chips and a footer. Impact line per card comes from `src/lib/highlights.ts` (real metrics only). |
| Case-study page | P8 (detail-first layout) + portfolio conventions | `src/routes/work.$slug.tsx` | Detail-first layout restructured around the way working engineers present projects: Role/Discipline/Links meta bar, "In one line" TL;DR, The problem, What I built, How it works, Results, Architecture, Key decisions, Stack, Source & links, next project. |
| About | P9 (story-driven) | `src/routes/about.tsx` | Real narrative: why data, the Office des Changes project, one-sentence philosophy, outside work. Photo + downloadable resume. |
| Skills | P10 (constellation) | `src/components/SkillsConstellation.tsx` | Interactive SVG node map, clusters by discipline, node size by depth of use. P10 asks for "years of experience" — a 5th-year student doesn't have meaningful years, so hover shows **level + the recent project** where the skill was used instead. |
| Services & process | P12 | `src/components/ProcessSection.tsx` | Three service cards + four-step process with numbered circles on a dotted line. P12 asks for a "starting price" — replaced with a "typical scope" line, since these are internship/junior-role offerings, not freelance packages. |
| Scroll animations | P14 | `src/components/Reveal.tsx`, `src/styles.css` | IntersectionObserver reveals, alternating slide-in for cards, underline slide-in on links, all CSS transforms, under 400 ms. |
| Dark mode | P13 | `src/routes/__root.tsx`, `src/components/SiteChrome.tsx` | Toggle in the nav, system preference on first visit, choice persisted in `localStorage`, tokens adapt. |
| Contact | P15 | `src/routes/contact.tsx`, `src/components/ContactForm.tsx`, `src/components/Faq.tsx` | Two-column layout, form with inline validation and ARIA, FAQ accordion, JSON-LD. |

## How projects are presented (benchmarked against working engineers)

Before restructuring the project pages, I looked at how strong ML/data engineers present
their own projects, and adopted the common shape.

**What the references do**

- **Eugene Yan — [applied-ml](https://github.com/eugeneyan/applied-ml)** frames every
  project with four questions: *how* the problem is framed, *what* techniques worked (and
  what didn't), *why* it works, and *what real-world results* were achieved.
- **Eugene Yan — [prototyping index](https://eugeneyan.com/prototyping)** lists each
  project as one line plus explicit **Code / Demo / Site** links.
- **Eugene Yan — [why have a portfolio](https://eugeneyan.com/writing/data-science-portfolio-how-why-what)**
  stresses that projects should show problem framing, data work, training *and* deployment
  with validation/metrics, and writing — not just framework names.
- **Vicki Boykis — [Viberary retro](https://vickiboykis.com/2024/01/05/retro-on-viberary/)**
  opens with a one-line TL;DR, then: why I built it, the problem framing, architecture
  diagram, tech-stack list, key decisions/trade-offs, deployment story, and takeaways.

**The pattern applied here** — every case study now follows:

1. **Role · Discipline · Links** — labelled up front (code link, or "on request").
2. **In one line** — a TL;DR callout before any detail.
3. **The problem** — what was broken and why it mattered.
4. **What I built** — the system, in plain language.
5. **How it works** — the pipeline, step by step (expandable cards).
6. **Results** — quantified, animated counters (real numbers only).
7. **Architecture & structure** — the flow, end to end.
8. **Key decisions & features** — what made it hold up.
9. **Stack** — the tools.
10. **Source & links** — the repository.

Project cards on the home page carry the same signal at a glance: discipline, **role**
(internship / capstone / personal), title, one-line summary, the headline metric, stack
chips and a "Read case study" footer.

## Prompts that were not implemented, and why

- **P2 (split-screen serif hero)** and **P4 (parallax/glassmorphism hero)** —
  cannot coexist with P1; only one hero can exist. P1 was chosen because it
  suits a data/AI engineer better than a brand designer layout.
- **P3 (light conversion hero)** — its structure was folded into P1 (value
  proposition + two CTAs); only one hero can be the hero.
- **P6 (before/after slider)** and **P7 (timeline)** — alternative project
  layouts that conflict with P5. P5 won.
- **P11 (testimonial wall)** — skipped entirely. There are no real testimonials
  to show, and fabricating six would be a liability in an interview.
- **P15 "budget range selector"** — replaced with a **timeline** selector
  (immediately / within a month / 1–3 months / exploring), which is the honest
  question for an internship conversation.

## Technical notes

- Content is served from PocketBase when `VITE_POCKETBASE_URL` /
  `PUBLIC_POCKETBASE_URL` is set, and falls back to the static library in
  `src/lib/site.ts` otherwise. A project's discipline is derived from `ARCHIVE`
  when the record has none (`withCategory` / `categoryForSlug`), so nothing is
  filtered into a dead tab.
- `CountUp` and `Reveal` are progressive enhancements: the correct value and
  visible content are rendered without JavaScript and only animate once the
  element is actually in view. This keeps the page correct for crawlers and
  avoids content stuck invisible mid-animation.
- The contact form opens the visitor's mail client (`mailto:`) — no backend, no
  data stored, no third-party endpoint.
