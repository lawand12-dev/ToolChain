---
schema_version: "2.0.0"
id: "tech:alpinejs"
record_revision: 2
kind: "library"
name: "Alpine.js"
aliases: ["Alpine", "AlpineJS"]
summary: "Rugged, minimal JavaScript framework adding declarative reactive behaviour to server-rendered HTML with lightweight x-data directives."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "components"]
maintainer:
  name: "Alpine.js Team"
  type: "community"
  url: "https://alpinejs.dev"
external_ids:
  npm_package: "alpinejs"
  purl: "pkg:npm/alpinejs"
  github_repo: "alpinejs/alpine"
links:
  official_site: "https://alpinejs.dev"
  documentation: "https://alpinejs.dev/start-here"
  repository: "https://github.com/alpinejs/alpine"
  changelog: null
  pricing: null
  security_advisories: null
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
languages: ["JavaScript", "TypeScript", "HTML"]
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
  latest_stable: "3.17.6"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2021-06-11"}]
fit:
  use_when:
    - {statement: "You are enhancing server-rendered HTML with dropdowns, toggles, and dialogs without adopting a SPA framework.", evidence_ids: ["ev-002"]}
    - {statement: "Your-stack templates (Blade, ERB, Django) pair well with Alpine's attribute-driven reactivity.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are building a large client-side application with complex routing and shared stores better served by a framework.", evidence_ids: ["ev-002"]}
    - {statement: "Your interactivity needs exceed what server-template attributes justify and a component framework fits better.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "In-HTML directives keep server stacks productive but can sprawl when logic outgrows template attributes.", evidence_ids: ["ev-002"]}
    - {statement: "Alpine favours progressive enhancement over component architecture, trading structure for simplicity.", evidence_ids: ["ev-002"]}
relationships:
  - {"target_id": "tech:vue", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Alpine.js adds declarative reactive behaviour directly in server-rendered markup as a lightweight alternative to a full component framework such as Vue for small interactive enhancements.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: "tech:npm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Alpine.js can be installed via npm per official installation documentation."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:react"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both build reactive user interfaces; Alpine adds behavior declaratively in markup while React builds component trees in JavaScript."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "x-html renders raw HTML; only bind it to sanitized content or trusted server templates."
evidence:
  - {id: "ev-001", claim: "Alpine.js is distributed under the MIT License in the alpinejs/alpine repository on GitHub.", source_url: "https://github.com/alpinejs/alpine/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Alpine.js describes its purpose, installation, and core APIs at the official site.", source_url: "https://alpinejs.dev/start-here", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official alpinejs/alpine release v3.17.6 confirms latest stable version 3.17.6.", source_url: "https://github.com/alpinejs/alpine/releases/tag/v3.17.6", source_tier: "tier1_official_primary", version_scope: "3.17.6", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "alternative_to tie to tech:vue documented: Alpine.js adds declarative reactive behaviour directly in server-rendered markup as a lightweight alternative to a full component framework such as Vue for small interactive enhancements.", "source_url": "https://alpinejs.dev", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official alpinejs/alpine releases page publishes the 3.x release history used for tracked majors.", source_url: "https://github.com/alpinejs/alpine/releases", source_tier: "tier1_official_primary", version_scope: "3.x", observed_at: "2026-12-15"}
  - {id: "ev-006", claim: "Official Alpine.js installation documentation installs Alpine via NPM (npm install alpinejs) and imports it into a bundle.", source_url: "https://alpinejs.dev/essentials/installation", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-007", claim: "Official React site describes React as the library for web and native user interfaces, built from components written in JavaScript.", source_url: "https://react.dev/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "alpinejs"
  install_command: "npm install alpinejs"
  module_formats: ["esm", "cjs"]
---

# Alpine.js

## Overview
Alpine.js is a lightweight framework that adds reactivity to HTML through directives such as x-data, x-show, x-on, and x-model. It is designed to complement server-rendered templates rather than replace the backend.

## When to use
- You are enhancing server-rendered HTML with dropdowns, toggles, and dialogs without adopting a SPA framework.
- Your-stack templates (Blade, ERB, Django) pair well with Alpine's attribute-driven reactivity.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You are building a large client-side application with complex routing and shared stores better served by a framework.
- Your interactivity needs exceed what server-template attributes justify and a component framework fits better.

## Installation and setup
```bash
npm install alpinejs
```

## Configuration and usage
```html
<div x-data="{ open: false }">
  <button @click="open = !open">Toggle</button>
  <p x-show="open">Hello from Alpine.js</p>
</div>

<script type="module">
  import Alpine from "alpinejs";
  Alpine.start();
</script>
```

## Limitations and trade-offs
- In-HTML directives keep server stacks productive but can sprawl when logic outgrows template attributes.
- Alpine favours progressive enhancement over component architecture, trading structure for simplicity.
- Complex client applications outgrow attribute-driven patterns and benefit from component frameworks.
- Behavior embedded in HTML is harder to unit-test and type-check than component codebases.

## Security and trust
- x-html renders raw HTML; only bind it to sanitized content or trusted server templates.
- Keep alpinejs patched and load it from SRI-protected sources when using a CDN build.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; Alpine.js follows semantic versioning on the 3.x line.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | alpinejs/alpine LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://alpinejs.dev/start-here | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
