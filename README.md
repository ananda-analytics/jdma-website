# Jamaica Diaspora Mentorship Academy

Public website for [thejdma.org](https://thejdma.org). This release is the reading site: the academy, the programme, the people, the news, and the links the academy already uses. Mentor and mentee applications stay on the existing Google Forms. Session notes are not collected here.

The meeting log is reserved in [`reserved/log`](reserved/log/README.md) for the next release.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npx serve out
```

`npm start` does not apply. This release is a static export, and `next start` refuses to run one.

## Edit the site

Facts that repeat across pages live in [`content/site.ts`](content/site.ts): the motto, the forms, the path, the advisory board, sponsors, and the FAQ.

News notes live in [`content/news`](content/news) as Markdown. Add a file with this front matter:

```md
---
title: The title
summary: One or two sentences for the list.
displayDate: 8–9 November 2025
order: 1
---
```

Lower `order` appears first. The page is created at `/news/<file-name>`.

Onboarding PDFs are in [`public/documents`](public/documents).

## Design

The visual system is in [`app/globals.css`](app/globals.css).

- Titles are Newsreader. Paragraphs and the menu are Atkinson Hyperlegible. Both are installed with the project, not loaded from a third-party font host.
- Paper `#F4EFE6`, linen `#E7E0D4`, ink `#1A1714`, leaf `#2C4A3E`, gold `#8C6A3D`. Gold is for rules and frames. Small text stays ink on paper.
- The black and gold plate is the footer.
- Sections below the opening fade in on scroll. `prefers-reduced-motion` turns that off.
- Wide screens show the page links in the header. Narrow screens use a `details` menu, so it works without JavaScript. The two are separate, because a closed menu hides its contents.

## Where it is published

The repository is [ananda-analytics/jdma-website](https://github.com/ananda-analytics/jdma-website). Netlify builds `main` and publishes the preview at [thejdma.netlify.app](https://thejdma.netlify.app/).

`npm run build` writes static files to `out`. [`netlify.toml`](netlify.toml) tells Netlify to publish that folder. No environment variables are required. A push to `main` starts a new deploy.

Render can host the same build: create a static site, set the build command to `npm run build`, and set the publish directory to `out`.

## Point thejdma.org at the preview

Do this only after the pages have been read and accepted, and only once the GoDaddy account is available. The Website Builder site stays up until DNS is changed.

1. In Netlify, add the domain `thejdma.org`. Add `www.thejdma.org` as well if that name is in use. Netlify shows the records to create.
2. In GoDaddy DNS, point the apex and `www` at those records. Leave the domain registration where it is.
3. Wait until `https://thejdma.org` serves the new site. Check the home page, a news note, both application forms, and one onboarding PDF.
4. Unpublish the Website Builder site only after that check. Keep an export until then.

## Where the code sits

| Path | What it is |
| --- | --- |
| `app/` | Routes. The build writes them to static HTML in `out/`. |
| `content/` | Words an editor can change without touching layout. |
| `components/` | Masthead, footer, the scroll fade, and the plant sprig. |
| `lib/news.ts` | Reads the news Markdown. |
| `reserved/log/` | Notes for the next release. Not a route. |
| `docs/` | Architecture and the decision records. |
