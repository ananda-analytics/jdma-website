# Host the preview on Netlify, attach the domain later

The public pages are pre-rendered to a static `out` folder. Netlify publishes that folder and gives a `*.netlify.app` address before anyone touches GoDaddy. Render can publish the same folder if the academy already has an account there.

`thejdma.org` stays on the current GoDaddy Website Builder site until the preview has been read and accepted. Connecting the domain is a DNS change in GoDaddy, described in the README. It does not require taking the current site down first.
