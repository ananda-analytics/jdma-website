# Next.js now, log later

The public site is a set of pages. A meeting log is a different product: sign-in, one private record per pair, and a way for the advisory board to review it.

This repository is Next.js so that log can be added here later, in `reserved/log`’s spirit, behind authentication. This release does not build the log, the database, or accounts. The public pages are a static export (`output: "export"`), which is what Netlify publishes. The logbook page explains the practice and links to the document the academy already uses.

When the log is built, the static export has to be lifted or the signed-in area has to be hosted separately. A static folder cannot check who is signed in. That change belongs to the log release, not to this one.
