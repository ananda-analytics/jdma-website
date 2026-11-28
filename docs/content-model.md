# Content model

Editors change words in `content/`. They do not need to change `app/` for a new fact, a new board biography, or a new news note.

## `content/site.ts`

One module of typed records.

- `academy` — name, motto, mission, email, and the public URLs (forms, donation, YouTube, logbook, drive).
- `nav` — the masthead.
- `path` — the joining sequence on the home page.
- `launchRecord` — the original twelve-step plan on the logbooks page.
- `stars` — gold, silver, and bronze.
- `members` — the nine people published on the previous site. The academy describes a panel of ten. Do not add a tenth name without a published source.
- `sponsors` — institutions named by the academy.
- `faqs` — questions and answers.

## `content/news/*.md`

One note per file. Front matter:

| Field | Use |
| --- | --- |
| `title` | The note’s heading |
| `summary` | The sentence on the news list and the home page |
| `displayDate` | The date as a person should read it |
| `order` | Sort. `1` is first |

The body is Markdown. Links can be written in Markdown. The filename, without `.md`, is the URL slug.

## What is not content

Session notes, mentor commentary, and mentee deliverables do not belong in this repository. They are private, and several of the people they describe are under 18.
