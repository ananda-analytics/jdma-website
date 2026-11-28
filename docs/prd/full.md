# Product requirements — Jamaica Diaspora Mentorship Academy website

## Description

Replace the GoDaddy Website Builder site with a public website the academy can keep in a repository. This release is the reading site, published at [thejdma.netlify.app](https://thejdma.netlify.app/) from [ananda-analytics/jdma-website](https://github.com/ananda-analytics/jdma-website). thejdma.org has not moved. The private meeting log is specified so it has a home, and it is not built yet.

## Problem

Someone arriving at the old site met one long page: the mission, a twelve-step plan that mixes the 2024 launches with the ongoing work, star levels, a donation, and a newsletter box. Thinner pages repeated the same navigation. “Logbooks” was a welcome line and a Google Doc.

The programme already asks mentors to keep a log of dates, times, deliverables, and commentary, and it asks the advisory board to check in. That is an operational gap. It is also a safeguarding question: mentees are 12–19, an adult is in the session, and the academy has said it monitors communication in order to protect participants. A public page is the wrong place for those notes.

## Why this is worth doing

The academy is a real programme. It launched in 2024, it has a board, ministry partners, and a published cohort. The website is how a parent, a mentor, or a ministry reader meets it. The old site makes the programme look less careful than the practice described in its own FAQ.

Owning the site in git was the smaller, prior step. It is done. The academy has a preview address, a content model, and a place to add the log without throwing the public pages away. The domain stays on the Website Builder until GoDaddy access and a reading of the preview.

## Success

- A new visitor can find who the academy serves, the joining sequence, and the correct form.
- The pages that existed in the October 2026 archive still exist, under clearer names.
- Facts on the site can be traced to that archive, the academy’s FAQ, or a linked public source such as the Jamaica Information Service.
- The preview is deployed at thejdma.netlify.app without changing thejdma.org.
- No account, database, or session note ships in this release.

## Audience

Working portraits, drawn from the published programme. They are not interview findings.

- **Mentee, 12–19.** Needs to know what a session is, what they will be asked to produce, and that an adult is present.
- **Parent or guardian.** Needs the oversight, the star system, and a human email address.
- **Diaspora mentor.** Needs the path from application to the first session, the ethics step, and where the logbook lives today.
- **Advisory board member.** Needs the public description of the board’s duties to match what the academy already published.
- **Ministry or partner reader.** Needs the partners named plainly, and the cohort figures the academy has already stated.

## What this release contains

| Page | Job |
| --- | --- |
| Home | Motto, mission, who it is for, the joining path, star levels, oversight, latest news |
| Advisory board | The board’s duties and the nine published members |
| Sponsors | The named partners and the donation link |
| News | Notes carried from the news board |
| Logbooks | What a log records, the link to the current document, and the original twelve-step plan |
| Resources | Onboarding kits, the drive, and the channels the academy already links |
| FAQ | The published questions, including both application forms |

Out of this release: accounts, matching, stored session notes, a newsletter backend, and a new donation processor. The tenth board seat is not filled in, because the old site did not publish that person.

## How we will know

The preview is up. Before any DNS change, read it against the archive. Check both forms, both PDFs, the logbook link, one news note, the board list, and that the header links are visible on a wide screen. Ask one person who knows the academy whether any published fact is wrong.

## When

1. Preview, shipped 28 November 2026 at thejdma.netlify.app.
2. Corrections from a reading of that preview.
3. DNS cutover, about a week later, once the GoDaddy account is available.
4. Meeting log, as its own release: sign-in, one record per pair, and an explicit rule for guardians and the advisory board. That release also leaves the static export, or hosts the signed-in area separately.

## Risks

- A biography was shortened from the old site. A member may want the longer wording back. The source text is the archive.
- The onboarding PDFs were copied off the old host. If the academy updates them, replace the files in `public/documents`.
- The Google Doc and Drive links can be restricted. They are the links the old site published.
- Putting the log in this release before the access rules are agreed would create a store of notes about minors. That is why it waits.
