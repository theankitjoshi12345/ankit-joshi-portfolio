# Ankit Joshi — Portfolio

A single-page portfolio built with React, TypeScript, Vite, Motion, and Lucide. The production build pre-renders the page into static HTML, then hydrates it in the browser for navigation, themes, and animation.

## Development

```bash
npm ci
npm run dev
```

## Validation

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run verify:build
```

Content is stored in `src/data.ts`. Theme colors and responsive styles are in `src/styles.css`. The first visit uses light mode; a visitor's choice is saved in local storage. Decorative animation can be paused, and reduced motion preferences are respected. `scripts/prerender.mjs` writes the rendered page into `dist/index.html`; `scripts/verify-build.mjs` checks its content and public assets.

## Deployment

`render.yaml` defines a static Render service using `npm ci && npm run build` and publishing `dist`. GitHub Actions runs validation on main and pull requests. The Score Companion screenshots come from the project's documented local demonstration with sample sheet music and no real user data. The Lost Language screenshot was captured from the live game's Light Chamber. SourceWise requires Google sign-in, so its functional screenshot awaits approved demo access.

The canonical domain is `ankit-joshi.com.np`. The approved portrait is stored locally in `public/images`; favicon assets are derived from it. The education card uses the University's [unaltered vertical SVG](https://louisiana.edu/themes/custom/louisiana/assets/img/ULL-logo-vertical.svg). `sitemap.xml` includes the portrait URL, and `index.html` includes Person and WebSite structured data. The résumé is intentionally not published because it includes Register Report information. Phone, GPA, scholarship amount, and the client name and location are not published.
