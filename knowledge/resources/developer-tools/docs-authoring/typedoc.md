---
schema_version: "2.0.0"
id: "tech:typedoc"
record_revision: 1
kind: "library"
name: "TypeDoc"
aliases: ["typedoc"]
summary: "Documentation generator that turns TypeScript type information and JSDoc/TSDoc comments into navigable HTML or Markdown API references."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "documentation", "typescript", "cli-first"]
maintainer:
  name: "TypeStrong / TypeDoc contributors"
  type: "community"
  url: "https://typedoc.org"
external_ids:
  github_repo: "TypeStrong/typedoc"
links:
  official_site: "https://typedoc.org"
  documentation: "https://typedoc.org/documentation/"
  repository: "https://github.com/TypeStrong/typedoc"
  changelog: "https://github.com/TypeStrong/typedoc/releases"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source documentation generator."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  note: "Reference generator for TypeScript libraries; output is static HTML (or Markdown via plugins) for docs sites."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.28.20"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2014-05-24"
    - major: '1'
      status: unknown
      released_at: "2020-08-31"
fit:
  use_when:
    - {statement: "You publish a TypeScript library and want accurate API references generated from exported types and TSDoc comments.", evidence_ids: ["ev-002"]}
    - {statement: "You need to document public signatures, generics, and deprecated members without hand-maintained duplicates.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your docs are primarily prose/guides, where Docusaurus/VitePress authoring matters more than API extraction.", evidence_ids: ["ev-002"]}
    - {statement: "Your codebase is untyped JavaScript with little JSDoc; extraction quality drops sharply.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Types-faithful API references that cannot drift from signatures, traded against TSDoc comment discipline across the codebase.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: tech:lunr
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:markdown-it
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:minimatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  permissions_required: ["static_build_pipeline", "filesystem_read_write"]
  trust_notes: "TypeDoc executes as a build tool over your sources; pin its version and plugins, and review generated HTML before publishing."
evidence:
  - {id: "ev-001", claim: "The official TypeStrong/typedoc repository publishes TypeDoc under the Apache-2.0 licence.", source_url: "https://github.com/TypeStrong/typedoc", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official TypeDoc documentation covers entry points, options, themes, comment conventions, and plugin usage.", source_url: "https://typedoc.org/documentation/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms TypeStrong/typedoc latest stable version 0.28.20 (accessed 2026-12-12).","source_url":"https://github.com/TypeStrong/typedoc/releases/tag/v0.28.20","source_tier":"tier2_registry_advisory","version_scope":"0.28.20","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:typedoc: versions.tracked_majors (source: https://registry.npmjs.org/typedoc).'
    source_url: https://registry.npmjs.org/typedoc
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:lunr for tech:typedoc: npm registry dependencies of typedoc@0.28.20: ^2.3.9 (source: https://registry.npmjs.org/typedoc).'
    source_url: https://registry.npmjs.org/typedoc
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:markdown-it for tech:typedoc: npm registry dependencies of typedoc@0.28.20: ^14.3.0 (source: https://registry.npmjs.org/typedoc).'
    source_url: https://registry.npmjs.org/typedoc
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:minimatch for tech:typedoc: npm registry dependencies of typedoc@0.28.20: ^10.2.5 (source: https://registry.npmjs.org/typedoc).'
    source_url: https://registry.npmjs.org/typedoc
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:yaml for tech:typedoc: npm registry dependencies of typedoc@0.28.20: ^2.9.0 (source: https://registry.npmjs.org/typedoc).'
    source_url: https://registry.npmjs.org/typedoc
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  package_ecosystem: "npm"
  package_name: "typedoc"
  install_command: "npm install -D typedoc"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# TypeDoc

## Overview

TypeDoc reads TypeScript source and emits API documentation from exported symbols and TSDoc comments. It understands generics, interfaces, enums, and module structure, linking signatures faithfully. The default theme outputs a static HTML site; plugins add Markdown output and integrations.

## When to use

- You publish a TypeScript library and want accurate API references generated from exported types and TSDoc comments.
- You need to document public signatures, generics, and deprecated members without hand-maintained duplicates.

## When to avoid

- Your docs are primarily prose/guides, where Docusaurus/VitePress authoring matters more than API extraction.
- Your codebase is untyped JavaScript with little JSDoc; extraction quality drops sharply.

## Installation and setup

Install TypeDoc as a dev dependency:

```bash
npm install -D typedoc
npx typedoc --version
```

## Configuration and usage

Generate reference HTML from your library entry point:

```json
{
  "entryPoints": ["src/index.ts"],
  "out": "docs/api",
  "readme": "none",
  "name": "my-lib"
}
```

Run `npx typedoc` (reads `typedoc.json`); document exported symbols with `/** ... */` TSDoc and `@deprecated` where applicable.

## Limitations and trade-offs

- Only exported, reachable symbols are documented well; internal helpers need deliberate exposure or exclusions.
- TSDoc quality becomes the docs quality: sparse comments produce sparse, confusing references.
- Large monorepos need per-package TypeDoc runs and index pages assembled by the docs site.

## Security and trust

- Generated HTML includes source comments verbatim; scrub internal notes from public TSDoc before publishing.
- Pin typedoc and theme/plugin versions; build-time plugins execute arbitrary code.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (Apache-2.0).
- Options evolve between majors; keep `typedoc.json` under version control with the generator version.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | TypeDoc repository and Apache-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official TypeDoc documentation | typedoc.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
