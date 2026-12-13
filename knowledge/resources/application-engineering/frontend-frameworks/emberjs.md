---
schema_version: "2.0.0"
id: "tech:emberjs"
record_revision: 1
kind: "library"
name: "Ember.js"
aliases: ["Ember"]
summary: "Mature, convention-over-configuration JavaScript application framework with tracked reactivity, routing, Ember Data, and a batteries-included CLI."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "routing"]
maintainer:
  name: "Ember.js Community"
  type: "community"
  url: "https://emberjs.com"
external_ids:
  context7_id: "/emberjs/ember.js"
  npm_package: "ember-source"
  purl: "pkg:npm/ember-source"
  github_repo: "emberjs/ember.js"
links:
  official_site: "https://emberjs.com"
  documentation: "https://guides.emberjs.com/release/"
  repository: "https://github.com/emberjs/ember.js"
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
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Active framework with periodic LTS releases; not archived or deprecated, but releases follow a stability-first cadence."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "7.5.0"
  tracked_majors: [{"major": "7", "status": "current", "released_at": "2026-05-12"}]
  lts: null
fit:
  use_when:
    - {statement: "You maintain a long-lived, large single-page application that benefits from Ember's LTS release train and conventions.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants routing, data layer, forms, and build tooling standardized by one framework release cadence.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting a small content site or widget where a lightweight component library ships less overhead.", evidence_ids: ["ev-002"]}
    - {statement: "You want the fastest-moving ecosystem features; Ember deliberately evolves on a slower, stability-first cadence.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Ember's stability and LTS support come with slower adoption of new patterns compared with React or Vue ecosystems.", evidence_ids: ["ev-002"]}
    - {statement: "The integrated conventions reduce decisions but increase framework-specific learning surface for new hires.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:angular", relation: "alternative_to", status: "verified", conditions: "Alternative full application framework; the better fit depends on team familiarity and LTS needs.", evidence_ids: ["ev-002"]}
  - target_id: tech:babel
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Ember escapes templates by default; use triple-stache raw insertion only with sanitized HTML."
evidence:
  - {id: "ev-001", claim: "Ember.js is distributed under the MIT License in the emberjs/ember.js repository on GitHub.", source_url: "https://github.com/emberjs/ember.js/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official documentation for Ember.js describes its purpose, installation, and core APIs at the official site.", source_url: "https://guides.emberjs.com/release/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"npm registry confirms ember-source latest stable version 7.5.0 (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/ember-source","source_tier":"tier2_registry_advisory","version_scope":"7.5.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (7) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/ember-source", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-005", "claim": "Tracked majors (7) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/ember-source", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:babel for tech:emberjs: npm registry dependencies of ember-source@7.5.0: ^7.24.4 (source: https://registry.npmjs.org/ember-source).'
    source_url: https://registry.npmjs.org/ember-source
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:emberjs: npm registry dependencies of ember-source@7.5.0: ^4.0.0 (source: https://registry.npmjs.org/ember-source).'
    source_url: https://registry.npmjs.org/ember-source
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:emberjs: npm registry dependencies of ember-source@7.5.0: ^7.5.2 (source: https://registry.npmjs.org/ember-source).'
    source_url: https://registry.npmjs.org/ember-source
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time; Ember remains actively released with LTS candidates rather than being archived."
spec:
  package_ecosystem: "npm"
  package_name: "ember-source"
  install_command: "npm install ember-source"
  module_formats: ["esm", "cjs"]
---

# Ember.js

## Overview
Ember.js is a mature application framework providing tracked reactivity, a router, components, services, and Ember Data under one coordinated release train. It emphasizes conventions and long-term support releases for large applications.

## When to use
- You maintain a long-lived, large single-page application that benefits from Ember's LTS release train and conventions.
- Your team wants routing, data layer, forms, and build tooling standardized by one framework release cadence.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You are starting a small content site or widget where a lightweight component library ships less overhead.
- You want the fastest-moving ecosystem features; Ember deliberately evolves on a slower, stability-first cadence.

## Installation and setup
```bash
npm install ember-source
```

## Configuration and usage
```typescript
// hello.ts (Glimmer component class in an Ember app)
import Component from "@glimmer/component";

interface HelloSignature {
  Args: { name: string };
}

export default class Hello extends Component<HelloSignature> {}

// hello.hbs template
// <p>Hello {{@name}}</p>
```

## Limitations and trade-offs
- Ember's stability and LTS support come with slower adoption of new patterns compared with React or Vue ecosystems.
- The integrated conventions reduce decisions but increase framework-specific learning surface for new hires.
- Adoption outside its established community is smaller than React or Vue, affecting hiring and third-party components.
- Framework conventions can fight custom architectures when teams want fully bespoke module boundaries.

## Security and trust
- Ember escapes templates by default; use triple-stache raw insertion only with sanitized HTML.
- Track security releases on the Ember LTS train and apply them promptly to the ember-source dependency.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Ember ships frequent minor releases plus periodic LTS releases; the exact latest patch was not pinned in this record.
- Exact latest-stable patch versions are not pinned in this record where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | MIT license in official repository | emberjs/ember.js LICENSE | 2026-12-11 |
| `ev-002` | Official documentation and core API description | https://guides.emberjs.com/release/ | 2026-12-11 |

**Unknowns:** Latest stable exact patch version was not pinned in this record: Exact latest stable patch version at review time; Ember remains actively released with LTS candidates rather than being archived.
