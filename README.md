# Alberich Labs LLC — company site

Static marketing site for Alberich Labs LLC. SvelteKit with `@sveltejs/adapter-static`,
prerendered to `build/` and deployed to GitHub Pages by `.github/workflows/deploy.yml`
on every push to `main`.

```sh
npm install
npm run dev      # local dev server
npm run build    # prerender to build/
npm run preview  # serve the built output
```

## Conventions

- **The legal name is a single source of truth.** `src/lib/company.js` holds the company
  name, one-line description, and contact address. Every page reads from it. Stripe's
  business verification compares the name on the site against the name on the account,
  so the string in that file must match the Stripe account exactly — change it there,
  never inline in a page.
- **Claims must be verifiable.** No customer counts, logos, testimonials, addresses,
  headcount, or founding dates unless they are true and can be substantiated on request.
  A sparse page beats a page that fails a check.
- **Fonts are self-hosted** in `src/lib/fonts/` (SIL OFL 1.1 — see `NOTICE.md` there).
  There is no CDN or other third-party runtime dependency; the site is plain static
  files with nothing to keep paying for and nothing to break unattended.
- **Design tokens** live in `src/app.css`. One accent colour (`--patina`); no gradients,
  no imagery, no emoji.

## Deployment

`CNAME` and the repository's Pages settings decide where this deploys. Both are
deliberately left alone by routine changes.
