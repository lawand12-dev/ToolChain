# Agent instructions — ToolChain repository

## Current focus

Website development and updates for `toolchain.run` (`apps/catalog-web`) are
paused for now. Focus on the MCP servers, CLI, query core, schemas, data, and
supporting packages unless the task explicitly concerns the website.

Do not publish the npm packages (`@toolchain-run/catalog-cli`,
`@toolchain-run/mcp-server`) or register ToolChain in the official MCP Registry
yet. These releases wait until the product is reliable and good, and require
explicit approval before running any publish or registry command.

## Self-dogfooding: use ToolChain MCP + CLI in this repo

This repo ships agent configs so sessions here use ToolChain itself:
`opencode.json` (OpenCode) and `.mcp.json` (Claude Code / generic MCP
clients) both register a local stdio server
(`node apps/mcp-server/dist/index.js`, `TOOLCHAIN_PROFILE=full`).

- Build once per checkout (dist is gitignored): `npm run build --workspace=@toolchain-run/mcp-server && npm run build --workspace=@toolchain-run/catalog-cli`
- Prefer MCP tools over guessing: `search_resources`, `get_resource` (supports persona `view: compact | founder | principal_engineer | coding_agent | security_dd | full`), `compare_resources` (supports `view` + `repo_files`), `pin_for` for exact versions, `never_use_for` before adopting, `select_stack` for one-per-layer stacks.
- CLI equivalents: `node apps/catalog-cli/dist/index.cjs search|get|compare|pin|audit --founder|policy check|migrate|adr|dispute ...`

## Catalog v2.2 & 8-Layer Elite Data Rules (RFC 0004)

Every agent authoring, reviewing, or auditing records in `knowledge/resources/` must follow [`docs/system/operations/source-trust-and-data-rules.md`](docs/system/operations/source-trust-and-data-rules.md) and [`docs/rfcs/0004-elite-source-of-truth-architecture.md`](docs/rfcs/0004-elite-source-of-truth-architecture.md):

- **Schema v2.2 is strictly additive:** valid `schema_version` values are `2.0.0`, `2.1.0`, and `2.2.0`. Never break v2.0/v2.1 records or remove `elite_v20` / `elite_v21` counters in `report:perfect`.
- **OSS vs Closed-Source/SaaS Elite parity:** `packages/catalog-core/src/perfect.ts` grades records on two equal-rigor tracks (`delivery_model`: `open_source | source_available` vs `closed_source_saas | managed_api | proprietary_binary`). Never fabricate `links.repository`, `openssf_scorecard`, `manifest_file`, or synthetic `tracked_majors` for closed-source/unversioned SaaS; use the SaaS parity fields (`links.pricing`, `links.status_page`, `links.trust_center`, `links.terms_of_service`, `operations.compliance_certifications`, `agent_access.sdk_languages`, `links.changelog`).
- **8 layers / 32 dimensions for Top-N Elite records:** include `pricing.cost_checkpoints` (MVP / Startup / Enterprise), `fit.runtime_constraints[]`, `capabilities[].can_replace[]`, `security.mcp_blast_radius` (on MCP servers), `decision_events[]`, `human_fit.talent_pool_liquidity`, `human_fit.geo_availability` / `restricted_regions[]`, and `evidence[].authority_type`. Leave unverified facts explicit in `unknowns[]` — never guess.
- **Quarantined Tier 3/4 field notes:** put reproducible community issues/postmortems only in `known_regrets[]` (HTTPS URL, no shorteners, non-future dates; use `resolved_at` + `resolution_url` when fixed), never mixed into Tier 1 `evidence[]`.
- **Taxonomy governance:** keep 12 top-level categories (`knowledge/taxonomy/categories.yaml`, depth 2), target 5–12 subcategories per category, and enforce a >=10-tool floor before adding a new subcategory. Never duplicate multi-purpose platforms across categories.
- **No firewall surface / evals deferred:** the install-time firewall was removed; do not re-introduce firewall references. Defer public benchmark/eval runs unless explicitly requested.

## External catalog discovery & launch references

- **`punkpeye/awesome-mcp-servers`** (`https://github.com/punkpeye/awesome-mcp-servers`)
  - Do **not** clone locally. Fetch on demand via the GitHub MCP (`get_file_contents` on `owner: "punkpeye"`, `repo: "awesome-mcp-servers"`, `path: "README.md"`) or GitHub API using the configured GitHub token whenever the user asks.
  - **Catalog data:** use as a discovery feed to find/update MCP server records in `data/` (still validate against `docs/system/operations/source-trust-and-data-rules.md`).
  - **Launch target:** once `@toolchain-run/mcp-server` is approved for public release, submit a PR to list ToolChain here.

## Mandatory rule: propose a commit after every major change

After every major change — a finished feature, bug fix, refactor, docs update, test addition, or any coherent set of edits — the AI assistant **must**:

1. **Review** the changes: `git status --short` and `git diff --stat`.
2. **Propose** a ready-to-run commit sequence (copy-paste ready):

   ```bash
   git add .
   git commit -m "<type>[scope]: <subject>"
   ```

3. **Wait for your approval** before running it, unless you have explicitly auto-approved commits.

Do not leave the working tree with uncommitted major changes without offering this commit proposal.

## Commit message format — Conventional Commits

```
<type>[optional scope]: <subject>

<body>

<footer>
```

| Part      | Rules                                                                         |
| --------- | ----------------------------------------------------------------------------- |
| `type`    | One of: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`      |
| `scope`   | Optional. Module/area name (see allowed scopes below). Lowercase, kebab-case. |
| `subject` | Imperative mood, max 72 chars, no trailing period, no leading capital.        |
| `body`    | Wrapped at 72 chars. Explain _why_ and what changed, not just _what_.         |
| `footer`  | Breaking changes (`BREAKING CHANGE:`), closed issues (`Closes: #123`).        |

### Allowed scopes

`catalog-web`, `mcp-server`, `catalog-cli`, `catalog-core`, `catalog-schema`,
`catalog-store-sqlite`, `catalog-ui`, `source-adapters`, `docs`, `data`,
`evals`, `generated`, `migrations`, `site-data`, `skills`, `*`

### Examples

```
feat(catalog-web): add compare route

Render a side-by-side table for up to four user-selected records.
Search and filter state is preserved in URL search params.

Closes: #8
```

```
fix(mcp-server): handle empty search results

Return an empty array instead of throwing when no records match.
Previously the MCP server responded with a 500 error.
```

```
feat(catalog-cli)!: drop legacy --sync flag

BREAKING CHANGE: `--sync` is removed. Use `catalog update` instead.
```

### Breaking changes

Append `!` after the type or scope, e.g. `feat(catalog-cli)!: ...`, and add a
`BREAKING CHANGE:` line in the footer describing the migration.

## Pre-commit checklist

Before every commit, verify:

- [ ] No hardcoded secrets (API keys, passwords, tokens) — use env vars only.
- [ ] All user inputs validated (Zod at UI boundaries, Ajv for catalog frontmatter).
- [ ] SQL injection prevention via parameterized queries.
- [ ] XSS prevention via sanitized HTML output.
- [ ] Error messages don't leak sensitive data.
- [ ] No `console.log` statements left in code.
- [ ] Immutability: create new objects, never mutate shared state.
- [ ] Files <800 lines, functions <50 lines, nesting ≤4 levels.
- [ ] Tests pass (target 80%+ coverage).
- [ ] Format and lint: `biome check --apply` (covers JS/TS/JSON/MD); `npx tsc --noEmit` for TypeScript types.
- [ ] Catalog edits pass `npm run validate`, `npm run check:data`, and `npm run check:trust -- --diff` (see `docs/system/operations/source-trust-and-data-rules.md`).

## Git workflow

- Work on a feature branch off `main`: `git checkout -b feat/short-description`.
- Commit early and often; each commit should be atomic and single-purpose.
- Push with `-u` on first push: `git push -u origin <branch>`.
- Open a PR with a comprehensive summary and test plan; analyze the full commit
  history before review.
- Never commit to `main` directly without a PR review.

## Documentation structure

When making significant changes, update the matching docs:

- `docs/releases/` - per-version release records (every shipped version); keep `CHANGELOG.md` in sync.
- `docs/plans/` - active execution plans; move completed/superseded plans to `docs/plans/archive/`.
- `docs/rfcs/` - proposals before accepted decisions.
- `docs/adr/` - accepted architecture/boundary decisions.
- `docs/runbooks/` - repeatable maintainer procedures (release, deploy, freshness, rollback).
- `docs/postmortems/` - incidents/regressions and preventive actions.
- `docs/metrics/` - benchmark/catalog-growth snapshots over time.

## Enforcement

- Local: `npm run commitlint` lints the latest commit.
- CI: GitHub Actions blocks non-conforming commits on PRs and pushes to `main`.
- Commit template: `git config commit.template .gitmessage` pre-fills the editor.
