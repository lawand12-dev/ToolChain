---
schema_version: "2.0.0"
id: "tech:papaparse"
record_revision: 2
kind: "library"
name: "papaparse"
aliases: []
summary: "Fast and powerful CSV parser for the browser that supports web workers and streaming large files."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {npm_package: "papaparse", github_repo: "mholt/PapaParse"}
links:
  official_site: "https://www.papaparse.com/"
  documentation: null
  repository: "https://github.com/mholt/PapaParse"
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
  note: "Listed on the npm registry at version 5.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.7.1", lts: null, tracked_majors: [{major: "4", status: "unknown", released_at: "2014-11-19"}, {major: "5", status: "current", released_at: "2019-05-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fast and powerful CSV parser for the browser that supports web workers and streaming large files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists papaparse version 5.7.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/papaparse", "source_tier": "tier2_registry_advisory", "version_scope": "5.7.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 28,812,871 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/papaparse", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms papaparse module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/papaparse","source_tier":"tier2_registry_advisory","version_scope":"5.7.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:papaparse: maintainer.name, maintainer.type (source: https://registry.npmjs.org/papaparse).'
    source_url: https://registry.npmjs.org/papaparse
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:papaparse: README section ''Papa Parse for Node'' + ''Papa Parse can parse a [Readable Stream] instead of a [File] when used in Node.js environments'' (source:…'
    source_url: https://raw.githubusercontent.com/mholt/PapaParse/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "papaparse"
  install_command: "npm install papaparse"
  module_formats: ["cjs"]
maintainer:
  name: mholt
  type: unknown
---

# papaparse

## Overview
Fast and powerful CSV parser for the browser that supports web workers and streaming large files.

## When to use
- You are working on a npm project and need: Fast and powerful CSV parser for the browser that supports web workers and streaming large files.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install papaparse
```

## Configuration and usage
See the upstream documentation at https://www.papaparse.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists papaparse version 5.7.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/papaparse | 2026-12-12 |
| `ev-002` | Demand evidence: 28,812,871 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/papaparse | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
