# Record Authoring (Schema v2)

## One Markdown file per resource

Each canonical resource lives in `knowledge/resources/<primary_category>/<subcategory>/<slug>.md`. For example:

```text
knowledge/resources/languages-and-runtimes/programming-languages/rust.md
knowledge/resources/frameworks-and-libraries/web-frameworks/nextjs.md
knowledge/resources/ai-and-agents/mcp-servers/github-mcp-server.md
knowledge/resources/data-and-storage/relational-databases/postgresql.md
```

Each file has two parts:

1. **YAML frontmatter** — validated against `knowledge/schemas/resource.base.schema.json` (plus kind-specific schemas under `knowledge/schemas/kinds/`). Carries the canonical `id` (`<prefix>:<slug>`), `kind`, `primary_category`, `subcategory`, `links`, `license`, `pricing`, `versions`, `fit`, `relationships`, `security`, `verification`, `evidence`, and `unknowns`.
2. **Markdown body** — 9 required H2 sections explaining the resource in concise, original engineering prose.

The Markdown file is the sole human-editable source. Never hand-edit `generated/` JSON or SQLite outputs; regenerate them with `npm run build:catalog`.

## Required H2 body sections

Every record must contain all 9 required H2 sections (validated by `scripts/validate-references.ts`):

```markdown
## Overview

## When to Use

## When to Avoid

## Installation and Setup

## Configuration and Usage

## Limitations and Trade-offs

## Security and Trust

## Version Notes

## Sources and Unknowns
```

Frontmatter holds structured facts; body sections explain context and trade-offs for humans and retrieval snippets. Never use prose as a substitute for structured `versions`, `license`, `pricing`, `relationships`, or `security` fields.

## Canonical frontmatter example (v2)

```yaml
---
schema_version: "2.0.0"
id: tech:example-framework
kind: framework
name: Example Framework
aliases: [example, example-js]
summary: "Short, original, source-backed engineering summary."
primary_category: frameworks-and-libraries
subcategory: web-frameworks
tags: [typescript, fullstack]
languages: [typescript]
links:
  official_site: "https://example.dev"
  documentation: "https://example.dev/docs"
  repository: "https://github.com/example-org/example"
  pricing: null
  changelog: "https://github.com/example-org/example/releases"
license:
  spdx: MIT
  status: verified
  commercial_ok: true
  copyleft: false
  evidence_ids: [ev-001]
pricing:
  model: free_oss
  status: verified
  tiers: []
  evidence_ids: [ev-001]
lifecycle:
  status: active
  last_checked_at: "2026-12-16"
verification:
  status: verified
  last_verified_at: "2026-12-16"
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: "2.4.0"
  tracked_majors:
    - major: "2"
      status: current
      released_at: "2026-06-01"
fit:
  use_when:
    - statement: "Building full-stack TypeScript web apps with server rendering."
      evidence_ids: [ev-002]
  avoid_when:
    - statement: "Deploying to memory-constrained edge runtimes without Node APIs."
      evidence_ids: [ev-002]
  tradeoffs:
    - statement: "Tighter framework conventions reduce boilerplate at the cost of custom router flexibility."
      evidence_ids: [ev-002]
relationships:
  - target_id: tech:react
    relation: requires
    source_version_range: ">=2.0.0"
    target_version_range: ">=19.0.0"
    status: verified
    evidence_ids: [ev-002]
  - target_id: tech:astro
    relation: alternative_to
    status: verified
    evidence_ids: [ev-002]
evidence:
  - id: ev-001
    claim: "Repository LICENSE file declares MIT license and latest release tag v2.4.0."
    source_url: "https://github.com/example-org/example"
    source_tier: tier1_official_primary
    version_scope: "2.4.0"
    observed_at: "2026-12-16"
  - id: ev-002
    claim: "Official documentation covers installation, React 19 requirement, and runtime constraints."
    source_url: "https://example.dev/docs"
    source_tier: tier1_official_primary
    version_scope: "2.x"
    observed_at: "2026-12-16"
unknowns:
  - "Independent third-party security audit status is not published."
---
```

## Mandatory source trust and completeness rules

All new and edited records must follow [`source-trust-and-data-rules.md`](../operations/source-trust-and-data-rules.md):

- **Never cite directories, review sites, social posts, or blogspam** (`ycombinator.com`, `producthunt.com`, `g2.com`, `crunchbase.com`, `medium.com`, `reddit.com`, `x.com`, `wikipedia.org`, URL shorteners) as `tier1_official_primary` or `tier2_registry_advisory`.
- **Use `tier2_registry_advisory` for registries and advisory DBs** (`npmjs.com`, `pypi.org`, `crates.io`, `osv.dev`, `nvd.nist.gov`, `endoflife.date`), never `tier1_official_primary`.
- **Keep `unknown` explicit:** Never guess a version, license, pricing tier, or compatibility edge. Record unknowns in `unknowns[]`.
- **Keep `verification.status` honest:** A record cannot be `verified` without at least one valid `tier1_official_primary` source.

## Build and verification gates

Run all gates before opening a PR or committing catalog edits:

```bash
npm run validate
npm run check:data
npm run check:trust -- --diff
npx tsx scripts/check-urls.ts --diff
npm run report:perfect
```

Link checks prove a URL responds with HTTP 200; `check:trust` proves the source domain and tier obey ToolChain provenance rules. Human review remains responsible for engineering fit, version traps, licensing nuance, and security judgment.
