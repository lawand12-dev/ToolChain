---
schema_version: "2.0.0"
id: "tech:mermaid"
record_revision: 1
kind: "library"
name: "Mermaid"
aliases: ["mermaid-js"]
summary: "JavaScript library that renders diagrams (flowcharts, sequence diagrams, ERDs, state charts) from compact text definitions in Markdown and web pages."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "documentation", "markdown", "javascript", "typescript"]
maintainer:
  name: "Mermaid contributors (Knutsen team origin)"
  type: "community"
  url: "https://mermaid.js.org"
external_ids:
  context7_id: "/mermaid-js/mermaid"
  github_repo: "mermaid-js/mermaid"
links:
  official_site: "https://mermaid.js.org"
  documentation: "https://mermaid.js.org/intro/"
  repository: "https://github.com/mermaid-js/mermaid"
  changelog: "https://github.com/mermaid-js/mermaid/releases"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source JavaScript library and CLI companion."
  status: "verified"
platforms: ["browser", "linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Text-to-diagram library embedded in GitHub, GitLab, Obsidian, Docusaurus, and MkDocs workflows."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "12.4.1"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-12-02'
    - major: '6'
      status: eol
      released_at: '2016-05-29'
      snapshot_path: "knowledge/versions/tech-mermaid/6.md"
      migration_url: "https://registry.npmjs.org/mermaid"
    - major: '7'
      status: eol
      released_at: '2017-01-29'
      snapshot_path: "knowledge/versions/tech-mermaid/7.md"
      migration_url: "https://registry.npmjs.org/mermaid"
    - major: '8'
      status: eol
      released_at: '2018-12-18'
      snapshot_path: "knowledge/versions/tech-mermaid/8.md"
      migration_url: "https://registry.npmjs.org/mermaid"
    - major: '9'
      status: eol
      released_at: '2022-04-07'
      snapshot_path: "knowledge/versions/tech-mermaid/9.md"
      migration_url: "https://registry.npmjs.org/mermaid"
    - major: '10'
      status: unknown
      released_at: '2023-02-21'
    - major: '11'
      status: unknown
      released_at: '2024-08-23'
    - major: '12'
      status: current
      released_at: '2026-09-10'
    - major: '13'
      status: unknown
      released_at: '2026-11-04'
fit:
  use_when:
    - {statement: "You document architecture, sequences, or state machines as version-controlled text inside Markdown instead of binary images.", evidence_ids: ["ev-002"]}
    - {statement: "You render diagrams in browsers or static sites (Docusaurus/MkDocs) from the same source that lives in Git.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need pixel-perfect diagram layout control or freeform drawing; use a vector tool and export SVG/PNG.", evidence_ids: ["ev-002"]}
    - {statement: "Untrusted diagram source will be rendered for other users without sanitisation (see security notes).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Diffable, reviewable diagrams as text, traded against a text-layout engine with limited fine placement control.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:docusaurus", relation: "works_with", conditions: "Docusaurus renders Mermaid blocks via its Mermaid theme/plugin integration in Markdown/MDX docs.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mkdocs-material", relation: "works_with", conditions: "MkDocs Material renders Mermaid diagrams through its built-in superfences/highlighting integration.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: tech:cytoscape
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:d3
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dayjs
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:dompurify
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:katex
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:marked
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
security:
  execution_model: "local_code"
  permissions_required: ["browser_script_execution", "static_build_pipeline"]
  trust_notes: "Mermaid rendering executes in the browser/build pipeline; enable securityLevel strict/sandbox for untrusted diagram sources."
evidence:
  - {id: "ev-001", claim: "The official mermaid-js/mermaid repository publishes Mermaid under the MIT licence.", source_url: "https://github.com/mermaid-js/mermaid", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Mermaid documentation covers diagram syntax (flowchart, sequence, class, ER, state), configuration, and embedding.", source_url: "https://mermaid.js.org/intro/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 12.4.1 confirmed via npm registry dist-tag latest for mermaid = 12.4.1 (GitHub monorepo tag @mermaid-js/tiny@12.4.1 agrees). (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/mermaid/latest", "source_tier": "tier1_official_primary", "version_scope": "12.4.1", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mermaid: versions.tracked_majors (source: https://registry.npmjs.org/mermaid).'
    source_url: https://registry.npmjs.org/mermaid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cytoscape for tech:mermaid: npm registry dependencies of mermaid@12.4.1: ^3.34.0 (source: https://registry.npmjs.org/mermaid).'
    source_url: https://registry.npmjs.org/mermaid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:d3 for tech:mermaid: npm registry dependencies of mermaid@12.4.1: ^7.9.0 (source: https://registry.npmjs.org/mermaid).'
    source_url: https://registry.npmjs.org/mermaid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:dayjs for tech:mermaid: npm registry dependencies of mermaid@12.4.1: ^1.11.21 (source: https://registry.npmjs.org/mermaid).'
    source_url: https://registry.npmjs.org/mermaid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:dompurify for tech:mermaid: npm registry dependencies of mermaid@12.4.1: ^3.4.17 (source: https://registry.npmjs.org/mermaid).'
    source_url: https://registry.npmjs.org/mermaid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:katex for tech:mermaid: npm registry dependencies of mermaid@12.4.1: ^0.18.0 (source: https://registry.npmjs.org/mermaid).'
    source_url: https://registry.npmjs.org/mermaid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:marked for tech:mermaid: npm registry dependencies of mermaid@12.4.1: ^16.3.0 (source: https://registry.npmjs.org/mermaid).'
    source_url: https://registry.npmjs.org/mermaid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/mermaid). npm time: major 0 last published 2016-01-27; major 7 first published 2017-01-29; zero publishes since || npm time: major 6 last publish…'
    source_url: https://registry.npmjs.org/mermaid
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
spec:
  package_ecosystem: "npm"
  package_name: "mermaid"
  install_command: "npm install mermaid"
  module_formats: ["esm", "umd"]
  typescript_types: "bundled"
---

# Mermaid

## Overview

Mermaid is a JavaScript library that turns compact text definitions into rendered diagrams: flowcharts, sequence diagrams, class and ER diagrams, state charts, Gantt charts, and more. Diagram source lives in Markdown fences, so diagrams diff and review like code. It runs in browsers, static-site builds, and via a CLI for CI rendering to SVG/PNG.

## When to use

- You document architecture, sequences, or state machines as version-controlled text inside Markdown instead of binary images.
- You render diagrams in browsers or static sites (Docusaurus/MkDocs) from the same source that lives in Git.

## When to avoid

- You need pixel-perfect diagram layout control or freeform drawing; use a vector tool and export SVG/PNG.
- Untrusted diagram source will be rendered for other users without sanitisation (see security notes).

## Installation and setup

Install Mermaid as a web/build dependency:

```bash
npm install mermaid
npx -y @mermaid-js/mermaid-cli --version || true
```

## Configuration and usage

Minimal browser usage, plus the Markdown fence form used by docs sites:

```javascript
import mermaid from 'mermaid';
mermaid.initialize({ startOnLoad: true, securityLevel: 'strict' });
```

In Markdown (GitHub/Docusaurus/MkDocs): open a ` ```mermaid ` fence, write `flowchart TD` and indented nodes, then close the fence.

## Limitations and trade-offs

- Layout is automatic: complex diagrams can be hard to make pixel-perfect without contortions.
- Very large diagrams render slowly in-browser; pre-render SVGs at build time for docs.
- Syntax is Mermaid-specific; export to images is the portability escape hatch.

## Security and trust

- Diagram labels can inject HTML if `securityLevel` is loose; keep `strict` (or `sandbox`) for user-supplied sources.
- Pin the mermaid version in lockfiles: renderer output (SVG ids/layout) changes between minors.

## Version notes

- Exact latest stable release was not pinned for this record; releases are published on GitHub (MIT).
- Diagram syntax is largely additive, but rendering/security defaults can change in minors; snapshot-test generated SVGs.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Mermaid repository and MIT licence | github.com | 2026-12-11 |
| `ev-002` | Official Mermaid documentation | mermaid.js.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one.
