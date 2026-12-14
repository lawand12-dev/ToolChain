---
schema_version: "2.0.0"
id: "tech:groq-sdk"
record_revision: 2
kind: "library"
name: "Groq SDK"
aliases: []
summary: "The official TypeScript library for the Groq API."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "groq-sdk", github_repo: "groq/groq-typescript"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/groq/groq-typescript"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 1.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.6.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-02-16"}, {major: "1", status: "current", released_at: "2026-03-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The official TypeScript library for the Groq API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:groq
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists groq-sdk version 1.6.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/groq-sdk", "source_tier": "tier2_registry_advisory", "version_scope": "1.6.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,365,563 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/groq-sdk", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms groq-sdk module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/groq-sdk","source_tier":"tier2_registry_advisory","version_scope":"1.6.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:groq-sdk: maintainer.name, maintainer.type (source: https://registry.npmjs.org/groq-sdk).'
    source_url: https://registry.npmjs.org/groq-sdk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship integrates_with tech:groq for tech:groq-sdk: README presents groq-sdk as the Groq API client library (official SDK for the Groq API). (source: https://raw.githubusercontent.com/groq/groq-typescript/main/README.md).'
    source_url: https://raw.githubusercontent.com/groq/groq-typescript/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "groq-sdk"
  install_command: "npm install groq-sdk"
  module_formats: ["esm", "cjs"]
maintainer:
  name: colemccracken
  type: unknown
---

# Groq SDK

## Overview
The official TypeScript library for the Groq API.

## When to use
- You are working on a npm project and need: The official TypeScript library for the Groq API.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install groq-sdk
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
- Latest stable recorded at creation: 1.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists groq-sdk version 1.6.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/groq-sdk | 2026-12-12 |
| `ev-002` | Demand evidence: 1,365,563 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/groq-sdk | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
