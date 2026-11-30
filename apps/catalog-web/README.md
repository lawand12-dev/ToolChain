# apps/catalog-web

Local browser UI for searching, browsing, comparing, and inspecting catalog sources.

- Vite + React + TypeScript, built as static assets.
- React Router for browse / detail / compare / project-choice routes.
- Search and filter state kept in URL search parameters.
- Tailwind CSS v4 semantic tokens; shadcn/ui on Base UI primitives.
- Two data adapters: localhost API backed by SQLite (downloadable app) and generated static data
  (public static site). Both return the same typed record and evidence shapes.

No remote API is required. Served from a small Node process bound to `127.0.0.1`.
