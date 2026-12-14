---
schema_version: "2.0.0"
id: "tech:11ty-eleventy"
record_revision: 1
kind: "developer_tool"
name: "Eleventy"
aliases: []
summary: Eleventy is a simpler static site generator and an alternative to Jekyll that transforms a directory of templates of varying types into HTML.
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {npm_package: "@11ty/eleventy", github_repo: "11ty/buildawesome"}
links:
  official_site: "https://www.11ty.dev/"
  documentation: https://build.awesome.me/
  repository: "https://github.com/11ty/buildawesome"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.1.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.1.8", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2024-10-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A simpler static site generator."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:debug
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:entities
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:kleur
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:luxon
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:markdown-it
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:minimist
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:picomatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:slugify
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @11ty/eleventy version 3.1.8 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@11ty%2feleventy", "source_tier": "tier2_registry_advisory", "version_scope": "3.1.8", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 339,751 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@11ty%2Feleventy", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://registry.npmjs.org/%4011ty%2Feleventy", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:11ty-eleventy: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/11ty/buildawesome).'
    source_url: https://github.com/11ty/buildawesome
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:debug for tech:11ty-eleventy: npm registry dependencies of @11ty/eleventy@3.1.8: debug ^4.4.3 (source: https://registry.npmjs.org/%4011ty%2Feleventy).'
    source_url: https://registry.npmjs.org/%4011ty%2Feleventy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:entities for tech:11ty-eleventy: npm registry dependencies of @11ty/eleventy@3.1.8: entities ^6.0.1 (source: https://registry.npmjs.org/%4011ty%2Feleventy).'
    source_url: https://registry.npmjs.org/%4011ty%2Feleventy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:js-yaml for tech:11ty-eleventy: npm registry dependencies of @11ty/eleventy@3.1.8: js-yaml ^4.1.1 (source: https://registry.npmjs.org/%4011ty%2Feleventy).'
    source_url: https://registry.npmjs.org/%4011ty%2Feleventy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:kleur for tech:11ty-eleventy: npm registry dependencies of @11ty/eleventy@3.1.8: kleur ^4.1.5 (source: https://registry.npmjs.org/%4011ty%2Feleventy).'
    source_url: https://registry.npmjs.org/%4011ty%2Feleventy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:luxon for tech:11ty-eleventy: npm registry dependencies of @11ty/eleventy@3.1.8: luxon ^3.7.2 (source: https://registry.npmjs.org/%4011ty%2Feleventy).'
    source_url: https://registry.npmjs.org/%4011ty%2Feleventy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:markdown-it for tech:11ty-eleventy: npm registry dependencies of @11ty/eleventy@3.1.8: markdown-it ^14.3.3 (source: https://registry.npmjs.org/%4011ty%2Feleventy).'
    source_url: https://registry.npmjs.org/%4011ty%2Feleventy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:minimist for tech:11ty-eleventy: npm registry dependencies of @11ty/eleventy@3.1.8: minimist ^1.2.8 (source: https://registry.npmjs.org/%4011ty%2Feleventy).'
    source_url: https://registry.npmjs.org/%4011ty%2Feleventy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:picomatch for tech:11ty-eleventy: npm registry dependencies of @11ty/eleventy@3.1.8: picomatch ^4.0.7 (source: https://registry.npmjs.org/%4011ty%2Feleventy).'
    source_url: https://registry.npmjs.org/%4011ty%2Feleventy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:11ty-eleventy: npm registry dependencies of @11ty/eleventy@3.1.8: semver ^7.8.5 (source: https://registry.npmjs.org/%4011ty%2Feleventy).'
    source_url: https://registry.npmjs.org/%4011ty%2Feleventy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:slugify for tech:11ty-eleventy: npm registry dependencies of @11ty/eleventy@3.1.8: slugify ^1.6.9 (source: https://registry.npmjs.org/%4011ty%2Feleventy).'
    source_url: https://registry.npmjs.org/%4011ty%2Feleventy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/11ty/buildawesome). README for 11ty/buildawesome describes “A simpler static site generator.” (heading: Build Awesome (Eleventy) 🕚⚡️🎈🐀); install tokens seen: npm.'
    source_url: https://github.com/11ty/buildawesome
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-016
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/11ty/buildawesome). README: ''A simpler static site generator. An alternative to Jekyll. Written in JavaScript. Transforms a directory of templates (of varying types) int…'
    source_url: https://github.com/11ty/buildawesome
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: 11ty
  type: company
  url: https://github.com/11ty
spec:
  interface: cli
  install_methods:
    - npm
  primary_workflows:
    - static_site_generation
    - template_processing
    - markdown_content_builds
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Eleventy

## Overview
A simpler static site generator.

## When to use
- You are working on a npm project and need: A simpler static site generator.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @11ty/eleventy
```

## Configuration and usage
See the upstream documentation at https://www.11ty.dev/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @11ty/eleventy version 3.1.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@11ty%2feleventy | 2026-12-12 |
| `ev-002` | Demand evidence: 339,751 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@11ty%2Feleventy | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
