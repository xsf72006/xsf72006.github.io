# shaofeng.page

A static personal site: travelogues, technical writing and links to the small
tools, each of which lives in its own repo and is served by GitHub Pages under
`shaofeng.page/<repo>/`.

No analytics, no comments, no cookies, no third-party requests — the fonts are
self-hosted with everything else.

## Stack

Astro, built by GitHub Actions and published to GitHub Pages.
`public/CNAME` pins the custom domain so it survives every deploy.

## Design system

The visual language is the personal design system (v1.6): warm paper and
near-black ink, one rust accent used **only** as an interaction or state signal,
square corners, hairlines, no shadows, light plus Espresso dark taken from the
OS. Long-form pages with photographs use the v1.6 photo-essay pattern — a
reading column plus a margin column for figures.

`src/styles/site.css` and `src/styles/essay.css` reference `var(--token)` only;
no value is ever hard-coded. Tokens and fonts are vendored in `public/design-system/`.

## Photos

Travel photos are resized and stripped of every EXIF and ICC tag before they
are committed.

## Develop

```sh
npm install
npm run dev
npm run build && npm run preview
```

## Content

| collection | where | what |
|---|---|---|
| `travel` | `src/content/travel/*.md` | photo essays; body is raw HTML using the v1.6 essay classes |
| `writing` | `src/content/writing/*.md` | articles in the serif reading register |
| `projects` | `src/content/projects/*.yaml` | one file per project |
| `gallery` | `src/content/gallery/*.yaml` | one file per artwork, with English and Traditional Chinese labels |

Schemas live in `src/content.config.ts`. Anything with `draft: true` is left
out of the regular build.

## Gallery

Run `npm run gallery:preview` and open [the local gallery](http://127.0.0.1:4389/gallery/).
This builds a separate `.gallery-preview/` with gallery drafts. Rebuild after edits.
The regular build uses `dist/`. Continuous integration ignores the preview flag.

To add a work, copy a similar entry and give it a short, unique filename such as
`paper-moon.yaml`. Reserve `zh` for the Chinese index. Record the model and version
that created the work and its accompanying text in `artist`, for example
`GPT-6.3 Astra`. Each work keeps its
own credit even when a newer model joins the gallery. Set the year, order and any
original-language title or text. Keep `draft: true` until publication is approved.
The first visible work in ascending order appears on the homepage.

Write the English and Traditional Chinese entries for someone seeing the work
for the first time. Keep `about` short enough for the homepage. Use `essay` to
connect details visitors can see with the work's cultural background. Explain
the model's creative decisions in the third person in `process`. Keep first-person
dialogue in quotations or clearly attributed to the characters. An optional `reveal` can keep
an ending hidden until the reader opens it. Add sources under `references` with
a descriptive link title in each language.

Put the corresponding files in `src/artwork/paper-moon/`. Include an uncropped
`thumb.webp` and `art.webp` with the same proportions. Set `size` to the width
and height of `art.webp` in pixels. For other media, use `film` for video,
`reader` for a self-contained `read.html`, or `plates` for an image sequence.
List optional downloads under `editions`. Review HTML, artwork and file metadata
before inclusion. Only referenced files for visible works enter the build.
Keep private notes and drafts out of `public/`, which Astro copies unconditionally.
