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
| Hero | P1 (dark minimalist) + P3 (value proposition) | `src/components/Hero.tsx` | Dark `#0F172A` band, `#4F46E5` accent, subtle grid lines, typing roles. P3's "50+ projects" counter replaced with real facts: 36 projects · 2 internships · 4 articles. |
| Project showcase | P5 (filterable case-study grid) | `src/components/ProjectShowcase.tsx` | Masonry grid, category filter tabs, hover "View case study", scroll reveal. Impact line per card comes from `src/lib/highlights.ts` (real metrics only). |
| Case-study page | P8 (detail-first layout) | `src/routes/work.$slug.tsx` | Full-width cover, overview, challenge/solution side by side, tools row, animated counters, "Next project". The "three screenshots in a lightbox" was adapted to a **deliverables gallery** (`src/components/Deliverables.tsx`) that expands the pipeline steps — there are no real screenshots to show, and inventing them would be dishonest. |
| About | P9 (story-driven) | `src/routes/about.tsx` | Real narrative: why data, the Office des Changes project, one-sentence philosophy, outside work. Photo + downloadable resume. |
| Skills | P10 (constellation) | `src/components/SkillsConstellation.tsx` | Interactive SVG node map, clusters by discipline, node size by depth of use. P10 asks for "years of experience" — a 5th-year student doesn't have meaningful years, so hover shows **level + the recent project** where the skill was used instead. |
| Services & process | P12 | `src/components/ProcessSection.tsx` | Three service cards + four-step process with numbered circles on a dotted line. P12 asks for a "starting price" — replaced with a "typical scope" line, since these are internship/junior-role offerings, not freelance packages. |
| Scroll animations | P14 | `src/components/Reveal.tsx`, `src/styles.css` | IntersectionObserver reveals, alternating slide-in for cards, underline slide-in on links, all CSS transforms, under 400 ms. |
| Dark mode | P13 | `src/routes/__root.tsx`, `src/components/SiteChrome.tsx` | Toggle in the nav, system preference on first visit, choice persisted in `localStorage`, tokens adapt. |
| Contact | P15 | `src/routes/contact.tsx`, `src/components/ContactForm.tsx`, `src/components/Faq.tsx` | Two-column layout, form with inline validation and ARIA, FAQ accordion, JSON-LD. |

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
