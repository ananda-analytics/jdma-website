# Technical implementation — Jamaica Diaspora Mentorship Academy website

I am a founding engineer for the Global Jamaica Diaspora Youth Council. A standing part of that work is the digital infrastructure diaspora organisations are missing: a site someone else can run, a place for the words, and a boundary around records that should not be public. This note is about one of those builds, the Jamaica Diaspora Mentorship Academy. JDMA is Dr. Sandra Colly-Durand’s programme. It is not the Youth Council. I built the public site. I did not build the academy.

## The problem I was handed

thejdma.org was a GoDaddy Website Builder site. I read the copy archived on 27 October 2026. The home page held the mission, a twelve-step plan, the star levels, a donation, and a mailing box in one scroll. The other pages were thin. The logbooks page said “Enter” and opened a Google Doc.

That matters beyond appearance. Step 9 of the academy’s own plan asks mentors to record the date and time, the deliverables, and their commentary. Mentees are 12 to 19. An adult is in the session. The old site is not a system for that record, and a public page would be the wrong system.

## What I decided

I used Next.js for the project, and I shipped only the public pages. The framework is there so the log can be a signed-in area in the same codebase later. This release has no database and no accounts. Public pages are a static export, written to `out/` at build time, because a preview host can serve files without a Node server. The fade turns off when a visitor has asked for reduced motion.

The header is two menus. A wide screen shows the links directly. A narrow screen uses a disclosure. I kept them separate after the first launch: putting the desktop links inside the closed phone menu hides them, because the browser does not show the contents of a menu that has not been opened.

I kept the applications on the Google Forms the academy already publishes, and I copied the onboarding PDFs into the repository so they are not stranded on the old host. News is Markdown. The repeated facts, the board, the path, the sponsors, and the FAQ, live in one typed module, `content/site.ts`.

I did not fill in a tenth advisory board member. The academy describes a panel of ten and publishes nine. I listed the nine.

The visual system was set before the build: a pamphlet rather than a single reading column, comfortable spacing, Newsreader for titles, Atkinson Hyperlegible for the text people read, a library palette of cream, ink, leaf, and gold, and a gentle fade. The fonts are part of the project, not loaded from a third party at request time.

## What shipped

Seven public pages: home, advisory board, sponsors, news, logbooks, resources, and FAQ. Two news notes carried from the old board, including the November 2025 Hurricane Melissa check-in. The original twelve-step plan sits on the logbooks page, with the 2024 launches marked as history. The joining sequence on the home page is the one in the FAQ, which is what a new applicant needs.

The meeting log is a folder of instructions, `reserved/log`, not a route.

The site is its own Git repository, [ananda-analytics/jdma-website](https://github.com/ananda-analytics/jdma-website). It does not share history with the other project the folder happened to sit inside. Netlify builds `main` and publishes [thejdma.netlify.app](https://thejdma.netlify.app/). That address went up before anyone could log in to GoDaddy, which was the point.

`npm run build` produces the static site. `next start` will not serve it. I read the build in a browser on a phone-sized viewport and a desktop viewport. Every route and both PDFs returned successfully. On the first pass, the phone menu painted over the page while closed, because a stylesheet display rule beat the browser’s rule for a closed disclosure. I limited that menu to the open state. After the Netlify launch, the wide layout still had no links: they were inside that same closed menu, and the Menu button itself was hidden on wide screens. I moved the wide-screen links out of the disclosure and pushed that fix.

## What I left for later

The private log, on purpose. Building it means leaving the static export, or hosting the signed-in area separately, and agreeing who may read a note about a young person. Domain cutover, until the preview has been read and the GoDaddy account is available, about a week after 28 November 2026. A copy pass for any biography or figure the academy wants said differently. I did not point thejdma.org at this build. The GoDaddy site should stay up until that reading is done. The DNS steps are in the README.

## How another engineer continues

Install, run `npm run dev`, edit `content/`, and read `docs/` for the architecture and the three decision records: why Next.js with the log deferred, why the words are in the repository, and why the domain waits. A push to `main` updates the Netlify preview.
