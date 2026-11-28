# Architecture

The site is a Next.js App Router project, exported to static HTML. `npm run build` writes every public page into `out/`. Netlify publishes that folder from `main` at [thejdma.netlify.app](https://thejdma.netlify.app/). The source is [ananda-analytics/jdma-website](https://github.com/ananda-analytics/jdma-website).

JavaScript is limited to the masthead, which marks the current page, and the fade on sections below the opening. Wide screens get a row of links. Narrow screens get a separate `details` menu. A closed menu hides its contents, so the desktop links are not placed inside it.

```text
content/site.ts  →  page components  →  HTML
content/news/*.md → lib/news.ts     →  /news and /news/[slug]
```

`content/site.ts` holds the facts that appear in more than one place: forms, the path, the board, sponsors, and the FAQ. News is Markdown so a new note is a new file.

There is no database, no account system, and no CMS. Applications open the Google Forms already published by the academy. The logbook link opens the Google Doc already published by the academy. Onboarding kits are files in `public/documents`.

`reserved/log/` is not a route. The next release can add a signed-in log in this same app. Mentees are 12–19, and a log includes commentary, so that area stays out of the public pages.

## Request path

1. A visitor asks for a URL on thejdma.netlify.app, or later on thejdma.org.
2. Netlify serves the pre-rendered file from `out/`.
3. The masthead highlights the current item.
4. As a section enters the screen, it fades in, unless the visitor has asked for reduced motion.
