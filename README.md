# mabdullahsoyturk.github.io

Personal website, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Editing content

All content is in `src/data/profile.ts`. The résumé PDF and photo are in `public/`.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Deployment

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.
In the repository settings, **Pages → Source** must be set to **GitHub Actions**.
