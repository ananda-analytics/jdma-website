# Launch

## Objective

Put a reviewable academy site in front of the people who know the programme, without taking down thejdma.org.

## Audience for the launch reading

Whoever at the academy can confirm the board list, the forms, and the tone. A parent-shaped reading and a mentor-shaped reading are enough. A ministry reader is useful and not required for the preview.

## Message

The same motto and mission. The page is easier to read. Applications have not moved.

## Checklist

- [ ] Read the home page, the board, the FAQ, one news note, and the logbooks page.
- [ ] Open both application forms and confirm they are the right ones.
- [ ] Open both onboarding PDFs.
- [ ] Confirm the nine board biographies. Name the tenth member if they should be public, or leave the seat unpublished.
- [ ] Correct any fact in `content/site.ts` or `content/news`.
- [ ] Deploy the preview on Netlify.
- [ ] Only then change DNS, using the steps in the README.
- [ ] After the domain answers from the new site, check the home page on a phone and keep the GoDaddy export until that check passes.

## Timeline

| When | What |
| --- | --- |
| This build | Preview on the local machine, and the repository ready to import |
| After the reading | Corrections, then the Netlify preview URL |
| After acceptance | DNS for thejdma.org |
| Following release | The private meeting log |

## Risks

A DNS change before the reading would replace a live programme site with a draft. The GoDaddy site stays in place until the checklist is done.
