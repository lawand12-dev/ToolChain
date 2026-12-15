---
schema_version: "2.0.0"
id: "tech:js-yaml"
record_revision: 3
kind: "library"
name: "js-yaml"
aliases: []
summary: js-yaml is a YAML 1.2 parser and serializer for JavaScript supporting YAML 1.2 and 1.1 specifications.
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {npm_package: "js-yaml", github_repo: "nodeca/js-yaml"}
links:
  official_site: null
  documentation: "https://github.com/nodeca/js-yaml/blob/HEAD/README.md"
  repository: "https://github.com/nodeca/js-yaml"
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
  note: "Listed on the npm registry at version 5.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.6.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-11-02"},{"major":"1","status":"eol","released_at":"2012-07-01","snapshot_path":"knowledge/versions/tech-js-yaml/1.md","migration_url":"https://registry.npmjs.org/js-yaml"},{"major":"2","status":"eol","released_at":"2013-02-09","snapshot_path":"knowledge/versions/tech-js-yaml/2.md","migration_url":"https://registry.npmjs.org/js-yaml"},{"major":"3","status":"unknown","released_at":"2013-12-16"},{"major":"4","status":"unknown","released_at":"2021-01-03"},{"major":"5","status":"current","released_at":"2026-06-20"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: YAML 1.2 parser and serializer."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "js-yaml is a YAML parser and serializer for JavaScript and Node.js applications."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "js-yaml ships TypeScript declarations, so TypeScript projects can consume it with typed imports."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - {"target_id": "tech:yaml", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Js-yaml is a JavaScript YAML parser and dumper, while yaml is a JavaScript parser and stringifier for YAML.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official nodeca/js-yaml LICENSE file states MIT License terms for js-yaml.", source_url: "https://raw.githubusercontent.com/nodeca/js-yaml/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official nodeca/js-yaml release 5.6.0 publishes js-yaml version 5.6.0.", source_url: "https://github.com/nodeca/js-yaml/releases/tag/5.6.0", source_tier: "tier1_official_primary", version_scope: "5.6.0", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:yaml documented: Js-yaml is a JavaScript YAML parser and dumper, while yaml is a JavaScript parser and stringifier for YAML.", "source_url": "https://github.com/nodeca/js-yaml", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official nodeca/js-yaml package.json at HEAD defines the js-yaml package metadata.", source_url: "https://raw.githubusercontent.com/nodeca/js-yaml/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official nodeca/js-yaml repository hosts the js-yaml source code."
    source_url: "https://github.com/nodeca/js-yaml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official nodeca/js-yaml releases page publishes the js-yaml release history."
    source_url: "https://github.com/nodeca/js-yaml/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/nodeca/js-yaml). README: ''YAML 1.2 parser and serializer for JavaScript.'' and ''Supports the YAML 1.2 and YAML 1.1 specifications.'''
    source_url: https://github.com/nodeca/js-yaml
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "js-yaml"
  install_command: "npm install js-yaml"
  module_formats: ["esm", "cjs"]
maintainer:
  name: vitaly
  type: unknown
---

# js-yaml

## Overview
YAML 1.2 parser and serializer.

## When to use
- You are working on a npm project and need: YAML 1.2 parser and serializer.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install js-yaml
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists js-yaml version 5.6.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/js-yaml | 2026-12-12 |
| `ev-002` | Demand evidence: 434,652,879 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/js-yaml | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
