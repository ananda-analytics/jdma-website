# Technical implementation — Jamaica Diaspora Mentorship Academy website

I am a founding engineer for the Global Jamaica Diaspora Youth Council. A standing part of that work is the digital infrastructure diaspora organisations are missing: a site someone else can run, a place for the words, and a boundary around records that should not be public. This note is about one of those builds, the Jamaica Diaspora Mentorship Academy. JDMA is Dr. Sandra Colly-Durand’s programme. It is not the Youth Council. I built the public site. I did not build the academy.

The facts below are taken from the lockfile, the production build on 28 November 2026, and the repository that Netlify deploys. They are the lines I would defend on a resume.

## Lines that match the build

- Shipped a public marketing site for the Jamaica Diaspora Mentorship Academy as a Next.js 15.5.29 App Router project on React 19.3.1 and TypeScript 5.9.3, statically exported to HTML and published on Netlify.
- Kept the release free of a database, authentication, and a CMS. Mentor and mentee applications stay on the academy’s existing Google Forms. Session notes about minors are not stored.
- Modeled repeated programme facts in one typed module and news posts as Markdown with YAML front matter, parsed at build time with `gray-matter` 4.0.3 and `marked` 15.0.12, then emitted with `generateStaticParams`.
- Self-hosted Newsreader and Atkinson Hyperlegible through Fontsource 5.3.0 (SIL Open Font License), so the production pages do not request a third-party font host.
- Wrote the interface in one stylesheet, with no utility framework. Wide screens (860px and up) render a real `<nav>`. Narrow screens use a native `<details>` menu that works without JavaScript.
- Diagnosed two production header bugs caused by the browser’s closed-`<details>` rules, fixed both, and verified the result at 390px and 1280px with no horizontal overflow.
- Published the preview at thejdma.netlify.app from a private GitHub repository before GoDaddy access existed, leaving thejdma.org on the existing Website Builder until DNS can be changed.

## Stack, as installed

Resolved versions in `package-lock.json`:

| Package | Version | Role |
| --- | --- | --- |
| `next` | 15.5.29 | App Router, static export |
| `react`, `react-dom` | 19.3.1 | UI runtime. Only two components are client components |
| `typescript` | 5.9.3 | `strict` in `tsconfig.json` |
| `gray-matter` | 4.0.3 | YAML front matter on news files |
| `marked` | 15.0.12 | GitHub-flavored Markdown to HTML, `async: false` |
| `@fontsource/newsreader` | 5.3.0 | Titles and small-cap labels. Weights 400, 400 italic, 500, 600, Latin subset |
| `@fontsource/atkinson-hyperlegible` | 5.3.0 | Body and navigation. Weights 400 and 700, Latin subset |

The machine that produced the build was Node v18.20.2. Netlify’s build image is Node 20, set in `netlify.toml` under `[build.environment] NODE_VERSION`. There is no ESLint package, no Tailwind, no component library, no database client, and no authentication SDK in the dependency tree.

`next.config.ts` sets `reactStrictMode: true`, `output: "export"`, and `trailingSlash: true`. The export writes a directory of HTML into `out/`. `next start` refuses that configuration. Local preview of the production files is `npx serve out`. Development is `npm run dev`.

## Build output

The Next.js 15.5.29 production build reported 13 static outputs. Shared first-load JavaScript for every route was 103 kB. The home route added 479 B of route JavaScript, for a 107 kB first load.

| Route | Kind |
| --- | --- |
| `/` | Static |
| `/advisory-board/` | Static |
| `/sponsors/` | Static |
| `/news/` | Static |
| `/news/post-melissa/` | Static, from `generateStaticParams` |
| `/news/pilot-year/` | Static, from `generateStaticParams` |
| `/logbooks/` | Static |
| `/resources/` | Static |
| `/faq/` | Static |
| `/_not-found` | Static |
| `/icon.svg` | App icon |

Trailing slashes come from the config, so Netlify serves each page as a directory index.

## How a page is produced

Server Components in `app/` read `content/site.ts` or `lib/news.ts` during the build. `getNews()` reads `content/news/*.md` with `fs`, parses front matter (`title`, `summary`, `displayDate`, `order`), converts the body with `marked`, and sorts by `order`. `app/news/[slug]/page.tsx` calls `generateStaticParams()` so both notes exist as files before any request. There is no runtime content fetch.

`content/site.ts` is the typed record for everything that repeats: the motto and mission, both Google Form URLs, the email, the donation link, the YouTube channels, the logbook document, the Drive folder, an 8-step joining path, the original 12-step monitoring plan, three star levels, nine advisory biographies, five sponsors, and twelve FAQ entries. The academy describes a 10-member board and published nine biographies. The tenth person is not invented.

Client JavaScript is two files:

- `components/SiteHeader.tsx` calls `usePathname()` and sets `aria-current="page"`. The news item stays current for any path that starts with `/news`.
- `components/FadeIn.tsx` uses `IntersectionObserver` with `threshold: 0.12`, writes `data-in="true"` once, then disconnects. If `matchMedia("(prefers-reduced-motion: reduce)")` matches, it shows the section immediately and does not observe.

The phone menu is a `<details>` element. Opening it does not require the React bundle.

## Interface implementation

`app/globals.css` is the design system. Custom properties:

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#f4efe6` | Page background |
| `--linen` | `#e7e0d4` | Secondary paper |
| `--ink` | `#1a1714` | Text and the primary button |
| `--leaf` | `#2c4a3e` | Kickers, current nav item, drawings |
| `--gold` | `#8c6a3d` | Rules, frames, step numerals. Not used for small text |
| `--plate` | `#141210` | Footer only |

Paper grain is a `radial-gradient` of 0.55px ink dots on a 7px grid. The content measure is `68ch`. The page width is `60rem`. The desktop navigation media query is `min-width: 860px`. At that width `.desktop-nav` is `display: flex` and `.menu` is `display: none`. Below it, the reverse is true.

I checked the built header in a browser. At 1280px the six links were visible, the last link’s right edge was 1120px, and `documentElement.scrollWidth` was 1280, so nothing overflowed. At 390px the desktop nav computed to `display: none`, the menu computed to `display: block`, and `scrollWidth` was 390.

## Two defects in the header

Both came from fighting the browser’s rules for a closed `<details>` element.

1. An author rule set `.menu nav { display: grid }` even when the element was closed. That beat the user-agent rule that hides the contents of a closed disclosure, and the absolutely positioned list sat on top of the page. Taps on the page hit the hidden links. The fix was `display: none` on `.menu nav` unless `.menu[open]`.

2. After launch, wide screens still showed no links. The same links lived inside the disclosure, the summary was `display: none` from 860px up, and a closed disclosure does not paint its contents. Setting `display: flex` on the inner `nav` cannot reveal it while the disclosure’s content box is hidden. The fix is a second element, `<nav class="desktop-nav">`, rendered as a sibling of the `<details>`, and shown only from 860px up.

## Repository and release

The site is its own Git repository, [github.com/ananda-analytics/jdma-website](https://github.com/ananda-analytics/jdma-website), branch `main`, private. The working folder had been inside an unrelated repository. I initialized a new repository here so the academy history is not mixed with that project.

`netlify.toml` sets the build command to `npm run build` and the publish directory to `out`. A push to `main` deploys [thejdma.netlify.app](https://thejdma.netlify.app/). No environment variables are required for this release.

Onboarding kits that had been blob URLs on the old host are files in the repo: `public/documents/mentor-onboarding.pdf` (741,604 bytes) and `public/documents/mentee-onboarding.pdf` (747,792 bytes). They survive after the Website Builder site is unpublished.

thejdma.org is still the GoDaddy Website Builder site. Pointing it at Netlify is a DNS change in the GoDaddy account, which was not available on 28 November 2026. The steps are in the README. The current site stays up until that change.

## What I left for later

The private log, on purpose. Step 9 of the academy’s plan asks a mentor to record the date, the time, the deliverables, and commentary. Mentees are 12 to 19, and an adult is in the session. That record needs sign-in, one row per mentor-mentee pair, and a written rule for guardians and the advisory board. `reserved/log/README.md` holds that constraint. It is not a route.

A static export cannot perform that check. The log release has to remove `output: "export"` and run a server, or host the signed-in area as a separate service. The public pages should keep building either way.

Also waiting: a reading of the preview by someone who knows the academy, corrections to any shortened biography, and the DNS cutover about a week after 28 November 2026.

## Decisions recorded in the repo

- `docs/decisions/001-next-and-the-log.md` — Next.js now, no accounts in this release, static export until the log needs a server.
- `docs/decisions/002-content-in-the-repo.md` — programme facts and news are files in git, not a CMS account.
- `docs/decisions/003-hosting-and-domain.md` — Netlify preview first, GoDaddy DNS only after the preview is accepted.
