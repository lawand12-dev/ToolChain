# ADR 20261130: node:sqlite + real FTS5 (no better-sqlite3)

## Status

Accepted. Implemented.

## Context

`technology-stack` said `better-sqlite3`, repo-first said `node:sqlite` RC, `packages/catalog-store-sqlite` declared unused `better-sqlite3`, `scripts/build-sqlite` used `node:sqlite`. FTS5 table created but **empty `categories`**, `content='resources'` referencing nonexistent `resources.categories`, `MATCH`/`COUNT` failing. No read/query. No single schema. `node:sqlite` needs Node 22.

## Decision

**`node:sqlite` `DatabaseSync`** (Node 22), no native build, `node:sqlite` is a builtin. **Standalone FTS5** `resources_fts(name,summary,body,categories)` populated from `resources` + `categories`. **One schema** (`SCHEMA_SQL` == migration `001_initial.sql`), **one `insertsForRecord`**. `@toolchain/catalog-store-sqlite` provides **read/query**: `openCatalog`, `allRecords`, `getResource`, `getSections`, `searchFts`, `searchCatalog`. Node engine >=22.

## Consequences

`MATCH` + `bm25` + `COUNT` verified; `searchCatalog` = FTS candidates + shared hard filters + deterministic rank. Node 22.22.2 in CI.
