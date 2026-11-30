# Changelog

All notable changes to the AI-agents catalog are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/), and this
project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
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

## [0.1.0] - 2026-11-30

### Added
- Initial project scaffolding
- DESIGN.md design system contract
- packages/catalog-schema/resource.schema.json
- docs/system/ repository structure, overview, architecture, technology stack
- docs/research/ market, competitor, risk, governance research
- .serena project configuration

[Unreleased]: https://github.com/lawand12-dev/AI-agents/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/lawand12-dev/AI-agents/releases/tag/v0.1.0
