# ADR 2026-12-01: Deterministic Project Preparation Blueprint Engine, Version Intelligence, MCP SDK Posture, and Monochrome Redesign

## Status

Accepted (2026-12-01)

## Context

After auditing the ToolChain v2.0.0 repository and conducting live primary-source research via Context.dev on 2026-12-01, four structural product decisions were required to reach public launch quality:

1. **Project Preparation Engine:** Developers and coding agents need a way to describe a project (e.g., multi-tenant SaaS with auth, billing, ACID PostgreSQL, and MCP servers) and obtain a structured, vendor-independent engineering blueprint without introducing an LLM into ToolChain's query path or hardcoding one universal stack.
2. **Version Intelligence:** Real-world framework drift (such as agents choosing EOL React Router v6 when v8.5.3 is current and v7.18.7 is the supported security line, or Next.js 16.4.6 Active LTS vs 15 Maintenance LTS) requires distinguishing `latest_stable`, `recommended_version`, `minimum_supported`, `lts`, and a project's `installed_version`.
3. **MCP TypeScript SDK Evaluation:** Live Context.dev research on 2026-12-01 confirmed that `@modelcontextprotocol/sdk@1.32.2` is the maintained v1.x line (targeting MCP spec `2025-11-25`, security support through at least January 2027), while v2 (`@modelcontextprotocol/server@2.4.0`, `@modelcontextprotocol/client`) targets the newer `2026-07-28` spec revision.
4. **Visual Identity & Brand Logo Integration:** The prior pine-green/warm-beige theme conflicted with the newly supplied monochrome black-and-white ToolChain logo (`toolchain-logo.png`), and the product owner explicitly requested a Linear- and Vercel-inspired black-and-white monochrome design system.

## Decisions

### 1. Deterministic Zero-LLM Blueprint Engine (`@toolchain/catalog-core`)

- Added `prepareProjectBlueprint()` and `formatBlueprintMarkdown()` in `packages/catalog-core/src/blueprint.ts`.
- Exposed the exact same engine across all three surfaces: Web UI (`/prepare`), MCP (`prepare_project_blueprint` as Tool #7 on both stdio and `/api/mcp`), and CLI (`catalog prepare`).
- Every layer lists up to 3–5 matched candidates with transparent `why_matched` reasons, verified versions, trade-offs, alternatives, security notes, suggested install commands marked `requires_user_review: true`, compatible Agent Skills, MCP servers, and explicit `unresolved_decisions`. No universal winner is ever declared.

### 2. Schema & Runtime Version Intelligence

- Extended `knowledge/schemas/resource.base.schema.json` (`versions`) with optional `recommended_version`, `minimum_supported`, and per-major `tracked_majors[].docs_url` (100% backwards-compatible with existing v2.0.0 records).
- Added `checkVersionStatus(record, installedVersion)` in `packages/catalog-core/src/version.ts`, exposed via CLI (`catalog version <id> --installed <ver>`), MCP (`get_resource(..., installed_version)`), and Web UI (`DetailPage`).

### 3. MCP TypeScript SDK Strategy

- Retain `@modelcontextprotocol/sdk@^1.32.2` for the `v2.0.0` public release to preserve maximum compatibility with current coding-agent hosts negotiating `2025-11-25` across stdio and Vercel WebStandard Streamable HTTP.
- Achieved 100% tool and payload parity between `apps/mcp-server` (stdio) and `api/mcp.ts` (HTTP) across all 7 read-only tools.
- Deferred migration to `@modelcontextprotocol/server@2.x` (`2026-07-28` spec) until major IDE hosts (Claude Code, Cursor, Codex, VS Code) broadly negotiate `2026-07-28` by default.

### 4. Monochrome Linear + Vercel Visual System & Brand Asset Suite

- Extracted live computed styleguides for `linear.app` and `vercel.com` via `context-dev:web-styleguide`.
- Adopted a dark-first monochrome palette (`#08090a` canvas, `#0f1011` surface, `#f7f8f8` primary ink, `#9ba1a6` muted ink, `#232629` hairlines, `#ededed` primary monochrome actions) paired with a full Vercel-inspired light mode (`#fafafa`, `#ffffff`, `#171717`, `#52525b`, `#e4e4e7`).
- Verified all text and control contrast pairings programmatically against WCAG 2.2 AA (`#f7f8f8` on `#08090a` = 18.73:1; `#9ba1a6` on `#0f1011` = 7.29:1; `#636970` control border on `#0f1011` = 3.43:1).
- Generated transparent dark/light lockups, square marks, multi-size `favicon.ico`, PNG favicons, Apple touch icon, PWA icons, `site.webmanifest`, and a 1200x630 monochrome `og-image.png` under `assets/brand/` from `toolchain-logo.png`, synced to `apps/catalog-web/public/` during build and excluded from Vercel SPA rewrites.

## Consequences

- Every surface (Web, Remote MCP, stdio MCP, CLI) now shares deterministic search, comparison, version auditing, and project blueprint compilation from one compiled catalog.
- Contributors must keep `assets/brand/` and `knowledge/resources/` as canonical editable sources and never hand-edit `generated/` or `apps/catalog-web/public/`.
- Future SDK migration to `@modelcontextprotocol/server@2.x` is isolated to `apps/mcp-server/src/server.ts` and `api/mcp.ts`.
