---
schema_version: "2.0.0"
id: "tech:lit"
record_revision: 2
kind: "library"
name: "Lit"
aliases: ["LitElement", "lit-html"]
summary: "Lightweight library for building fast, standards-based Web Components with reactive properties, scoped styles, and TypeScript-first templates."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "components", "webassembly"]
maintainer:
  name: "Lit Team"
  type: "community"
  url: "https://lit.dev"
external_ids:
  context7_id: "/lit/lit"
  npm_package: "lit"
  purl: "pkg:npm/lit"
  github_repo: "lit/lit"
links:
  official_site: "https://lit.dev"
  documentation: "https://lit.dev/docs/"
  repository: "https://github.com/lit/lit"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser"]
languages: ["JavaScript", "TypeScript"]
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
  latest_stable: "3.3.3"
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2023-10-10"}]
  lts: null
fit:
  use_when:
    - {statement: "You are building reusable, framework-agnostic custom elements that must work across frameworks or plain HTML pages.", evidence_ids: ["ev-002"]}
    - {statement: "You want scoped component styles and reactive properties without adopting a full application framework.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a complete application framework with built-in routing, server rendering conventions, and data fetching.", evidence_ids: ["ev-002"]}
    - {statement: "Your team strongly prefers JSX-based component authoring over tagged-template literals.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Web Components encapsulation helps reuse but requires care with form association, styling seams, and focus/ARIA patterns.", evidence_ids: ["ev-002"]}
    - {statement: "Lit intentionally stays a component library, leaving routing and application architecture to the host framework.", evidence_ids: ["ev-002"]}
relationships:
  - {"target_id": "tech:react", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Lit documentation says Lit components are standard web components comparable to building apps with a framework like React, while embracing the browser native component model.", "status": "verified", "evidence_ids": ["ev-004"]}
  - {"target_id": "tech:vue", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Lit documentation compares building highly interactive apps with Lit components to doing so with a framework like Vue, while minimizing lock-in to a framework.", "status": "verified", "evidence_ids": ["ev-004"]}
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lit documentation describes using TypeScript with Lit via decorators and type declarations."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Lit escapes template interpolations by default; treat unsafeHTML and similar directives as trusted-content-only escape hatches."
evidence:
  - {id: "ev-001", claim: "Lit is distributed under the BSD-3-Clause License in the lit/lit repository on GitHub.", source_url: "https://github.com/lit/lit/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Lit describes its purpose, installation, and core APIs at the official site.", source_url: "https://lit.dev/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official lit/lit release lit@3.3.3 confirms latest stable version 3.3.3.", source_url: "https://github.com/lit/lit/releases/tag/lit%403.3.3", source_tier: "tier1_official_primary", version_scope: "3.3.3", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "alternative_to tie to tech:react documented: Lit documentation says Lit components are standard web components comparable to building apps with a framework like React, while embracing the browser native component model.", "source_url": "https://lit.dev/docs/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official lit/lit releases page publishes the versioned release history used for tracked majors.", source_url: "https://github.com/lit/lit/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-006", claim: "Official lit/lit releases page lists versioned releases.", source_url: "https://github.com/lit/lit/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-007", claim: "Official Lit documentation states Lit works in vanilla JavaScript or with TypeScript for better ergonomics using decorators and type declarations.", source_url: "https://lit.dev/docs/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time."
spec:
  package_ecosystem: "npm"
  package_name: "lit"
  install_command: "npm install lit"
  module_formats: ["esm"]
  typescript_types: "bundled"
---

# Lit

## Overview
Lit is a library for building Web Components using standard custom elements, Shadow DOM, and reactive properties. Templates are written with lit-html tagged templates, and styles are scoped per component.

## When to use
- You are building reusable, framework-agnostic custom elements that must work across frameworks or plain HTML pages.
- You want scoped component styles and reactive properties without adopting a full application framework.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You need a complete application framework with built-in routing, server rendering conventions, and data fetching.
- Your team strongly prefers JSX-based component authoring over tagged-template literals.

## Installation and setup
```bash
npm install lit
```

## Configuration and usage
```typescript
import { LitElement, html } from "lit";

class HelloWorld extends LitElement {
  render() {
    return html`<p>Hello from Lit</p>`;
  }
}

customElements.define("hello-world", HelloWorld);
```

## Limitations and trade-offs
- Web Components encapsulation helps reuse but requires care with form association, styling seams, and focus/ARIA patterns.
- Lit intentionally stays a component library, leaving routing and application architecture to the host framework.
- Shadow DOM styling and theming need deliberate CSS custom property design for host-page integration.
- Complex application concerns such as routing and server state remain the host application's responsibility.

## Security and trust
- Lit escapes template interpolations by default; treat unsafeHTML and similar directives as trusted-content-only escape hatches.
- Validate URLs and attributes set from user input to avoid injecting active content into components.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Latest stable patch was not pinned in this record; Lit maintains semantic versioning for the lit package documented at lit.dev.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | BSD-3-Clause license in official repository | lit/lit LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://lit.dev/docs/ | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time.
