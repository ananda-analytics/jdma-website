# Launch

## Objective

Put a reviewable academy site in front of the people who know the programme, without taking down thejdma.org.

## Audience for the launch reading

Whoever at the academy can confirm the board list, the forms, and the tone. A parent-shaped reading and a mentor-shaped reading are enough. A ministry reader is useful and not required for the preview.

## Message

The same motto and mission. The page is easier to read. Applications have not moved.

## Checklist

- [x] Deploy the preview on Netlify: [thejdma.netlify.app](https://thejdma.netlify.app/), from [ananda-analytics/jdma-website](https://github.com/ananda-analytics/jdma-website).
- [x] On a wide screen, the page links are in the header. On a narrow screen, they are behind Menu.
- [ ] Read the home page, the board, the FAQ, one news note, and the logbooks page.
- [ ] Open both application forms and confirm they are the right ones.
- [ ] Open both onboarding PDFs.
- [ ] Confirm the nine board biographies. Name the tenth member if they should be public, or leave the seat unpublished.
- [ ] Correct any fact in `content/site.ts` or `content/news`.
- [ ] Only then change DNS, using the steps in the README, once the GoDaddy account is available.
- [ ] After the domain answers from the new site, check the home page on a phone and keep the GoDaddy export until that check passes.

## Timeline

| When | What |
| --- | --- |
| 28 November 2026 | Repository on GitHub and preview at thejdma.netlify.app |
| About a week later | Reading, corrections, then DNS for thejdma.org once GoDaddy is available |
| Following release | The private meeting log |

## Risks

A DNS change before the reading would replace a live programme site with a draft. The GoDaddy site stays in place until the checklist is done.
