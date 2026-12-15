---
schema_version: "2.0.0"
id: "tech:react-native-fs"
record_revision: 3
kind: "library"
name: "React Native Fs"
aliases: []
summary: "File system access module for React Native apps."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-fs", github_repo: "itinance/react-native-fs"}
links:
  official_site: null
  documentation: "https://github.com/itinance/react-native-fs/blob/HEAD/README.md"
  repository: "https://github.com/itinance/react-native-fs"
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
  note: "Listed on the npm registry at version 2.20.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.20.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2015-05-08"}, {major: "1", status: "unknown", released_at: "2015-11-02"}, {major: "2", status: "current", released_at: "2017-04-27"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: File system access module for React Native apps."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:react-native
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-native-fs peer-depends on react-native, the React-based runtime for React Native applications."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:fs-extra"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "react-native-fs provides native filesystem access on React Native while fs-extra extends Node.js fs with recursive operations; both expose filesystem helpers for their runtimes."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official itinance/react-native-fs LICENSE states MIT license terms under Johannes Lumpe copyright.", source_url: "https://raw.githubusercontent.com/itinance/react-native-fs/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official react-native-fs package.json describes react-native-fs as native filesystem access for react-native.", source_url: "https://raw.githubusercontent.com/itinance/react-native-fs/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official react-native-fs package.json sets main FS.common.js for the react-native-fs package.", source_url: "https://raw.githubusercontent.com/itinance/react-native-fs/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official react-native-fs package.json lists author Johannes Lumpe for react-native-fs."
    source_url: "https://raw.githubusercontent.com/itinance/react-native-fs/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official react-native-fs package.json declares peerDependency react-native * for react-native-fs."
    source_url: "https://raw.githubusercontent.com/itinance/react-native-fs/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official fs-extra GitHub repository describes fs-extra as adding extra filesystem methods such as recursive copy, move and emptyDir to Node.js fs."
    source_url: "https://github.com/jprichardson/node-fs-extra"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-fs"
  install_command: "npm install react-native-fs"
  module_formats: ["cjs"]
maintainer:
  name: cjdell
  type: unknown
---

# React Native Fs

## Overview
File system access module for React Native apps.

## When to use
- You are working on a npm project and need: File system access module for React Native apps.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-fs
```

## Configuration and usage
See the upstream documentation at https://github.com/itinance/react-native-fs#readme; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.20.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-fs version 2.20.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-fs | 2026-12-12 |
| `ev-002` | Demand evidence: 648,503 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-fs | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
