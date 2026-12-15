---
schema_version: "2.0.0"
id: "tech:react-native-appsflyer"
record_revision: 3
kind: "library"
name: "React Native Appsflyer"
aliases: []
summary: "AppsFlyer attribution SDK for React Native apps."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-appsflyer", github_repo: "AppsFlyerSDK/appsflyer-react-native-plugin"}
links:
  official_site: null
  documentation: "https://github.com/AppsFlyerSDK/appsflyer-react-native-plugin/blob/HEAD/README.md"
  repository: "https://github.com/AppsFlyerSDK/appsflyer-react-native-plugin"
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
  note: "Listed on the npm registry at version 7.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.0.4","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2016-11-13"},{"major":"5","status":"eol","released_at":"2019-12-31","snapshot_path":"knowledge/versions/tech-react-native-appsflyer/5.md","migration_url":"https://registry.npmjs.org/react-native-appsflyer"},{"major":"6","status":"unknown","released_at":"2020-09-03"},{"major":"7","status":"current","released_at":"2026-08-26"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: AppsFlyer attribution SDK for React Native apps."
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
  - target_id: "tech:jest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-native-appsflyer package.json test script runs jest --coverage."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "react-native-appsflyer ships its entry point as TypeScript (main index.ts) for React Native projects."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official AppsFlyerSDK/appsflyer-react-native-plugin LICENSE file is the license text for React Native Appsflyer (MIT).", source_url: "https://github.com/AppsFlyerSDK/appsflyer-react-native-plugin/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official AppsFlyerSDK/appsflyer-react-native-plugin release v7.0.4 confirms version 7.0.4 of React Native Appsflyer.", source_url: "https://github.com/AppsFlyerSDK/appsflyer-react-native-plugin/releases/tag/v7.0.4", source_tier: "tier1_official_primary", version_scope: "7.0.4", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json at HEAD declares React Native Appsflyer: React Native Appsflyer plugin.", source_url: "https://github.com/AppsFlyerSDK/appsflyer-react-native-plugin/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official GitHub repository AppsFlyerSDK/appsflyer-react-native-plugin is the upstream source repository for React Native Appsflyer."
    source_url: "https://github.com/AppsFlyerSDK/appsflyer-react-native-plugin"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official package.json at HEAD lists react-native among React Native Appsflyer's dependency fields."
    source_url: "https://github.com/AppsFlyerSDK/appsflyer-react-native-plugin/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README at HEAD is the project README for React Native Appsflyer in the AppsFlyerSDK/appsflyer-react-native-plugin repository."
    source_url: "https://github.com/AppsFlyerSDK/appsflyer-react-native-plugin/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-appsflyer"
  install_command: "npm install react-native-appsflyer"
  module_formats: ["cjs"]
maintainer:
  name: af-obodovskyi
  type: unknown
---

# React Native Appsflyer

## Overview
AppsFlyer attribution SDK for React Native apps.

## When to use
- You are working on a npm project and need: AppsFlyer attribution SDK for React Native apps.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-appsflyer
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
- Latest stable recorded at creation: 7.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-appsflyer version 7.0.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-appsflyer | 2026-12-12 |
| `ev-002` | Demand evidence: 905,212 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-appsflyer | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
