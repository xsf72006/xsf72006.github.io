# Site changes

- Keep unpublished posts in draft with `draft: true` until the owner approves publication.
  Verify content against `src/content.config.ts`. Check public copy and assets for unintended identifying details.
- Follow the design system in `README.md`. For site changes, run `npm run check` and `npm run build`.
  Inspect the relevant output. A successful production build excludes drafts and cannot verify their layout.
- A push to `main` triggers deployment. Obtain publication approval before deploying or pushing changes that publish.
  After an authorized release, distinguish workflow success from a verified public page.
