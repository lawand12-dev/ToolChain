---
schema_version: "2.0.0"
id: "tech:qr-code-styling"
record_revision: 2
kind: "library"
name: "Qr Code Styling"
aliases: []
summary: "QR Code Styling library creating styled QR codes."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "qr-code-styling", github_repo: "kozakdenys/qr-code-styling"}
links:
  official_site: "https://qr-code-styling.com"
  documentation: null
  repository: "https://github.com/kozakdenys/qr-code-styling"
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
  note: "Listed on the npm registry at version 1.9.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.9.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2019-08-26"}, {major: "1", status: "current", released_at: "2019-10-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: QR Code Styling library creating styled QR codes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:angular
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: tech:nextjs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:react
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:vue
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists qr-code-styling version 1.9.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/qr-code-styling", "source_tier": "tier2_registry_advisory", "version_scope": "1.9.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,268,093 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/qr-code-styling", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms qr-code-styling module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/qr-code-styling","source_tier":"tier2_registry_advisory","version_scope":"1.9.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:qr-code-styling: maintainer.name, maintainer.type (source: https://registry.npmjs.org/qr-code-styling).'
    source_url: https://registry.npmjs.org/qr-code-styling
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:angular for tech:qr-code-styling: README links an "Angular example (Codesandbox)" for qr-code-styling (source: https://raw.githubusercontent.com/kozakdenys/qr-code-styling/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/kozakdenys/qr-code-styling/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:nextjs for tech:qr-code-styling: README links a "Next.js example (source)" for qr-code-styling (source: https://raw.githubusercontent.com/kozakdenys/qr-code-styling/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/kozakdenys/qr-code-styling/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:react for tech:qr-code-styling: README links a "React example (Codesandbox)" for qr-code-styling (source: https://raw.githubusercontent.com/kozakdenys/qr-code-styling/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/kozakdenys/qr-code-styling/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:vue for tech:qr-code-styling: README links a "Vue example (source)" for qr-code-styling (source: https://raw.githubusercontent.com/kozakdenys/qr-code-styling/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/kozakdenys/qr-code-styling/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "qr-code-styling"
  install_command: "npm install qr-code-styling"
  module_formats: ["cjs"]
maintainer:
  name: denys_kozak
  type: unknown
---

# Qr Code Styling

## Overview
QR Code Styling library creating styled QR codes.

## When to use
- You are working on a npm project and need: QR Code Styling library creating styled QR codes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install qr-code-styling
```

## Configuration and usage
See the upstream documentation at https://qr-code-styling.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.9.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists qr-code-styling version 1.9.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/qr-code-styling | 2026-12-12 |
| `ev-002` | Demand evidence: 1,268,093 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/qr-code-styling | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
