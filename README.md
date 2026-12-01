# Ibrahim Filali, portfolio

Personal site built with [Astro](https://astro.build). English at `/`, French at `/fr/`, light and dark themes.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Edit content

All text lives in `src/data/en.ts` and `src/data/fr.ts`. The hero waveform's time windows are in `src/components/CareerSignal.astro` (`comps`).

## Deploy

- **GitHub Pages:** pushing to `main` runs `.github/workflows/deploy.yml`. In the repo settings, set Pages → Source to "GitHub Actions".
- **Cloudflare Pages:** connect the repo, build command `npm run build`, output directory `dist`, and set `SITE` to your domain.
