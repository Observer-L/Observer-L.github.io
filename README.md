# Observer-L.github.io

Personal portfolio, creative tools showcase, open-source archive, and writing index for **观测者 (`Observer-L`)** — live at [observer-l.github.io](https://observer-l.github.io).

## Architecture & Aesthetic

- **Stack**: Vite 6 + React 19 + TypeScript + vanilla CSS design tokens (`oklch`) + `motion` (`LazyMotion`).
- **Design Language**: Pure light Swiss/editorial gallery inspired by `recent.design` — two-weight typography (`Inter` 400/500 + `JetBrains Mono` + `Noto Sans SC`), `1680px` shell, pinned `220px` sidebar, `ResizeObserver` shortest-column masonry, sticky pill toolbar with scroll-fade masks, and a 3-zone split lightbox inspector.
- **Zero Auth & Zero Presence Clutter**: Static, zero-backend architecture with no Sign In/Sign Out flows, no multiplayer cursors, and no third-party tracking scripts.
- **Sibling Pages Safety**: Uses query-parameter navigation (`?view=&cat=&sort=&item=&lang=`) so static GitHub Pages deep links never 404 and never collide with sibling project sites such as [observer-l.github.io/vhs-studio](https://observer-l.github.io/vhs-studio/).

## Legacy Site Backup

The original 2017–2019 Jekyll (Duet theme) website is preserved intact on the local branch `backup/legacy-site` (pinned at commit `335776d`). All 15 original Chinese essays and curated historical visual projects are carried forward into the redesigned **Writing** and **Archive** views.

## Local Development

```bash
npm install
npm run dev
```

## Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## GitHub Pages Deployment

`.github/workflows/pages.yml` builds `dist/` (with `.nojekyll`) on pushes to `master` / `main` and deploys via GitHub Actions (`actions/deploy-pages@v4`). Ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions** when publishing.
