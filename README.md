# Portfolio

A static portfolio site built with [Astro](https://docs.astro.build). All content is stored as Markdown and YAML files, so you never edit page code to update the site.

## Where content lives

| What | File |
|---|---|
| Name, role, tagline, email, links, about, skills | `src/data/profile.yaml` |
| Projects (one file each, including the case study) | `src/content/projects/*.md` |
| Jobs (one file each) | `src/content/experience/*.md` |
| Résumé or other downloads | `public/` (e.g. `public/resume.pdf` → `resumeUrl: /resume.pdf`) |

## Add a project

1. Copy `src/content/projects/project-one.md` to `src/content/projects/<slug>.md`. The file name becomes the URL, `/work/<slug>/`.
2. Fill in the frontmatter, then write the case study in Markdown below the `---`.
3. For images, create the folder `src/content/projects/<slug>/` and reference files relative to the `.md` file:
   - cover image: `cover: ./<slug>/cover.png`
   - inline image: `![Dashboard](./<slug>/dashboard.png)`

Astro optimizes the images automatically.

### Frontmatter fields

| Field | Required | Notes |
|---|---|---|
| `title` | yes | |
| `year` | yes | number |
| `summary` | yes | 1–2 lines, shown on the card |
| `highlights` | | list of key results |
| `tags` | | used for the filter buttons |
| `stack` | | tech chips |
| `links` | | list of `{ label, url }` |
| `cover` | | image path relative to the file |
| `featured` | | `true` → wide card, listed first |
| `order` | | number, lower comes first (after featured) |
| `draft` | | `true` → hidden from the site |

If a field is missing or has the wrong type, the build stops and the error names the file.

## Add a job

Create `src/content/experience/<company>.md` with `company`, `title`, `start` (e.g. `2024-01`) and `end`. Leave out `end` for "Present". Write the bullet points in the body. Jobs are sorted newest first.

## Run locally

Uses Node 20 or newer.

```sh
npm install
npm run dev       # http://localhost:4321, live-reloads as you edit
npm run build     # outputs the static site to dist/
```

## Deploy

**GitHub Pages** (workflow included in `.github/workflows/deploy.yml`):
1. Push to a GitHub repo on the `main` branch.
2. Go to Settings → Pages → Source and choose **GitHub Actions**.
3. The site is served from the custom domain **shubhamgoyal.in**: `site` in `astro.config.mjs` is set to it, there's no `base` path, and `public/CNAME` holds the domain. The DNS and GitHub Pages settings are listed in `docs/udyam-handoff.md`.

Every push to `main` rebuilds the site.

## Business details

The `business:` block in `src/data/profile.yaml` drives the business contact block on the home page, the footer, the `/privacy/` and `/terms/` pages, and the Meta domain-verification tag. Copy the values from the Udyam certificate exactly; empty fields are hidden. See `docs/udyam-handoff.md`.

**Netlify / Vercel:** import the repo. Both detect Astro automatically: the build command is `npm run build` and the output folder is `dist`.
