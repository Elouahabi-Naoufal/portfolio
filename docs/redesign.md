# Design notes

## What this site is

A recruiter-facing portfolio for data / AI engineering roles. It has one job: let someone
decide in under two minutes whether I can do the work, and give them the evidence if the
answer is yes.

The previous build tried to look impressive. This one tries to look _credible_. The visual
language is deliberately plain and editorial — warm paper, black ink, one rust accent, a serif
display face with a grotesque and a mono — because a technical portfolio should read like a
printed résumé, not a product landing page.

Sources studied before this pass, and what was taken from each:

- **Eugene Yan — [applied-ml](https://github.com/eugeneyan/applied-ml)**: frame every project
  with how the problem was understood, what worked, why, and what resulted.
- **Eugene Yan — [why have a portfolio](https://eugeneyan.com/writing/data-science-portfolio-how-why-what)**:
  show framing, data work, training _and_ deployment with metrics — not a list of frameworks.
- **Vicki Boykis — [Viberary retro](https://vickiboykis.com/2024/01/05/retro-on-viberary/)**:
  lead with a one-line summary, then the problem, the architecture, the trade-offs, the
  deployment, and the honest limitations.
- **Paco Cantón, Rauno Freiberg, Brittany Chiang**: restraint. Generous whitespace, hairline
  rules instead of boxes, a two-colour palette, no animation for its own sake.

## Design system

Two colours, and they both have jobs.

**Navy is the principal colour**, sampled from the suit in the portrait
(`public/photos/naoufal.png`, dominant `#182840`, lifted to `#1b3559` so links read as blue
rather than black). It carries emphasis: the italic in headlines, links, solid buttons, focus
rings, pull-quote rules, the active-nav underline and the brand mark.

**Moss green is the secondary colour.** It is never decorative — it marks position and status
only: section index numerals (`01 / Selected work`), row numbers, method step numerals, tool
counts, the availability dot, the `N° 01` folio. If something is green, it is a number or a
state. (It was rust, which read too much like Claude's terracotta.)

| Token          | Light                  | Dark      | Use                      |
| -------------- | ---------------------- | --------- | ------------------------ |
| `--background` | `#f4f1e9` (warm paper) | `#131210` | page                     |
| `--foreground` | `#17140f` (ink)        | `#ece7db` | text                     |
| `--primary`    | `#1b3559` (navy)       | `#8fb0dd` | emphasis, links, buttons |
| `--accent`     | `#2b5a44` (moss)       | `#8ed0a6` | numerals, marks, status  |
| `--muted`      | `#e9e3d7`              | `#232019` | code, panels             |
| `--border`     | `#d6cfc0`              | `#35312a` | hairlines                |

The favicon follows the same two colours (`public/favicon.svg`: navy tile, moss node).

Type: **Newsreader** for display (headings are set at weight 400 — a serif headline is a
statement; a bold serif is a shout), **Inter Tight** for body copy, **JetBrains Mono** for
labels, numbers and metadata. Labels are uppercase, letter-spaced, and small — they read as
index entries rather than UI chrome.

Deliberately absent: gradients, glassmorphism, drop-shadowed floating cards, purple-on-dark
"AI" branding, emoji, animated counters, stock illustrations, and rounded-corner everything.
Nothing that signals "a template made this".

## Page structure

| Route                  | Sections                                                                                                                                                                            |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                    | Hero · Selected work (filterable) · Toolkit · Scope & method · Archive (36 projects by discipline) · On the desk · Call to action                                                   |
| `/work/:slug`          | Meta (organisation, context, discipline, code) · contents rail · The problem · What I built · How it works · Results · Architecture · Key decisions · Stack · Source · Next project |
| `/about`               | Portrait + facts · narrative · pull quote · toolkit                                                                                                                                 |
| `/blog`, `/blog/:slug` | Writing index · article                                                                                                                                                             |
| `/cv`                  | PDF viewer with language switch, or a printed fallback                                                                                                                              |
| `/contact`             | Contact details · brief form · FAQ                                                                                                                                                  |
| `/policy`              | Privacy and terms                                                                                                                                                                   |

Every section that existed before this pass still exists. Nothing was removed to make the
redesign easier.

## How projects are presented

The card is not the title anymore. Each selected-work row carries discipline, context
(internship / capstone / personal / open source), title, a two-line summary, a real headline
metric taken from the project's own metric list, the stack, and a "read case study" affordance.
The archive repeats the pattern in a denser form: number, title, context, summary, three stack
chips.

"Context" is derived, not stored: `splitOrg()` in `src/lib/site.ts` parses the `org` field
("Office des Changes · Internship") into an organisation and a short label.

Metrics are surfaced verbatim from the database. There is no separate "impact" file inventing
numbers, because there is exactly one place content lives.

## Content pipeline

See [`refactor.md`](refactor.md) for the backend/frontend rework. The short version: one module
(`src/lib/content.ts`) reads PocketBase for every route loader, and falls back to a generated
snapshot (`src/content/snapshot.json`, refreshed with `npm run sync`) when the database is
unreachable.
