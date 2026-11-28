# Technical implementation — Jamaica Diaspora Mentorship Academy website

I am a founding engineer for the Global Jamaica Diaspora Youth Council. A standing part of that work is the digital infrastructure diaspora organisations are missing: a site someone else can run, a place for the words, and a boundary around records that should not be public. This note is about one of those builds, the Jamaica Diaspora Mentorship Academy. JDMA is Dr. Sandra Colly-Durand’s programme. It is not the Youth Council. I built the public site. I did not build the academy.

## The problem I was handed

thejdma.org was a GoDaddy Website Builder site. I read the copy archived on 27 October 2026. The home page held the mission, a twelve-step plan, the star levels, a donation, and a mailing box in one scroll. The other pages were thin. The logbooks page said “Enter” and opened a Google Doc.

That matters beyond appearance. Step 9 of the academy’s own plan asks mentors to record the date and time, the deliverables, and their commentary. Mentees are 12 to 19. An adult is in the session. The old site is not a system for that record, and a public page would be the wrong system.

## What I decided

I used Next.js for the project, and I shipped only the public pages. The framework is there so the log can be a signed-in area in the same codebase later. This release has no database and no accounts. Public pages are pre-rendered from files in the repository. The phone menu and a short fade are the interactive pieces. The fade turns off when a visitor has asked for reduced motion.

I kept the applications on the Google Forms the academy already publishes, and I copied the onboarding PDFs into the repository so they are not stranded on the old host. News is Markdown. The repeated facts, the board, the path, the sponsors, and the FAQ, live in one typed module, `content/site.ts`.

I did not fill in a tenth advisory board member. The academy describes a panel of ten and publishes nine. I listed the nine.

The visual system was set before the build: a pamphlet rather than a single reading column, comfortable spacing, Newsreader for titles, Atkinson Hyperlegible for the text people read, a library palette of cream, ink, leaf, and gold, and a gentle fade. The fonts are part of the project, not loaded from a third party at request time.

## What shipped

Seven public pages: home, advisory board, sponsors, news, logbooks, resources, and FAQ. Two news notes carried from the old board, including the November 2025 Hurricane Melissa check-in. The original twelve-step plan sits on the logbooks page, with the 2024 launches marked as history. The joining sequence on the home page is the one in the FAQ, which is what a new applicant needs.

The meeting log is a folder of instructions, `reserved/log`, not a route.

`npm run build` produces static pages. I served that build and read it in a browser on a phone-sized viewport and a desktop viewport. Every route and both PDFs returned successfully. The phone menu was painting over the page while closed, because a stylesheet display rule beat the browser’s rule for a closed disclosure. I limited that menu to the open state on small screens and to a row on large screens, then checked again.

## What I left for later

The private log, on purpose. Domain cutover, until someone who knows the academy has read the preview. A copy pass for any biography or figure the academy wants said differently. The preview host is Netlify, from a static export, so the site can be on a public URL before the GoDaddy login is available. I did not point thejdma.org at this build. The GoDaddy site should stay up until that reading is done. The DNS steps are in the README.

## How another engineer continues

Install, run `npm run dev`, edit `content/`, and read `docs/` for the architecture and the three decision records: why Next.js with the log deferred, why the words are in the repository, and why the domain waits.
