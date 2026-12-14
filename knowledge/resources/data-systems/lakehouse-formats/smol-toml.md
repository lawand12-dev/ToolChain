---
schema_version: "2.0.0"
id: "tech:smol-toml"
record_revision: 2
kind: "library"
name: "smol-toml"
aliases: []
summary: "A small, fast, and correct TOML parser/serializer."
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {npm_package: "smol-toml"}
links:
  official_site: null
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 1.9.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.9.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-05-07"}, {major: "1", status: "current", released_at: "2023-05-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A small, fast, and correct TOML parser/serializer."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:astro
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: tech:knip
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:nx
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists smol-toml version 1.9.1 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/smol-toml", "source_tier": "tier2_registry_advisory", "version_scope": "1.9.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 79,413,415 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/smol-toml", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms smol-toml module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/smol-toml","source_tier":"tier2_registry_advisory","version_scope":"1.9.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:smol-toml: maintainer.name, maintainer.type (source: https://registry.npmjs.org/smol-toml).'
    source_url: https://registry.npmjs.org/smol-toml
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:astro for tech:smol-toml: Reciprocity draft: reverse of original catalog edge tech:astro -requires(unknown)-> tech:smol-toml (ev-016 on tech:astro); re-fetched evidence_url 2026-12-14 (HTTP 200): npm…'
    source_url: https://registry.npmjs.org/astro
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:knip for tech:smol-toml: Reciprocity draft: reverse of original catalog edge tech:knip -requires(unknown)-> tech:smol-toml (ev-005 on tech:knip); re-fetched evidence_url 2026-12-14 (HTTP 200): npm registry…'
    source_url: https://registry.npmjs.org/knip
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:nx for tech:smol-toml: Reciprocity draft: reverse of original catalog edge tech:nx -requires(unknown)-> tech:smol-toml (ev-024 on tech:nx); re-fetched evidence_url 2026-12-14 (HTTP 200): tagged…'
    source_url: https://github.com/nrwl/nx/blob/24.1.0/packages/nx/package.json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "smol-toml"
  install_command: "npm install smol-toml"
  module_formats: ["esm", "cjs"]
maintainer:
  name: cyyynthia
  type: unknown
---

# smol-toml

## Overview
A small, fast, and correct TOML parser/serializer.

## When to use
- You are working on a npm project and need: A small, fast, and correct TOML parser/serializer.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install smol-toml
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
- Latest stable recorded at creation: 1.9.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists smol-toml version 1.9.1 under license BSD-3-Clause (accessed 2026-12-12). | registry.npmjs.org/smol-toml | 2026-12-12 |
| `ev-002` | Demand evidence: 79,413,415 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/smol-toml | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
