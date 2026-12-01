# apps/catalog-web

Local browser UI for searching, browsing, comparing, and inspecting catalog sources.

## Tech stack

- Vite 8 + React 19 + TypeScript 7 (built as static assets)
- React Router 8 for browse / detail / compare / project-choice routes
- Tailwind CSS 4 with semantic CSS-variable tokens
- Base UI 1.9 primitives, composed shadcn-style in-repo

## Data adapters

1. **Localhost API** — backed by SQLite (downloadable app, bound to `127.0.0.1`)
2. **Static data** — generated public JSON (for static site deployment)

Both return the same typed record and evidence shapes.

## Scripts

```bash
npm run dev      # Start local dev server
npm run build    # Build static assets
npm run preview  # Preview production build
```

## Routes

| Route             | Purpose                                   |
| ----------------- | ----------------------------------------- |
| `/browse`         | Search, filter, explore all records       |
| `/compare`        | Compare 2-4 selected records side by side |
| `/choices`        | Inspect locally saved project choices     |
| `/resources/[id]` | Full record detail page                   |

## Development

```bash
cd apps/catalog-web
npm install
npm run dev
```

No remote API is required. Served from a small Node process bound to `127.0.0.1`.
