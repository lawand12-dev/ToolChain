---
schema_version: "2.0.0"
id: "tech:msgpackr"
record_revision: 2
kind: "library"
name: "msgpackr"
aliases: []
summary: "Ultra-fast MessagePack implementation with extensions for records and structured cloning."
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {npm_package: "msgpackr", github_repo: "kriszyp/msgpackr"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/kriszyp/msgpackr"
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
  note: "Listed on the npm registry at version 2.1.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.1.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2020-08-11"},{"major":"1","status":"unknown","released_at":"2020-11-27"},{"major":"2","status":"current","released_at":"2026-05-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Ultra-fast MessagePack implementation with extensions for records and structured cloning."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bun
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:deno
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists msgpackr version 2.1.4 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/msgpackr", "source_tier": "tier2_registry_advisory", "version_scope": "2.1.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 49,877,201 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/msgpackr", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms msgpackr module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/msgpackr","source_tier":"tier2_registry_advisory","version_scope":"2.1.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:msgpackr: maintainer.name, maintainer.type (source: https://registry.npmjs.org/msgpackr).'
    source_url: https://registry.npmjs.org/msgpackr
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:bun for tech:msgpackr: README section "Deno and Bun Usage": "msgpackr can be used like any other package on Bun" (source: https://raw.githubusercontent.com/kriszyp/msgpackr/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/kriszyp/msgpackr/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:deno for tech:msgpackr: README section "Deno and Bun Usage": "Msgpackr modules ... can be loaded directly from the deno.land registry for msgpackr for use in Deno" (source:…'
    source_url: https://raw.githubusercontent.com/kriszyp/msgpackr/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/msgpackr). npm time: major 0 last published 2020-11-20; major 2 first published 2026-05-02; zero publishes since'
    source_url: https://registry.npmjs.org/msgpackr
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "msgpackr"
  install_command: "npm install msgpackr"
  module_formats: ["esm", "cjs"]
maintainer:
  name: kriszyp
  type: unknown
---

# msgpackr

## Overview
Ultra-fast MessagePack implementation with extensions for records and structured cloning.

## When to use
- You are working on a npm project and need: Ultra-fast MessagePack implementation with extensions for records and structured cloning.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install msgpackr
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
- Latest stable recorded at creation: 2.1.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists msgpackr version 2.1.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/msgpackr | 2026-12-12 |
| `ev-002` | Demand evidence: 49,877,201 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/msgpackr | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
