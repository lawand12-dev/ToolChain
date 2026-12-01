---

name: catalog-research
description: Query the ToolChain evidence-first engineering catalog. Use when you need to find, compare, or inspect engineering tools/frameworks with verifiable evidence and explicit unknowns.
---

# Catalog Research skill

Use the read-only ToolChain catalog to find engineering tools, frameworks, libraries, MCP servers, and agent skills — with evidence, not opinions.

## When to use

- You need to find a tool for a specific task or constraint.
- You need to compare candidates on factual dimensions.
- You need to inspect sources/evidence before recommending something.
- You need explicit unknowns rather than guessing.

## How to query

This skill pairs with the read-only MCP server (`apps/mcp-server`, stdio). Prefer MCP tools; or read `generated/catalog.json`.

### `search_resources`

```
{ "query": "vector database", "kind": ["library"], "categories": ["vector-database"], "limit": 5 }
```

- Hard filters first; deterministic ordering; **no unexplained score.**
- Returns up to 5 (max 20); includes `fit.matched` reasons + evidence IDs.

### `get_resource`

```
{ "id": "devtool-supabase" }                 # full profile
{ "id": "devtool-supabase", "section": "error-handling" }  # one section
```

### `compare_resources`

```
{ "ids": ["devtool-supabase", "lib-postgresql"] }   # up to 5; never crowns a winner
```

## Evidence rules (honor the catalog)

- Every factual claim has an evidence ID → source URL + verification state.
- Preserve `unknown` / `stale` / `disputed` / `not inspected`. **Don't fill gaps with guesses.**
- `editorial_inference` ≠ `verified_from_official_source`.
- No universal "best" or aggregate score; explain fit per scenario.
- Categories are factual tags, not quality signals. See `data/categories/registry.json`.
- Price ≠ license.

## Per-section retrieval

Folder-per-tool entries expose sections (`overview`, `why`, `capabilities`, `quickstart`, `error-handling`, `pricing`, `limitations`, `evidence`, `related`, …). Request one section to save context.

## Build locally

```bash
npx tsx scripts/build-catalog.ts
npx tsx scripts/build-sqlite.mjs
node scripts/check-freshness.js
```
