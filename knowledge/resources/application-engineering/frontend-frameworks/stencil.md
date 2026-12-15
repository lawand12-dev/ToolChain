---
schema_version: "2.0.0"
id: "tech:stencil"
record_revision: 2
kind: "library"
name: "Stencil.js"
aliases: ["Stencil"]
summary: "Web Components compiler by Ionic that builds reusable, framework-agnostic custom elements with TypeScript, JSX, and lazy loading."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "components", "compiler"]
maintainer: {name: "Stencil core team", type: "community", url: "https://stenciljs.com"}
external_ids: {npm_package: "@stencil/core", purl: "pkg:npm/%40stencil/core", github_repo: "stenciljs/core"}
links: {official_site: "https://stenciljs.com", documentation: "https://stenciljs.com/docs/introduction", repository: "https://github.com/stenciljs/core", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.45.6"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-07-06'
    - major: '1'
      status: eol
      released_at: '2019-06-01'
      snapshot_path: "knowledge/versions/tech-stencil/1.md"
      migration_url: "https://registry.npmjs.org/%40stencil%2Fcore"
    - major: '2'
      status: eol
      released_at: '2020-08-31'
      snapshot_path: "knowledge/versions/tech-stencil/2.md"
      migration_url: "https://registry.npmjs.org/%40stencil%2Fcore"
    - major: '3'
      status: eol
      released_at: '2023-01-25'
      snapshot_path: "knowledge/versions/tech-stencil/3.md"
      migration_url: "https://registry.npmjs.org/%40stencil%2Fcore"
    - major: '4'
      status: current
      released_at: '2023-06-26'
    - major: '5'
      status: unknown
      released_at: '2026-02-28'
fit:
  use_when:
    - {statement: "You publish a reusable component library that must work inside React, Angular, Vue, or plain HTML.", evidence_ids: ["ev-002"]}
    - {statement: "You want standards-based Web Components with TypeScript, JSX, and lazy loading built in.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need components inside a single framework and gain nothing from framework-agnostic custom elements.", evidence_ids: ["ev-002"]}
    - {statement: "You expect server-side rendering and hydration identical to a full meta-framework without extra setup.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Stencil compiles to standard Web Components, but the compiler/runtime and output targets are another layer to learn and pin.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "Stencil components are authored in TypeScript with JSX support.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:lit", relation: "alternative_to", status: "conditional", conditions: "Lit templates native Web Components directly; Stencil compiles them with its own runtime and tooling preset.", evidence_ids: ["ev-002"]}
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Add @stencil/react-output-target in stencil.config.ts to generate React wrappers for Stencil web components (React v17+)."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Stencil generates browser custom elements; sanitize any user data bound into shadow DOM and keep @stencil/core patched."
evidence:
  - {id: "ev-001", claim: "Stencil is distributed under the MIT License in the stenciljs/core repository on GitHub.", source_url: "https://github.com/stenciljs/core/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Stencil documentation describes building Web Components, framework integrations, components, and distribution.", source_url: "https://stenciljs.com/docs/introduction", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official stenciljs/core release v4.45.6 corresponds to recorded latest stable version 4.45.6.", source_url: "https://github.com/stenciljs/core/releases/tag/v4.45.6", source_tier: "tier1_official_primary", version_scope: "4.45.6", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official stenciljs/core releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/stenciljs/core/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official stenciljs/core releases page lists versioned releases with publication dates."
    source_url: "https://github.com/stenciljs/core/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Stencil React integration documentation describes @stencil/react-output-target to generate React component wrappers for Stencil web components and lists support for React v17+."
    source_url: "https://stenciljs.com/docs/react"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Stencil releases."
  - "Output-target and lazy-loading defaults per release were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "@stencil/core"
  install_command: "npm install -D @stencil/core"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Stencil.js

## Overview
Stencil.js is a compiler from Ionic for building reusable Web Components. Components are written with TypeScript, JSX or TSX, decorators, and shadow DOM, then compiled to small, framework-agnostic custom elements that lazy-load and work in any major framework or plain HTML.

## When to use
- Design systems and component libraries shared across React, Angular, Vue, and vanilla pages.
- Teams that want standard Web Components with a batteries-included compiler preset.

## When to avoid
- Single-framework apps where native React/Vue components are simpler than custom elements.
- Projects needing metaframework SSR/routing rather than a component compiler.

## Installation and setup
Scaffold a component project, or add Stencil to an existing one:
```bash
npm init stencil
npm install -D @stencil/core
```

## Configuration and usage
A minimal Stencil component:
```tsx
import { Component, Prop, h } from "@stencil/core";

@Component({ tag: "hello-world", shadow: true })
export class HelloWorld {
  @Prop() name: string = "world";
  render() { return <p>Hello {this.name}</p>; }
}
```

## Limitations and trade-offs
- Stencil trades single-framework simplicity for portability; interop wrappers per framework add surface area.
- Shadow DOM styling and form-associated controls need deliberate design-system work.
- Pin compiler and runtime versions together; output targets evolve across releases.

## Security and trust
- Stencil generates browser custom elements; sanitize any user data bound into shadow DOM and keep @stencil/core patched.
- Audit generated components for unsafe HTML injection points and keep @stencil/core patched.
- License claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Stencil versions @stencil/core semantically; follow the upgrade guide before jumping majors because output targets change.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Stencil is distributed under the MIT License in the stenciljs/core repository on GitHub. | https://github.com/stenciljs/core/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Stencil documentation describes building Web Components, framework integrations, components, and distribution. | https://stenciljs.com/docs/introduction | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Stencil releases. Output-target and lazy-loading defaults per release were not pinned in this revision.
