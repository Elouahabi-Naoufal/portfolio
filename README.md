<a id="readme-top"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]

<br />
<div align="center">
  <h3 align="center">Portfolio</h3>

  <p align="center">
    Personal developer portfolio built with TanStack Start, React and Tailwind, with content
    managed in PocketBase and a static fallback baked into the repository.
    <br />
    <a href="https://github.com/Elouahabi-Naoufal/portfolio"><strong>Explore the source »</strong></a>
    <br />
    <br />
    <a href="https://github.com/Elouahabi-Naoufal/portfolio/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/Elouahabi-Naoufal/portfolio/issues/new?labels=enhancement">Request Feature</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

## About The Project

This is my personal portfolio: a TanStack Start application with server-side rendering, React and
Tailwind CSS, built as a recruiter-facing site for data and AI engineering roles.

The visual language is deliberately plain — warm paper, black ink, one rust accent, a serif
display face (Newsreader) with Inter Tight and JetBrains Mono. It is meant to read like a printed
technical résumé rather than a generated landing page: hairline rules, numbered index entries, no
decorative gradients, no glassmorphism, no floating cards.

Pages:

- `/` — hero, six selected case studies (filterable by discipline), toolkit, scope & method,
  the full 36-project archive, and a closing call to action
- `/work/:slug` — case study: role/context meta, contents rail, problem, what I built, how it
  works, results, architecture, key decisions, stack, source
- `/about` — story, portrait, facts and toolkit
- `/blog` and `/blog/:slug` — writing pulled from the `articles` collection
- `/cv` — CV viewer with English/French PDF switching
- `/contact` — brief form (mailto, nothing stored) and FAQ
- `/policy` — privacy and terms

### Content pipeline

PocketBase is the source of truth. Every route loader reads it through one module,
[`src/lib/content.ts`](src/lib/content.ts), which has a public default host and does not depend on
a build-time `VITE_POCKETBASE_URL`. That was the earlier bug: the variable was only injected
server-side, so client-side navigation fell back to stale hardcoded data and article pages
rendered blank.

If PocketBase cannot be reached, the loader logs a warning and returns the bundled snapshot in
`src/content/snapshot.json`, so the site never renders empty. Refresh the snapshot after editing
content in the database:

```sh
npm run sync
```

There is no duplicated project data in the repository beyond that generated snapshot.

The app ships with a multi-stage Dockerfile and a compose file that exposes it on port `3210`.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

- [![TanStack Start][TanStack]][TanStack-url]
- [![React][React.js]][React-url]
- [![TypeScript][TypeScript]][TypeScript-url]
- [![Vite][Vite]][Vite-url]
- [![Tailwind CSS][TailwindCSS]][TailwindCSS-url]
- [![PocketBase][PocketBase]][PocketBase-url]
- [![Docker][Docker]][Docker-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Getting Started

### Prerequisites

- Node.js 20+ and npm
- Optional: a PocketBase instance for dynamic content

### Installation

1. Clone the repository

   ```sh
   git clone https://github.com/Elouahabi-Naoufal/portfolio.git
   cd portfolio
   ```

2. Install dependencies

   ```sh
   npm install
   ```

3. Optionally point the site at PocketBase

   ```sh
   export VITE_POCKETBASE_URL="https://your-pocketbase-host"
   ```

   Without it, the static content is used and the site works offline.

4. Start the development server

   ```sh
   npm run dev
   ```

   Open the local URL printed by Vite.

5. Build for production
   ```sh
   npm run build
   npm run preview
   ```

Docker:

```sh
docker compose up --build -d
```

The site will be available on <http://localhost:3210>.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

- Browse projects from the home page and open a case study from its row.
- The `/cv` route serves the CV viewer; `/contact` lists contact details.
- When PocketBase is configured, editing a published `projects` record updates the site after
  the loader cache expires. Unpublished records are hidden.
- **Portrait image:** upload it to the `profile` record (`photo`) and fill `photoAlt`,
  `photoTitle` and `photoCaption`. The alt/title are emitted on the `<img>`, the caption is
  shown under the portrait, and the same image becomes `og:image` / `twitter:image` for search
  engines and social previews. `scripts/add-image-fields.mjs` creates those fields on an
  existing instance.
- **Profile copy is CMS-driven:** the hero headline, intro, availability line, work preference,
  "currently" note, portrait badge, about quote, focus and contact response time are all
  `profile` fields — edit them in PocketBase, no redeploy.
- **Hero counters are live:** Projects / Internships / Essays are computed from the published
  records in `projects`, `experience` and `articles` on every request (no polling, no
  hardcoded numbers).
- Refresh the bundled fallback snapshot after content changes:
  ```sh
  npm run sync
  ```

Available scripts:

| Command           | Purpose                                             |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Development server                                  |
| `npm run build`   | Production build                                    |
| `npm run preview` | Preview the build                                   |
| `npm run sync`    | Refresh `src/content/snapshot.json` from PocketBase |
| `npm run lint`    | ESLint                                              |
| `npm run format`  | Prettier                                            |
| `npm test`        | Vitest                                              |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Roadmap

- [x] Home, case study, about, CV, contact and policy pages
- [x] PocketBase-backed content with a generated fallback snapshot
- [x] Docker image and compose deployment
- [x] Restrained editorial redesign (warm paper, serif display, printed-index layout)
- [x] Single content layer shared by server and client — no silent fallback on navigation
- [x] Light/dark theming with system preference and persistence
- [x] Favicon declared in formats Google Search supports
- [ ] Add real screenshots for projects that have public repositories
- [ ] Expand automated tests around the content fallback path

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire,
and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Top contributors:

<a href="https://github.com/Elouahabi-Naoufal/portfolio/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Elouahabi-Naoufal/portfolio" alt="contrib.rocks image" />
</a>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

This project is not licensed — all rights reserved.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contact

Naoufal Elouahabi - [LinkedIn](https://www.linkedin.com/in/elouahabi-naoufal/) - elouahabi-naoufal1@gmail.com

Project Link: [https://github.com/Elouahabi-Naoufal/portfolio](https://github.com/Elouahabi-Naoufal/portfolio)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Acknowledgments

- [TanStack Start](https://tanstack.com/start)
- [PocketBase](https://pocketbase.io/)
- [Newsreader](https://fonts.google.com/specimen/Newsreader), [Inter Tight](https://fonts.google.com/specimen/Inter+Tight), [JetBrains Mono](https://www.jetbrains.com/lp/mono/)
- [Best-README-Template](https://github.com/othneildrew/Best-README-Template)
- [Img Shields](https://shields.io)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

[contributors-shield]: https://img.shields.io/github/contributors/Elouahabi-Naoufal/portfolio.svg?style=for-the-badge
[contributors-url]: https://github.com/Elouahabi-Naoufal/portfolio/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/Elouahabi-Naoufal/portfolio.svg?style=for-the-badge
[forks-url]: https://github.com/Elouahabi-Naoufal/portfolio/network/members
[stars-shield]: https://img.shields.io/github/stars/Elouahabi-Naoufal/portfolio.svg?style=for-the-badge
[stars-url]: https://github.com/Elouahabi-Naoufal/portfolio/stargazers
[issues-shield]: https://img.shields.io/github/issues/Elouahabi-Naoufal/portfolio.svg?style=for-the-badge
[issues-url]: https://github.com/Elouahabi-Naoufal/portfolio/issues
[license-shield]: https://img.shields.io/badge/license-none-lightgrey?style=for-the-badge
[license-url]: #license
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/in/elouahabi-naoufal/
[TanStack]: https://img.shields.io/badge/TanStack-FF4154?style=for-the-badge&logo=tanstack&logoColor=white
[TanStack-url]: https://tanstack.com/start
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev/
[TypeScript]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[Vite]: https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white
[Vite-url]: https://vite.dev/
[TailwindCSS]: https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[TailwindCSS-url]: https://tailwindcss.com/
[PocketBase]: https://img.shields.io/badge/PocketBase-B8DBE4?style=for-the-badge&logo=pocketbase&logoColor=black
[PocketBase-url]: https://pocketbase.io/
[Docker]: https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white
[Docker-url]: https://www.docker.com/
