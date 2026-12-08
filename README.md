# stochas.org

Source for [stochas.org](https://stochas.org), the website for the Stochas
probabilistic step sequencer plugin. It is built with
[Astro](https://astro.build) and the [Starlight](https://starlight.astro.build)
theme, and is styled after [surge-synth-team.org](https://github.com/surge-synthesizer/surge-synth-team.org).

The previous Jekyll site is kept for reference in [`legacy/`](legacy). It is not built.

## Local development

You need Node.js (24 or newer) and npm.

```
npm install
npm run dev
```

Then open <http://localhost:4321/>. Changes reload automatically.

| Command           | What it does                                      |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the local dev server                        |
| `npm run build`   | Type-check and build the site into `dist/`        |
| `npm run preview` | Serve the production build from `dist/` locally   |

## Project layout

| Path                         | Contents                                                  |
| ---------------------------- | --------------------------------------------------------- |
| `src/content/docs/`          | Page content, one Markdown file per page                  |
| `src/components/Header.astro`| Top navigation menu                                       |
| `src/styles/theme.css`       | Colours and styling                                       |
| `src/plugins/rehype-faq.mjs` | Turns each FAQ heading into a collapsible item            |
| `src/assets/`                | Images used by pages (screenshots, logo), optimized at build |
| `public/`                    | Files served as-is: `CNAME`, favicon, `assets/` downloads and manuals |
| `astro.config.ts`            | Site and Starlight configuration                          |

## Editing content

Pages are Markdown files in `src/content/docs/`. The file name is the URL
(`faq.md` becomes `/faq/`). Each file starts with frontmatter:

```
---
title: "Page title"
template: splash
---
```

You can edit files directly in the GitHub editor: fork the repository, change a
file on a branch, and open a pull request.

- **FAQ** (`faq.md`): add a `## Question` heading followed by the answer. Each
  heading is shown as a collapsible item automatically.
- **What's New** (`whats-new.md`): add a `## Date` heading with the notes, newest first.
- **Screenshots**: put the image in `src/assets/` and reference it from
  `screenshots.md` with a relative path, for example
  `![description](../../assets/ss_example.png)`.
- **Downloads and manuals**: place files under `public/assets/` and link to them
  as `/assets/...`.
- **Menu**: edit the `links` list in `src/components/Header.astro`.

## Deployment

Merging to `master` publishes the site. The workflow in
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the site
and deploys `dist/` to GitHub Pages. The repository's Pages source must be set
to **GitHub Actions** (Settings > Pages). The custom domain comes from
`public/CNAME`.

## License

See [LICENSE](LICENSE).
