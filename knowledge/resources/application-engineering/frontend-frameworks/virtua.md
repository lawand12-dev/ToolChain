---
schema_version: "2.0.0"
id: "tech:virtua"
record_revision: 2
kind: "library"
name: "Virtua"
aliases: []
summary: "Virtua virtual list library for React and other frameworks."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "virtua", github_repo: "inokawa/virtua"}
links:
  official_site: null
  documentation: https://inokawa.github.io/virtua/
  repository: "https://github.com/inokawa/virtua"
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
  note: "Listed on the npm registry at version 0.56.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.56.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-10-22"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Virtua virtual list library for React and other frameworks."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:vue
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:react
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:svelte
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:solidjs
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:angular
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists virtua version 0.56.0 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/virtua", "source_tier": "tier2_registry_advisory", "version_scope": "0.56.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,852,499 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/virtua", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms virtua module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/virtua","source_tier":"tier2_registry_advisory","version_scope":"0.56.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:virtua: maintainer.name, maintainer.type (source: https://registry.npmjs.org/virtua).'
    source_url: https://registry.npmjs.org/virtua
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:virtua: links.documentation (source: https://github.com/inokawa/virtua).'
    source_url: https://github.com/inokawa/virtua
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:vue for tech:virtua: npm registry marks optional peerDependency vue@>=3.2 for virtua@0.56.0 (explicitly supported framework integration) (source: https://registry.npmjs.org/virtua).'
    source_url: https://registry.npmjs.org/virtua
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:react for tech:virtua: npm registry marks optional peerDependency react@>=16.14.0 for virtua@0.56.0 (explicitly supported framework integration) (source: https://registry.npmjs.org/virtua).'
    source_url: https://registry.npmjs.org/virtua
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:svelte for tech:virtua: npm registry marks optional peerDependency svelte@>=5.0 for virtua@0.56.0 (explicitly supported framework integration) (source: https://registry.npmjs.org/virtua).'
    source_url: https://registry.npmjs.org/virtua
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship integrates_with tech:solidjs for tech:virtua: npm registry marks optional peerDependency solid-js@>=2.0 for virtua@0.56.0 (explicitly supported framework integration) (source: https://registry.npmjs.org/virtua).'
    source_url: https://registry.npmjs.org/virtua
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship integrates_with tech:angular for tech:virtua: npm registry marks optional peerDependency @angular/core@>=20.0.0 for virtua@0.56.0 (explicitly supported framework integration) (source: https://registry.npmjs.org/virtua).'
    source_url: https://registry.npmjs.org/virtua
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "virtua"
  install_command: "npm install virtua"
  module_formats: ["esm", "cjs"]
maintainer:
  name: inokawa
  type: unknown
---

# Virtua

## Overview
Virtua virtual list library for React and other frameworks.

## When to use
- You are working on a npm project and need: Virtua virtual list library for React and other frameworks.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install virtua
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
- Latest stable recorded at creation: 0.56.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists virtua version 0.56.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/virtua | 2026-12-12 |
| `ev-002` | Demand evidence: 1,852,499 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/virtua | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
