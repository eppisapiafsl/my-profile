# Eduardo Pisapia — Portfolio

A ReactLynx portfolio for a mobile platform and developer experience engineer. It includes a profile, selected experience, impact metrics, a skills overview, and a writing section for planned community articles.

## Development

```sh
npm install
npm run dev
```

The project builds both web and Lynx bundles with Rsbuild.
The production build also copies the Lynx web runtime into `dist/lynx-runtime` for same-origin loading on GitHub Pages.

## Validation

```sh
npm run typecheck
npm run lint
npm run build
```

Husky runs the TypeScript check and ESLint before each push. Keep those checks quick and deterministic so problems are caught before publishing a branch.

## Project structure

- `src/App.tsx` contains the page sections and their resume-backed content.
- `src/locales/en.json` and `src/locales/es.json` contain the English and Spanish page copy; `src/localization/i18n.ts` configures i18next for Lynx.
- `src/App.css` contains the semantic visual tokens, responsive layouts, and dark/light themes.
- `.husky/pre-push` runs the local quality checks.
- `docs/AI_CONTENT_GUIDE.md` defines localization and portfolio voice guidelines.
- `docs/AI_DESIGN_SYSTEM_GUIDE.md` defines semantic theme tokens, typography, contrast, and responsive layout conventions.
