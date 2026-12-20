# Ankit Joshi — Portfolio

A single-page portfolio built with React, TypeScript, Vite, Motion, and Lucide.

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
```

Content is stored in `src/data.ts`. Theme colors and responsive styles are in `src/styles.css`. The first visit uses light mode; a visitor's choice is saved in local storage. Decorative animation can be paused, and reduced motion preferences are respected.

## Deployment

`render.yaml` defines a static Render service using `npm ci && npm run build` and publishing `dist`. GitHub Actions runs validation on main and pull requests. Project screenshots in `public/projects` were captured from the respective live applications.

The canonical domain is `ankit-joshi.com.np`. The résumé is intentionally not published because it includes Register Report information. A personal photograph and Figma design reference can be added when supplied.
