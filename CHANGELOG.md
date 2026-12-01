# Changelog

All notable changes to the ToolChain catalog are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/), and this
project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- `LICENSE-DATA` (CC BY 4.0) alongside the MIT code license
- Architecture decision record for the ToolChain rename and stack upgrade
- Node.js `>=22.12` engine constraint and explicit `types: ["node"]` for per-package builds

### Changed

- Renamed the project from AI-agents to ToolChain across docs, links, package names, and the MCP
  server identity (`toolchain-catalog`)
- Renamed the npm workspace scope from `@ai-agents/*` to `@toolchain/*`
- Upgraded the toolchain: TypeScript 7.0, React 19.3, React Router 8.5, Vite 8.4, Tailwind 4.3,
  Vitest 5.1, Biome 2.6, Commander 15.1, js-yaml 5.5, commitlint 21, lint-staged 17, jsdom 31,
  `@types/node` 26
- Migrated the web UI from `react-router-dom` (v7) to `react-router` v8
- Replaced the ad-hoc `catalog` CLI start path with `dist/index.cjs`
- Rewrote the README, contributing guide, security policy, and getting-started guide to match the
  current implementation

### Fixed

- Removed 2 high-severity advisories via a `fast-json-patch` override for `ajv-cli`
- Added a Vite CSS side-effect declaration so TypeScript 7 can type-check the web entrypoint
- Excluded `data/` Markdown from Biome formatting so YAML frontmatter cannot be mangled
- Excluded generated catalog JSON and build output from Biome checks

### Added (initial scaffold)

- Repository structure (apps/, packages/, data/, site-data/, migrations/, generated/, skills/, evals/)
- Commit convention (Conventional Commits) with commitlint and CI enforcement
- Biome formatter and linter configuration
- Agent instructions (AGENTS.md) with mandatory post-change commit rule
- Category registry (100 categories across 18 groups) with multi-category support
- Catalog JSON Schema with `primary_category` field
- Entry template (TEMPLATE.md) and Supabase example entry
- Contributing guide, getting started guide, MCP interface documentation
- CI workflow (lint, typecheck, tests, schema validation)
- ADR template, evaluation methodology, security policy
- Per-app READMEs for catalog-web, mcp-server, catalog-cli

### Changed

- Upgraded category registry from 20 to 100 categories across 18 groups
- Replaced Prettier/ESLint with Biome for unified formatting and linting

### Fixed

- commitlint body line length (72 chars max) on all commit messages

## [2.1.0] - 2026-12-01

### Added

- Expanded the canonical catalog to 107 records across all 9 categories, with 9 curated
  collections, 6 engineering problem playbooks, and refreshed brand/SEO assets
- `search_resources` now returns `total`, `returned`, and `has_more` pagination metadata plus
  a hint when no records match
- Shared query tokenizer that preserves technology symbols (`C++`, `C#`, `F#`, `.NET`,
  `Node.js`, `react-router`)

### Changed

- Search ranking now ignores common English stopwords, raising the frozen retrieval
  evaluation to Recall@5 1.00 and MRR 1.00 on the current 10-query set

### Fixed

- Search no longer returns unrelated catalog-order records when a query has no matches; the
  CLI, MCP server, and local web API now return an empty result set
- One-letter queries no longer match every document as a substring
- The remote Streamable HTTP MCP server (`/api/mcp`) now returns the same discovery-card
  payload and `total`/`returned`/`has_more` metadata as the offline stdio server; it
  previously reported `total` equal to `returned` and omitted most card fields
- Both MCP transports now read their advertised version from `package.json`, so the
  `initialize` handshake no longer reports the stale `2.0.0`

## [0.1.0] - 2026-11-30

### Added

- Initial project scaffolding
- DESIGN.md design system contract
- packages/catalog-schema/resource.schema.json
- docs/system/ repository structure, overview, architecture, technology stack
- docs/research/ market, competitor, risk, governance research
- .serena project configuration

[Unreleased]: https://github.com/lawand12-dev/ToolChain/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/lawand12-dev/ToolChain/releases/tag/v0.1.0
