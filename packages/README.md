# packages/

Shared libraries with no deployable entrypoint of their own. Used by the apps in `apps/`.

- `catalog-schema/` — JSON Schema, TypeScript types, validation (Ajv). The public catalog contract.
- `catalog-core/` — search, filtering, comparison, compatibility. Deterministic; no LLM.
- `catalog-store-sqlite/` — database build/read/query adapter (SQLite + FTS5).
- `catalog-ui/` — shared React pages, components, design tokens, and data hooks.
- `source-adapters/` — read-only GitHub / registry / advisory ingestion.

Do not add a package as empty scaffolding. Create each boundary with its first working vertical slice.
