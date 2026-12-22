# flower-ribbon-website

**Status: maintenance mode** (since 2026-12-22). Do only what is asked: fixes, dependency and compatibility updates,
release version changes and documentation. No new pages, features or redesigns unless the user asks for them.

Static Astro site for Flower Ribbon (https://flower-ribbon.vercel.app/). Node 24. No backend.

Read `README.md` first (where things live). The app itself is the sibling project `flower-ribbon` (in maintenance mode).

- Run: `npm run dev`. Check: `npm run build` (must finish with no errors).
- Change URLs, version or requirements in `src/data/site.ts` only.
- `src/data/technical.ts` mirrors the app's About text; update both together.
- Keep the look: Mami Tomoe tea-party inspiration, all art drawn in SVG here. No copyrighted series artwork.
- Respect `prefers-reduced-motion`; keep contrast AA in light and dark.
- Commit and push only when asked. Pushing to `main` deploys the live site.
