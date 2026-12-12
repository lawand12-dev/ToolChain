# @toolchain-run/catalog-cli

Terminal CLI (`catalog`) over the local compiled catalog (`generated/catalog.sqlite`, or `$CATALOG_DB`, or the cache under `~/.local/share/toolchain/catalog.sqlite`). Read-only at query time: it never executes cataloged code. Requires Node.js >= 22.13.

From a checkout: `npm run catalog -- <command> [options]`. Global flag: `--compact` emits single-line JSON instead of pretty JSON.

## Commands

Commands and flags match `src/index.ts`. Formats are per-command (`--format json|human`, or `md|json|cyclonedx` where noted); commands without a `--format` print JSON.

| Command                                        | Description                                                                                                                                                                                                                                                        |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `search [query...]`                            | Search with hard pre-filters (`--kind`, `--category`, `--subcategory`, `--tag`, `--license`, `--compatible-with`, `--language`, `--platform`, `--pricing`, `--open-source`, `--self-hostable`, `--lifecycle`, `-n/--limit`); `--format json` (default) or `human`. |
| `get <id>`                                     | Full record by canonical ID (redirects resolve automatically); `--summary` for the Layer 2 decision summary, `--installed <ver>` for a version check.                                                                                                              |
| `version <id>`                                 | Latest, recommended, LTS, and migration status; `-i/--installed <ver>` evaluates an installed version. `--format json                                                                                                                                              | human`(default`human`).                                                                                    |
| `compare <ids...>`                             | Side-by-side dimension matrix for 2-5 resources. No winner declared. JSON output.                                                                                                                                                                                  |
| `compat <id>`                                  | Verified outgoing/incoming compatibility edges; `--target <id>`, `--relation <rel...>`, `--depth 1-4` for multi-hop traversal.                                                                                                                                     |
| `path <from> <to>`                             | Shortest verified compatibility/dependency path; `--max-depth 1-6` (default 4).                                                                                                                                                                                    |
| `audit [target]`                               | Audit a directory or manifest (`package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`; default `.`); `--format md                                                                                                                                                | json                                                                                                       | cyclonedx`(default`md`). |
| `taxonomy`                                     | Categories, subcategories, and live counts; `--category <slug>`, `--format json                                                                                                                                                                                    | human`(default`human`).                                                                                    |
| `collections [slug]` (alias `stacks`)          | List curated reference stacks, or inspect one by slug. JSON output.                                                                                                                                                                                                |
| `playbooks [slug]` (alias `problems`)          | List engineering problem playbooks, or inspect one by slug. JSON output.                                                                                                                                                                                           |
| `prepare <description...>` (alias `blueprint`) | Deterministic zero-LLM blueprint; `-l/--lang`, `-d/--deploy`, `-r/--req`, `--constraint`, `--existing`, `--no-skills`, `--no-mcp`; `--format md                                                                                                                    | json`(default`md`), `--emit-starter <dir>`writes`AGENTS.md`, `.mcp.json`, `docs/adr/001-initial-stack.md`. |
| `sections <id>` / `section <id> <name>`        | List H2 section names of a record, or fetch one named section.                                                                                                                                                                                                     |
| `resolve <query...>`                           | Resolve a name, alias, domain, PURL, repo, or legacy ID to its canonical resource. JSON output.                                                                                                                                                                    |
| `impact <id>`                                  | Downstream impact of a change event (`--event`, `--from`, `--to`, `--advisory`, `--summary`, `--brief`). JSON output.                                                                                                                                              |
| `conflicts <ids...>`                           | Detect incompatibilities, missing dependencies, overlap, and lifecycle risks in a stack. JSON output.                                                                                                                                                              |
| `choose` / `choices` / `unsave <id>`           | Record (`--resource`, `--project` required; `--rationale`, `--constraint`, `--alternative`, `--id`), list, or remove local project choices.                                                                                                                        |
| `init`                                         | Print or write MCP config + skill for an agent client (`--agent claude                                                                                                                                                                                             | cursor                                                                                                     | codex                    | opencode | generic`, `--dir`, `--write`; print-only by default). |
| `build` / `validate`                           | Build catalog JSON + SQLite + indexes; validate entries, taxonomy, references, and prompt-injection checks (checkout only, needs `scripts/`).                                                                                                                      |
| `update`                                       | Download the latest verified SQLite snapshot (`--url`, `--force`); checksum-verified before write.                                                                                                                                                                 |
| `start` (alias `browse`)                       | Prints how to serve the local browser UI (`apps/catalog-web`); the CLI does not serve pages itself.                                                                                                                                                                |

## Examples

```bash
npm run catalog -- search "vector database" --format human
npm run catalog -- search --category application-engineering --license MIT -n 5 --format json
npm run catalog -- get tech:prisma --summary
npm run catalog -- version tech:react-router --installed 6.28.0
npm run catalog -- compare tech:drizzle-orm tech:prisma
npm run catalog -- compat tech:postgresql --depth 2
npm run catalog -- audit . --format md
npm run catalog -- taxonomy --format human
npm run catalog -- prepare "Multi-tenant SaaS with auth, Stripe billing, and Postgres" --lang TypeScript --format md
npm run catalog -- choose --resource tech:postgresql --project billing-api --rationale "ACID joins and Row-Level Security"
```

## Data locality

Project choices (`choose`/`choices`) are stored locally and are never uploaded. No cloud sync. The only network call is `catalog update`, which downloads a checksum-verified catalog snapshot; all query commands run against the local SQLite file.

## Development

```bash
cd apps/catalog-cli
npm install
npm run dev
```
