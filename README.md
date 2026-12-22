# Flower Ribbon website

Static marketing site for [Flower Ribbon](https://github.com/PastelSalt/flower-ribbon), live at <https://flower-ribbon.vercel.app/>.
Astro 7, no backend, no client framework. Made by [Moeko Works](https://moekoworks.vercel.app/).

> **Maintenance mode.** The site is complete. Expect only fixes, dependency updates and new release versions.

## Design
Inspired by Mami Tomoe's tea-party elegance from *Puella Magi Madoka Magica*, but built as a printed tea-room menu: paper grain, flat mustard/oxblood colour, ink outlines with hard offset shadows, checkerboard tiles, taped-down screenshots, a ribbon and a flower soul gem. Type is Bodoni Moda, Libre Caslon Text and Special Elite. All artwork is drawn from scratch in SVG
for this site; no series artwork is used.

## Run
```powershell
fnm exec --using=24 cmd /c "npm install"
fnm exec --using=24 cmd /c "npm run dev"      # http://localhost:4321
fnm exec --using=24 cmd /c "npm run build"    # static output in dist/
```

## Where things live
| Path | What |
|---|---|
| `src/data/site.ts` | Every URL and number (release link, repo, version, requirements). Edit here first. |
| `src/data/technical.ts` | Technical details text. Generated from the app's `ui/js/about-tech.js`; keep in sync. |
| `src/pages/` | `index` (home), `technical`, `404`. |
| `src/components/` | `Collage`, `SoulGem`, `Teacup`, `Twins` (all SVG). |
| `src/pages/terms|privacy|licences.astro` | Legal pages (shared shell: `src/layouts/Legal.astro`). Update `legalUpdated` in `src/data/site.ts` when they change; revisit the privacy page before adding analytics, forms or anything that sends data. |
| `src/layouts/Base.astro` | Head/meta, nav, petals, footer, shared script (theme, menu, reveal, parallax). |
| `src/scripts/motion.ts` | All GSAP animation (hero assembly, scroll entrances, idle loops). Off for reduced motion or the header pause button. |
| `src/styles/global.css` | Design tokens (light and dark), buttons, nav, reveal. Page styles live in each page. |
| `src/assets/app/` | Real screenshots of the app (2x PNG, Astro turns them into WebP). |
| `tools/og.astro.txt` | Source of the social card. To regenerate `public/og.png`: copy it to `src/pages/og.astro`, build, run `astro preview`, then `msedge --headless=new --window-size=1200,630 --screenshot=public/og.png http://127.0.0.1:4321/og`, and delete the page again. |

## Download link
The buttons download the zip directly: `site.downloadUrl` in `src/data/site.ts` is built from `appVersion`.
For a new version, first publish the GitHub release `v<version>` with `flower-ribbon-v<version>-win64-portable.zip`
and `SHA256SUMS.txt` attached, then change `appVersion`, or the buttons will 404.

## Deploy
Vercel project `flower-ribbon`, framework Astro, output `dist`. `vercel.json` adds security headers and long caching for `/_astro/*`.

The GitHub repository (`PastelSalt/flower-ribbon-website`) is connected to Vercel: pushing to `main` publishes the live site. Do not connect the app repository to this project, and do not run `vercel deploy` from the app folder.
