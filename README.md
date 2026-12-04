# himanshulabs.github.io

Portfolio site: one page for the platform and one page for each of its four pipelines.
Static site built with Astro, published by GitHub Pages.

## Run locally

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # output in dist/
```

Needs Node.js 22 or newer.

## Where the content is

| What | File |
|---|---|
| Name, links, intro video, resume link | `src/data/site.js` |
| The four pipelines: text, figures, screenshots, walkthrough video | `src/data/projects.js` |
| Certifications and skill assessments | `src/data/certifications.js` |
| Screenshots | `public/images/<pipeline slug>/` |
| Colours, type, layout | `src/styles/global.css` |

Every figure in `src/data/projects.js` comes from the README of that pipeline's repository on `main`.
When a README number changes, change it here too.

## Add a screenshot

1. Save it as PNG or WebP in `public/images/<pipeline slug>/` (about 300 KB or less).
2. Add `["file-name.png", "Caption"]` to that pipeline's `images` list in `src/data/projects.js`.

## Add a video

Upload to YouTube as Unlisted and put the video id (the part after `v=`) in `introVideo`
(`src/data/site.js`) or in a pipeline's `video` field (`src/data/projects.js`). An empty value hides the player.

## Publish

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages.
One-time setup in the repository: Settings, Pages, Source: GitHub Actions.
