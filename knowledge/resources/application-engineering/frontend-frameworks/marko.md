---
schema_version: "2.0.0"
id: "tech:marko"
record_revision: 1
kind: "library"
name: "Marko"
aliases: ["Marko.js"]
summary: "Tag-based UI templating library from eBay that compiles readable templates to fast renderers for server and browser components with HTML-first syntax."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "ssr", "components", "performance"]
maintainer: {name: "Marko contributors", type: "community", url: "https://markojs.com"}
external_ids: {npm_package: "marko", purl: "pkg:npm/marko", github_repo: "marko-js/marko"}
links: {official_site: "https://markojs.com", documentation: "https://markojs.com/docs/getting-started", repository: "https://github.com/marko-js/marko", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript", "Marko"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.5.6"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2014-09-19'
    - major: '2'
      status: unknown
      released_at: '2015-02-16'
    - major: '3'
      status: eol
      released_at: '2016-03-11'
      snapshot_path: "knowledge/versions/tech-marko/3.md"
      migration_url: "https://registry.npmjs.org/marko"
    - major: '4'
      status: unknown
      released_at: '2017-03-02'
    - major: '5'
      status: unknown
      released_at: '2021-01-21'
    - major: '6'
      status: current
      released_at: '2025-04-11'
fit:
  use_when:
    - {statement: "You render HTML-heavy pages server-side and want a compile-to-JavaScript templating language with components.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer HTML-like templates over JSX and value small, fast streaming renders.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team standardizes on JSX/React and would treat a separate templating language as extra surface.", evidence_ids: ["ev-002"]}
    - {statement: "You need the broadest hiring and library ecosystem for a greenfield browser app.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Marko templates compile ahead of time for speed, but the custom syntax is a second language to learn and tool.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "alternative_to", status: "conditional", conditions: "Marko is a compile-time templating and component system; React uses JSX/runtime rendering in JavaScript.", evidence_ids: ["ev-002"]}
  - target_id: tech:magic-string
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Marko escapes output by default; audit any raw-HTML (`html()`) paths as trusted-only sinks."
evidence:
  - {id: "ev-001", claim: "Marko is distributed under the MIT License in the marko-js/marko repository on GitHub.", source_url: "https://github.com/marko-js/marko/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Marko documentation describes getting started, templates, components, and rendering.", source_url: "https://markojs.com/docs/getting-started", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms marko latest stable version 6.5.6 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/marko","source_tier":"tier2_registry_advisory","version_scope":"6.5.6","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:marko: versions.tracked_majors (source: https://registry.npmjs.org/marko).'
    source_url: https://registry.npmjs.org/marko
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:magic-string for tech:marko: npm registry dependencies of marko@6.5.6: ^1.4.5 (source: https://registry.npmjs.org/marko).'
    source_url: https://registry.npmjs.org/marko
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/marko). npm time: major 1 last published 2015-09-27; major 4 first published 2016-10-26; zero publishes since || npm time: major 3 last published…'
    source_url: https://registry.npmjs.org/marko
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Marko releases."
  - "Exact Marko major-line support windows were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "marko"
  install_command: "npm install marko"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Marko

## Overview
Marko is an open-source UI library from eBay built around a tag-based templating language. Templates compile to efficient JavaScript renderers that run on the server and in the browser, with components, streaming, and HTML-first markup.

## When to use
- Server-rendered, HTML-heavy pages where template readability and fast first paint matter.
- Teams comfortable adopting a compiled templating language instead of JSX.

## When to avoid
- JSX-centric React codebases where Marko syntax adds a parallel programming model.
- Projects needing the largest third-party component ecosystem.

## Installation and setup
```bash
npm install marko
```

## Configuration and usage
A minimal Marko template (`hello.marko`):

```marko
<div>
  <h1>Hello ${input.name}!</h1>
  <p>Rendered by Marko</p>
</div>
```

## Limitations and trade-offs
- Marko templates compile ahead of time for speed, but the custom syntax is a second language to learn and tool.
- Tooling, editor support, and hiring pool are smaller than for JSX/React.
- Compiled-template debugging differs from JavaScript debugging in JSX.

## Security and trust
- Marko escapes output by default; audit any raw-HTML (`html()`) paths as trusted-only sinks.
- Keep marko patched via npm audit and the marko-js/marko GitHub advisories.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Marko versions semantically; follow migration guidance on major releases.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Marko is distributed under the MIT License in the marko-js/marko repository on GitHub. | https://github.com/marko-js/marko/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Marko documentation describes getting started, templates, components, and rendering. | https://markojs.com/docs/getting-started | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Marko releases. Exact Marko major-line support windows were not pinned in this revision.
