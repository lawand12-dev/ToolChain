# Commit convention

This repository follows [Conventional Commits](https://www.conventionalcommits.org/).
Commit messages are linted locally with `commitlint` and enforced in CI via
`.github/workflows/commitlint.yml`.

Good commit messages are the project's changelog, code review context, and
future archaeology. Write them for a reader who has never seen this code before.

---

## Grammar

```
<type>[optional scope][!]: <subject>

<why and what changed>

<details: motivation, trade-offs, contrast with previous behavior>

<footer: breaking changes, issues, migration path>
```

---

## Subject line rules

| Rule   | Detail                                                                           |
| ------ | -------------------------------------------------------------------------------- |
| Type   | One of: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`         |
| Mood   | Imperative ("add", not "added"; "fix", not "fixed")                              |
| Length | Max 72 characters                                                                |
| Case   | Lowercase type; no leading capital; no trailing period                           |
| Scope  | Optional, lowercase kebab-case: `catalog-web`, `mcp-server`, `docs`, `data`, `*` |

**Bad:** `Fixed the search bug in catalog web`  
**Good:** `fix(catalog-web): handle empty search results gracefully`

---

## Body rules (this is where "longer and better" lives)

The body is required whenever the change is non-trivial. It should answer:

1. **Why** was this change made?
2. **What** was the previous behavior, and what is it now?
3. **What trade-offs** were considered?
4. **What does this affect** (users, APIs, file formats, behavior)?
5. **Is there anything to be aware of** (edge cases, migration, known limitations)?

Wrap at 72 characters. Separate paragraphs with blank lines.

**Bad body:**

```
fix search bug
```

**Better body:**

```
Previously, `search_resources` threw a 500 error when zero records matched
a query. This made the MCP server unusable for empty result sets, which are
common when filtering by obscure capability or platform.

Now the function returns an empty array with a `meta.total` of `0`. Clients
can render an empty state instead of surfacing a server error. No API
surface changed; response shape is unchanged for non-empty results.

Affected callers: catalog-web browse page, mcp-server search tool.
```

---

## Body template

Copy this into your commit editor and fill in each section:

```
<type>[scope]: <subject>

## Problem
What prompted this change? What was broken, missing, or confusing?

## Change
What exactly was added, removed, or modified?

## Behavior before vs after
Describe the old behavior and the new behavior concretely.

## Trade-offs
What alternatives were considered and why was this approach chosen?

## Impact
Who or what is affected? APIs, users, file formats, performance, security?

## Notes
Edge cases, known limitations, migration steps, follow-up items.

Closes: #123
```

---

## Footer rules

| Footer                        | Use                                                                       |
| ----------------------------- | ------------------------------------------------------------------------- |
| `BREAKING CHANGE:`            | Describe the breaking change and migration path. Required when using `!`. |
| `Closes: #123`                | Issue this commit resolves.                                               |
| `Refs: #123`                  | Related issue or PR.                                                      |
| `Signed-off-by: Name <email>` | DCO sign-off if required.                                                 |

Breaking changes must append `!` after type or scope:

```
feat(catalog-cli)!: remove --sync option

## Problem
The `--sync` flag duplicated `catalog update` and caused confusion about
which command actually refreshed the catalog.

## Change
Removed `--sync` from `catalog start` and `catalog update`. Both commands
now always refresh from the local SQLite snapshot.

## Behavior before vs after
Before: `--sync` forced a re-download; without it, stale data could be served.
After: All commands read from the local snapshot; use `catalog update` to refresh.

## Migration
Replace `catalog start --sync` with `catalog update && catalog start`.

BREAKING CHANGE: `--sync` is removed. Run `catalog update` instead.
```

---

## Allowed scopes

`catalog-web`, `mcp-server`, `catalog-cli`, `catalog-core`, `catalog-schema`,
`catalog-store-sqlite`, `catalog-ui`, `source-adapters`, `docs`, `data`,
`evals`, `generated`, `migrations`, `site-data`, `skills`, `*`

Use `*` only for cross-cutting or repo-wide changes.

---

## Complete examples

### Feature

```
feat(catalog-web): add compare route with side-by-side table

## Problem
Users could not compare multiple engineering resources side by side. Each
record page existed in isolation, making trade-off decisions difficult.

## Change
Added a new `/compare` route under `apps/catalog-web/src/routes/compare`.
Users select 2-4 records via the browse page; selection is encoded in URL
search params so refresh and sharing preserve the comparison. The route
renders a scrollable table with pinned dimension names and evidence links
at the fact level.

## Behavior before vs after
Before: No comparison surface existed; users opened multiple tabs manually.
After: `/compare?ids=lang-ts,lib-react,lib-vue` renders a shared table.

## Trade-offs
URL-encoded IDs keep state shareable but limit selection to 4 records for
readability on narrow screens. A store-based approach (Zustand) was
rejected because URL state better matches the "no global store by default"
rule.

## Impact
New route, new component (`CompareTable`), no API changes.

Closes: #14
```

### Fix

```
fix(mcp-server): return empty array instead of 500 on no matches

## Problem
`search_resources` threw an unhandled error when zero records matched a
query. The MCP client surfaced a raw 500 error instead of an empty result
set, breaking the agent's search flow.

## Change
Wrapped the search call in `apps/mcp-server/src/tools/search.ts` to return
`[]` with `meta.total: 0` when no records match. Added a unit test for the
empty-result case.

## Behavior before vs after
Before: `GET /search?q=nonexistent` → HTTP 500 with stack trace.
After: `GET /search?q=nonexistent` → `{ items: [], meta: { total: 0 } }`.

## Impact
MCP server only; catalog-web already handled empty results defensively.

Closes: #22
```

### Refactor

```
refactor(catalog-core): extract ranking logic into pure function

## Problem
Ranking logic was inline inside `searchResources`, making it impossible to
unit test in isolation and hard to reuse from the CLI.

## Change
Extracted `rankResources(results, filters)` into
`packages/catalog-core/src/ranking.ts` as a pure function with no side
effects. `searchResources` now calls it. All existing callers unchanged.

## Behavior before vs after
Identical external behavior; internal structure changed only.

## Trade-offs
Pure function is easier to test but requires passing filters explicitly
rather than reading from closure. This improves testability at minor
call-site verbosity.

## Impact
New file `ranking.ts`; `searchResources` simplified. No API change.

Closes: #31
```

---

## Local setup

```bash
# Use the commit template in your editor (pre-fills subject/body/footer)
git config commit.template .gitmessage

# Lint the latest commit
npm run commitlint

# Lint a range of commits
npx commitlint --from main --to HEAD
```

---

## What makes a commit "better" in this repo

- **Subject** tells _what_ changed in 72 chars or fewer.
- **Body** tells _why_, _how it differed before_, and _what was traded off_.
- **Footer** links to issues and flags breaking changes clearly.
- **Scope** makes it obvious which part of the repo is affected at a glance.
- **No secrets, no console.log, tests pass** — see the pre-commit checklist in `AGENTS.md`.
