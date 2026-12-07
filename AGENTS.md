# Laboratory frontend

A Vite, React and TypeScript app. Its design-system components are a copy of the Helix design system, kept in `src/components/helix/`. The company rule `sc-frontend-react` and the skill `sc-ui-components` say how to build screens here.

## Commands

| Task         | Command                                                                                           |
| ------------ | ------------------------------------------------------------------------------------------------- |
| Install      | `npm ci`                                                                                          |
| Run          | `npm run dev` (port 5173; `/api` proxies to `VITE_API_BASE_URL`, default `http://localhost:8080`) |
| Test         | `npm run test`                                                                                    |
| Lint         | `npm run lint`                                                                                    |
| Format check | `npm run format:check` (fix with `npm run format`)                                                |
| Build        | `npm run build`                                                                                   |
| Everything   | `bash scripts/check.sh` (must pass before you finish)                                             |

All dependencies come from the public npm registry. No token is needed.

## Layout

```
src/
  App.tsx            routes
  main.tsx           providers, font and stylesheet imports
  components/        shared wrappers over the design system; screens import only from here
  components/helix/  the copied design-system components; only the wrappers import from here
  features/<area>/   one folder per screen area: pages, area components, api.ts
  lib/               api client (api.ts), i18n (i18n.tsx, i18n-map.json)
  styles/index.css   the one theme file: all colours, type roles and sizes
  test/setup.ts      jest-dom setup
vendor/helix/        the design system's base token stylesheets (imported by styles/index.css)
scripts/
  check.sh                  the repo check
  sc-check-frontend.sh      the design-system gate that check.sh runs
loop/                       LoopForge handoff files; ignored by git, never commit
```

## Rules that matter here

- Import from `src/components/helix/` only inside the wrappers in `src/components/`. Screens use the wrappers.
- Server calls go through `src/lib/api.ts` only. No `fetch()` elsewhere.
- No hex colours and no pixel font sizes outside `src/styles/index.css`.
- Named exports only. No `export default`.
- Pin every dependency version exactly (no `^` or `~`).
- A visible string goes through `t()`, and its Thai entry goes in `src/lib/i18n-map.json` in the same change.
