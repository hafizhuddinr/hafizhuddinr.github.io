# Portfolio: Hafizhuddin Rasyid

Static site built with [Astro](https://astro.build). Content is plain Markdown; design lives in one token file.

## Run locally
```bash
npm install
npm run dev        # http://localhost:4321, drafts visible
npm run build      # production build in dist/, drafts hidden
SHOW_DRAFTS=1 npm run build   # production build including drafts (for review)
```

## Where things are
| What | File |
|---|---|
| Name, headline, hero video, profile block, contact, CV, tools, publications, "Other work" | `src/data/site.ts` |
| One project = one file | `src/content/projects/<slug>.md` |
| Fields a project can have (schema) | `src/content.config.ts` |
| Skills page (draft): skills, levels, rubric, where each was used | `src/data/skills.ts` (set `skillsPage.publish` to `'public'` to put it online) |
| Colours, fonts, spacing | `src/styles/tokens.css` |
| Building blocks | `src/components/` (TitleBlock, Figure, Media, RevisionTable, ProjectRow) |
| Pages | `src/pages/` |
| Images, hero video, CV PDF | `public/` (e.g. `public/images/projects/<slug>/cover.jpg`). The CV link appears automatically once `public/Hafizhuddin_Rasyid_CV.pdf` exists |

## Add or update a project
1. Copy an existing file in `src/content/projects/`, rename it (the file name becomes the URL).
2. Fill the front matter. Leave `publish: draft` until it is checked; drafts never appear on the live site.
3. Put images in `public/images/projects/<slug>/` and set `cover: images/projects/<slug>/cover.jpg`.
4. Optional blocks appear only when filled: `revisions`, `figures`, `video`, `gallery`.
5. `featured: false` moves a project out of the main list (to Other work, or only Publications if a publication points to it).
6. `todo:` is for your own notes and is never rendered.

## Publish on GitHub Pages
1. Create a repo (`hafizhuddinr.github.io` for the root URL, or any name for `/name/`).
2. Push this folder to `main`.
3. Repo Settings → Pages → Source: **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push.

## Upgrade path
- Richer project pages: switch a project to `.mdx` and import components inside the text.
- Bahasa Indonesia / Mandarin version: Astro i18n routing, one content folder per language.
- Custom domain: add `public/CNAME`, set `SITE` in the workflow.
