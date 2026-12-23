<div align="center">

<a href="https://flower-ribbon.vercel.app/"><img src="public/og.png" alt="Flower Ribbon: hide your files inside an ordinary photo" width="100%"></a>

# Flower Ribbon website · 花リボン

**🫖 The tea-room menu that introduces Flower Ribbon.**<br>
ふつうの写真に、秘密のファイルを。<br>
<sub>By Moeko Works</sub>

[![Live site](https://img.shields.io/badge/live-flower--ribbon.vercel.app-8e2a24?style=for-the-badge&logo=vercel&logoColor=white)](https://flower-ribbon.vercel.app/)
[![The app](https://img.shields.io/badge/the%20app-flower--ribbon-e3b23c?style=for-the-badge&logo=github&logoColor=white)](https://github.com/PastelSalt/flower-ribbon)

![Astro 7](https://img.shields.io/badge/Astro-7-bc52ee?logo=astro&logoColor=white)
![Static site](https://img.shields.io/badge/backend-none-8fae7a)
![GSAP](https://img.shields.io/badge/motion-GSAP-88ce02?logo=greensock&logoColor=white)
![Maintenance mode](https://img.shields.io/badge/status-maintenance%20mode-c96f5b)

[Design](#design) · [Screenshots](#screenshots) · [Run it](#run-it) · [Where things live](#where-things-live) · [Deploy](#deploy)

</div>

---

## About

The static site for [Flower Ribbon](https://github.com/PastelSalt/flower-ribbon), a Windows app that hides private files inside a photo. It explains the method, shows the real app and links the download.

> **Maintenance mode.** The site is complete. Expect only fixes, dependency updates and new release versions.

## Design

Inspired by Mami Tomoe's tea-party elegance from *Puella Magi Madoka Magica*, but built as a printed tea-room menu: paper grain, flat mustard and oxblood colour, ink outlines with hard offset shadows, checkerboard tiles, taped-down screenshots, a ribbon and a flower soul gem. Type is Bodoni Moda, Libre Caslon Text and Special Elite. All artwork is drawn from scratch in SVG for this site; no series artwork is used.

## Screenshots

| Light | Dark |
|---|---|
| <img src="docs/images/site-light.png" alt="The home page in the light theme"> | <img src="docs/images/site-dark.png" alt="The home page in the dark theme"> |

## Run it

Needs Node 24.

```powershell
npm install
```

```powershell
npm run dev
```

The site opens at http://localhost:4321. `npm run build` writes the static output to `dist/`.

## Where things live

| Path | What |
|---|---|
| `src/data/site.ts` | Every URL and number (release link, repository, version, requirements). Edit here first. |
| `src/data/technical.ts` | Technical details text. Generated from the app's `ui/js/about-tech.js`; keep in sync. |
| `src/pages/` | `index` (home), `technical`, `404` and the legal pages |
| `src/components/` | `Collage`, `SoulGem`, `Teacup`, `Twins` (all SVG) |
| `src/layouts/Base.astro` | Head and meta, nav, petals, footer, shared script (theme, menu, reveal, parallax) |
| `src/layouts/Legal.astro` | Shell for the legal pages. Update `legalUpdated` in `src/data/site.ts` when they change; revisit the privacy page before adding analytics, forms or anything that sends data. |
| `src/scripts/motion.ts` | All GSAP animation. Off for reduced motion or the header pause button. |
| `src/styles/global.css` | Design tokens (light and dark), buttons, nav, reveal. Page styles live in each page. |
| `src/assets/app/` | Real screenshots of the app (2x PNG, Astro turns them into WebP) |
| `tools/og.astro.txt` | Source of the social card |

<details>
<summary><b>Remaking the social card</b></summary>

Copy `tools/og.astro.txt` to `src/pages/og.astro`, build, run `astro preview`, then:

```powershell
msedge --headless=new --window-size=1200,630 --screenshot=public/og.png http://127.0.0.1:4321/og
```

Delete the page again afterwards.

</details>

## Download link

The buttons download the zip directly: `site.downloadUrl` in `src/data/site.ts` is built from `appVersion`. For a new version, first publish the GitHub release `v<version>` with `flower-ribbon-v<version>-win64-portable.zip` and `SHA256SUMS.txt` attached, then change `appVersion`, or the buttons will 404.

## Deploy

Vercel project `flower-ribbon`, framework Astro, output `dist`. `vercel.json` adds security headers and long caching for `/_astro/*`.

This repository is connected to Vercel: pushing to `main` publishes the live site. Do not connect the app repository to this project, and do not run `vercel deploy` from the app folder.

## Licence

No open-source licence, so all rights are reserved. The app itself is MIT or Apache 2.0.

---

<div align="center">

🫖 <sub>Made by <a href="https://moekoworks.vercel.app/">Moeko Works</a>. A fan-inspired design, not affiliated with or endorsed by the creators of <i>Puella Magi Madoka Magica</i>.</sub>

</div>
