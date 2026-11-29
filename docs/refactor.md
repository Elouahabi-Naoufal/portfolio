# Refactor — content layer and presentation

## The bug that made the backend look broken

Symptoms reported: "some things do not appear", and project/article content seemed stale.

Cause: the PocketBase URL was read from `VITE_POCKETBASE_URL`, which the build injects into the
**server** bundle only. `src/lib/pb.ts` read it like this:

```ts
if (typeof process !== "undefined") {
  const runtime = process.env?.VITE_POCKETBASE_URL ?? process.env?.PUBLIC_POCKETBASE_URL;
  if (runtime) return runtime.trim() || undefined;
}
return (import.meta.env?.VITE_POCKETBASE_URL as string | undefined)?.trim() || undefined;
```

On the server `process.env` exists, so SSR fetched live data. In the browser, `process` is
undefined, `import.meta.env.VITE_POCKETBASE_URL` was not defined either, so `resolveUrl()` returned
`undefined`. `client()` then returned `null` and every fetch bailed out to the hardcoded arrays.

Consequences:

1. **Client-side navigation silently showed the snapshot of months ago** while the initial SSR
   paint showed current data. Two different sources of truth, one page.
2. **Blog articles rendered blank.** `src/routes/blog.$slug.tsx` had no static fallback at all —
   `fetchPublishedArticle()` returned `null` on the client, so `ArticlePage` early-returned `null`.
3. **Categories were duplicated.** The database stores `category`, but the old code also kept a
   hand-maintained `ARCHIVE` map in `src/lib/site.ts` and reconciled the two with `withCategory`.
   Any drift produced projects that fell into no filter tab.

Verified against production: `https://pb.naoufalelouahabi.com/api/health` returns `200`, the
`projects` collection has 36 published records, `articles` has 4, `cvs` has 2 — the backend was
never down.

## What replaced it

### One content layer — `src/lib/content.ts`

- A **public default host** (`https://pb.naoufalelouahabi.com`), overridable by env var. The
  browser needs the URL as much as the server does; making it optional was the bug.
- `getProjects`, `getProject`, `getArticles`, `getArticle`, `getCvs` — typed functions with a
  `fetch`-based client. The `pocketbase` JS SDK was dropped; these are five GET requests.
- Each function logs a warning and returns the bundled snapshot on failure, so the site degrades
  to last-known-good content instead of rendering nothing.
- Records are normalised in one place (`toProject` / `toArticle`), so the shape the components
  consume is guaranteed (`metrics`, `features`, `approach` are always arrays).

### Generated snapshot — `src/content/snapshot.json`

Produced by `npm run sync` (`scripts/sync-content.mjs`). It is the only project/article data in
the repository. The hand-maintained `src/lib/site.ts` (1300 lines of project objects),
`src/lib/details.ts` (700 lines of descriptions) and `src/lib/highlights.ts` were deleted —
duplicating the database was what allowed the client and server to disagree.

### Categories are data, not a lookup table

`PROJECTS`/`ARCHIVE` are gone. Filters are built from what is actually in the data:
`CATEGORIES` in `src/lib/site.ts` holds only the display order and a one-line blurb; the filter
bar renders one entry per category that has at least one project, with a count.

### Every route reads it the same way

```ts
loader: async () => ({ projects: await getProjects() });
```

Route loaders return plain objects and components call `Route.useLoaderData()`. The previous
`loaderData` union (live shape vs static shape) is gone.

### Removed dead weight

- 46 unused shadcn/Radix UI primitives (`src/components/ui/*`) and `src/hooks/` — none were
  imported by any page.
- `CountUp`, `TypingRoles`, `Reveal`, `SkillsConstellation`, `ProjectCard` — replaced by static
  markup. Animation that has to be defended is worse than no animation.
- `scripts/pb-sync.ts` — obsolete: content now flows database → repository, not the reverse.

## Interaction inventory

Everything interactive is either native or explicitly tested. `native` means it is a `<details>`,
`<a>` or `<button>` with real semantics, so it works without JavaScript.

| Control                         | Mechanism                                                                        |
| ------------------------------- | -------------------------------------------------------------------------------- |
| Discipline filter               | `useState` + `aria-pressed`                                                      |
| Approach steps ("How it works") | native `<details>`                                                               |
| FAQ                             | native `<details>`                                                               |
| Theme toggle                    | `localStorage` + `<html class="dark">`, applied by an inline script before paint |
| Mobile menu                     | `useState` + `aria-expanded`                                                     |
| CV language switch              | `useState`, swaps the iframe `src`                                               |
| CV download                     | fetches the PDF as a blob and saves it                                           |
| Contact form                    | inline validation, then `mailto:` — nothing is submitted or stored               |

## Verification

`/tmp/opencode/interact2.mjs` runs a Playwright suite against any base URL
(`BASE=https://naoufalelouahabi.com node interact2.mjs`). It covers the filter counts, a
**client-side** click into a case study, a **client-side** click into an article (the two paths
that were broken), all case-study sections, `<details>` expansion, CV language switching, form
validation and success, the FAQ, theme persistence across reload, the mobile menu, and asserts
zero uncaught page errors. 37/37 pass.
