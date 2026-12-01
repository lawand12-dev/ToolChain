# ADR: ToolChain rename and 2026-12 stack upgrade

- **Status:** Accepted
- **Date:** 2026-12-01
- **Supersedes:** package naming in the 2026-11-30 ADRs
- **Related:** `docs/system/technology-stack.md`

## Context

The repository and product were originally named "AI-agents". The product is now **ToolChain**, a
local-first, evidence-first catalog of engineering tools. The old name described a category of
software, not this product, and it leaked into package names, the MCP server identity, docs, and
links.

At the same time, the dependency set had drifted several major versions behind the current
releases. The web app used `react-router-dom` v6, React 18, and Vite 5; the toolchain used
TypeScript 5, Vitest 2, and Biome 1. `react-router-dom` is no longer the primary package in the
React Router v8 line.

## Decision

1. **Rename the project to ToolChain.**
   - Root package: `toolchain`.
   - Workspace scope: `@toolchain/*`.
   - MCP server identity: `toolchain-catalog`.
   - Repository links: `https://github.com/lawand12-dev/ToolChain`.
   - Historical 2026-11-30 ADRs keep their decisions but use the new package names.

2. **Upgrade to the current major versions** (verified 2026-12-01):

   | Package                            | Version |
   | ---------------------------------- | ------- |
   | TypeScript                         | 7.0.2   |
   | React / React DOM                  | 19.3.1  |
   | React Router (`react-router`)      | 8.5.3   |
   | Vite                               | 8.4.0   |
   | `@vitejs/plugin-react`             | 6.3.0   |
   | Tailwind CSS / `@tailwindcss/vite` | 4.3.5   |
   | `@base-ui/react`                   | 1.9.0   |
   | Vitest / `@vitest/coverage-v8`     | 5.1.2   |
   | Biome                              | 2.6.9   |
   | Commander                          | 15.1.0  |
   | js-yaml                            | 5.5.0   |
   | commitlint                         | 21.3.0  |
   | lint-staged                        | 17.6.3  |
   | jsdom                              | 31.0.1  |
   | `@types/node`                      | 26.6.11 |

   `@modelcontextprotocol/sdk` remains pinned at 1.32.2; the later MCP SDK/protocol
   audit is recorded in [the MCP support ADR](20261201-mcp-sdk-protocol-support.md).
   Zod remains at 4.6.7, verified 2026-12-01.

3. **Move the web app to `react-router` v8.** `react-router-dom` stops at v7; v8 exposes the DOM
   routers and hooks from the `react-router` package.

4. **Pin Node types explicitly.** TypeScript 7 no longer resolves `@types/node` for per-package
   builds in this workspace layout, so the root tsconfig sets `"types": ["node"]` and the engine is
   `>=22.12`.

5. **Exclude authored data from the formatter.** Biome 2's Markdown formatter re-indents YAML
   frontmatter in `data/`, breaking the build. `data/**` is excluded from Biome formatting,
   linting, and assists; the catalog build and Ajv validation remain the authority there.

6. **License code and data separately.**
   - Source code: MIT (`LICENSE`).
   - Original catalog records and generated derivatives: CC BY 4.0 (`LICENSE-DATA`).

## Consequences

- The rename is a breaking change for anyone importing `@ai-agents/*`. The project is pre-1.0 and
  unpublished, so no migration path is provided.
- TypeScript 7 is the native-port line; it type-checks this repository, but some editor and tooling
  integrations may lag. Keep the lockfile pinned.
- `node:sqlite` is still experimental. The build and tests pass on Node 22.22.2, but a stable
  driver or a JSON-only fallback remains a pre-release decision.
- Biome 2 formatting produced a large one-time diff across docs and scripts. Generated output and
  authored catalog data are excluded to prevent recurrence.
- The public site and local API still read generated JSON. Wiring the UI to the SQLite API is a
  separate change.

## Alternatives considered

- **Keep `react-router-dom` at v7.** Rejected: it misses v8 and keeps a compatibility shim.
- **Stay on TypeScript 5.** Rejected: the repository compiles cleanly on 7 after the explicit Node
  types fix.
- **Use Apache-2.0 for code.** Viable, but MIT is simpler and maximizes adoption for a catalog and
  developer tool. CC BY 4.0 keeps the catalog reusable with attribution.
- **Format `data/` with Biome.** Rejected: it corrupts YAML frontmatter.
