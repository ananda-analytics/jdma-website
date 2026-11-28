# JDMA public website — one page

**Product:** The public website for the Jamaica Diaspora Mentorship Academy.
**Release:** The reading site. The private meeting log is the next release, in the same project.
**Status:** Published at [thejdma.netlify.app](https://thejdma.netlify.app/). thejdma.org has not moved. Domain cutover waits on GoDaddy access.

## Description

A pamphlet-like site that explains the academy, shows who oversees it, and sends mentors and mentees to the forms and files the academy already uses.

## Problem

The previous site was a GoDaddy Website Builder page. The programme, the launch history, the news, and the ask for help were stacked on one scroll. The logbooks page opened a Google Doc. Mentors are asked to record dates, times, deliverables, and commentary, and there is no private place to do that. That record is not part of this release, because it describes young people.

## Why

Families, mentors, ministries, and partners have to understand the academy before they trust it. The previous page made that harder than it needed to be. The repository is the first piece of digital infrastructure the programme has had: words in version control, a public preview before the domain changes, and a reserved place for the log.

## Success

A visitor can say who the academy is for, how someone joins, and where to apply, without reading the old single page. Every public page from the October 2026 archive is still reachable. No session note is stored on the site.

## Audience

Mentees ages 12–19 and their parents or guardians. Diaspora mentors. The advisory board. A ministry or partner reader.

## What

Home, advisory board, sponsors, news, logbooks, resources, and FAQ, published at [thejdma.netlify.app](https://thejdma.netlify.app/). Applications stay on the two Google Forms. The onboarding kits, the shared drive, the logbook document, the YouTube channels, and the GoFundMe stay linked. The visual system is a sunlit pamphlet: Newsreader and Atkinson Hyperlegible, cream paper, ink, a leaf drawing, and a black-and-gold footer. Wide screens show the page links in the header. Narrow screens use a separate menu button.

## How

The site is a static export in [ananda-analytics/jdma-website](https://github.com/ananda-analytics/jdma-website). Netlify publishes `main`. Read every page on the preview against the archive. Only then change DNS, once the GoDaddy account is available. The log is designed next, with sign-in and a rule for who may read a note. Adding that log means leaving the static export, because a static folder cannot tell who is signed in.

## When

The preview has shipped. Domain cutover is the next visit, about a week after 28 November 2026, when GoDaddy access is available. The log is the release after that.
