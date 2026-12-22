# Jimmy Wu

A single-page personal website built with Astro, TypeScript, and Tailwind CSS. It is hosted at [zhongjunjimmy.github.io](https://zhongjunjimmy.github.io/).

## Local development

Use Node.js 24 or newer and npm.

```sh
npm ci
npm run dev
```

The development server prints its local URL. Run the following to type-check, build, and preview the static site.

```sh
npm run check
npm run build
npm run preview
```

## Updating the site

- Edit [the English content module](src/content/en.ts) to update the introduction, timeline, current interests, or links.
- Replace [the source portrait](images/profile.jpg) to update the hero and the social preview image. Astro generates the optimized copies at build time.
- Edit [the shared stylesheet](src/styles/global.css) for typography, spacing, and light and dark colors. English webfonts are served locally. The font stack uses Noto Sans TC when available for Traditional Chinese text.
- The previous site and invoice tool source are archived in [legacy/](legacy/), outside the published directory. The old mobile homepage redirects to the new homepage.

## GitHub Pages deployment

1. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `master` or run **Deploy to GitHub Pages** from the Actions tab. The workflow installs from the npm lockfile, type-checks, builds, and publishes `dist/`.
3. Check the workflow deployment URL and verify the homepage, portrait, and legacy mobile redirect. The invoice tool URL should return 404 after deployment.

The workflow also rebuilds the site shortly after midnight on January 1 in Taipei to update the footer year. GitHub runs scheduled workflows from the default branch.
