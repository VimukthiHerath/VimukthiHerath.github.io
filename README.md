# Vimukthi Herath — Portfolio

Static site, no build step. Works on GitHub Pages as-is.

## Deploy to GitHub Pages
1. Create a public repo named `VimukthiHerath.github.io`.
2. Upload everything in this folder (index.html, projects.html, README.md, assets/) to the `main` branch.
3. Repo → Settings → Pages → Source: "Deploy from a branch", Branch: `main` / root → Save.
4. Wait a minute or two and open https://vimukthiherath.github.io

If you use a different repo name, update the two `og:image` / `og:url` lines at the top of
index.html and projects.html so link previews still show the right image.

## Edit content
Everything you'd want to change is in `assets/data.js`:
- `CATEGORIES` — the 5 project groups and the projects in each (each group gets its own page: projects.html?c=devops etc.)
- `VOLUNTEERING` — AIESEC, IEEE, CSSC entries and their photo file names
- `CERTS` — certificates and their image file names
- `TOOLS` — the skills dock
- `ROLES` — words on the hero flip-board

The About text is in index.html (search for "About me").

## Files
- assets/avatar.webp — background-removed photo
- assets/photos/ — volunteering photos (names must match data.js)
- assets/certs/ — certificate images (names must match data.js)
- assets/og.jpg — the preview image shown when the link is shared
- assets/site.css, assets/common.js — shared look and behaviour for both pages
- assets/vendor/ — GSAP, ScrollTrigger, Lenis (bundled locally)
