---
schema_version: "2.0.0"
id: "tech:react-native-community-cli"
record_revision: 1
kind: "developer_tool"
name: "@react-native-community/cli"
aliases: []
summary: "React Native CLI (@react-native-community/cli package)."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {npm_package: "@react-native-community/cli", github_repo: "react-native-community/cli"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/react-native-community/cli"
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
  note: "Listed on the npm registry at version 21.1.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "21.1.2", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React Native CLI (@react-native-community/cli package)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:deepmerge
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:execa
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:fs-extra
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:graceful-fs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:picocolors
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:prompts
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @react-native-community/cli version 21.1.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@react-native-community%2fcli", "source_tier": "tier2_registry_advisory", "version_scope": "21.1.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 3,720,754 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@react-native-community%2Fcli", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-community-cli: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/react-native-community/cli).'
    source_url: https://github.com/react-native-community/cli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:react-native-community-cli: npm registry dependencies of @react-native-community/cli@21.1.2: commander ^9.4.1 (source: https://registry.npmjs.org/%40react-native-community%2Fcli).'
    source_url: https://registry.npmjs.org/%40react-native-community%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:deepmerge for tech:react-native-community-cli: npm registry dependencies of @react-native-community/cli@21.1.2: deepmerge ^4.3.0 (source: https://registry.npmjs.org/%40react-native-community%2Fcli).'
    source_url: https://registry.npmjs.org/%40react-native-community%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:execa for tech:react-native-community-cli: npm registry dependencies of @react-native-community/cli@21.1.2: execa ^5.0.0 (source: https://registry.npmjs.org/%40react-native-community%2Fcli).'
    source_url: https://registry.npmjs.org/%40react-native-community%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:fs-extra for tech:react-native-community-cli: npm registry dependencies of @react-native-community/cli@21.1.2: fs-extra ^8.1.0 (source: https://registry.npmjs.org/%40react-native-community%2Fcli).'
    source_url: https://registry.npmjs.org/%40react-native-community%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:graceful-fs for tech:react-native-community-cli: npm registry dependencies of @react-native-community/cli@21.1.2: graceful-fs ^4.1.3 (source: https://registry.npmjs.org/%40react-native-community%2Fcli).'
    source_url: https://registry.npmjs.org/%40react-native-community%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:picocolors for tech:react-native-community-cli: npm registry dependencies of @react-native-community/cli@21.1.2: picocolors ^1.1.1 (source: https://registry.npmjs.org/%40react-native-community%2Fcli).'
    source_url: https://registry.npmjs.org/%40react-native-community%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:prompts for tech:react-native-community-cli: npm registry dependencies of @react-native-community/cli@21.1.2: prompts ^2.4.2 (source: https://registry.npmjs.org/%40react-native-community%2Fcli).'
    source_url: https://registry.npmjs.org/%40react-native-community%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:react-native-community-cli: npm registry dependencies of @react-native-community/cli@21.1.2: semver ^7.5.2 (source: https://registry.npmjs.org/%40react-native-community%2Fcli).'
    source_url: https://registry.npmjs.org/%40react-native-community%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: react-native-community
  type: company
  url: https://github.com/react-native-community
---

# @react-native-community/cli

## Overview
React Native CLI (@react-native-community/cli package).

## When to use
- You are working on a npm project and need: React Native CLI (@react-native-community/cli package).

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @react-native-community/cli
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
- Latest stable recorded at creation: 21.1.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @react-native-community/cli version 21.1.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@react-native-community%2fcli | 2026-12-12 |
| `ev-002` | Demand evidence: 3,720,754 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@react-native-community%2Fcli | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
