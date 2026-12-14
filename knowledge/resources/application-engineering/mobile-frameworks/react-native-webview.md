---
schema_version: "2.0.0"
id: "tech:react-native-webview"
record_revision: 2
kind: "library"
name: "React Native Webview"
aliases: []
summary: "WebView component for React Native embedding web content."
primary_category: "application-engineering"
subcategory: "mobile-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "react-native-webview", github_repo: "react-native-webview/react-native-webview"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/react-native-webview/react-native-webview"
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
  note: "Listed on the npm registry at version 14.0.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"14.0.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-12-08"},{"major":"2","status":"eol","released_at":"2018-10-12","snapshot_path":"knowledge/versions/tech-react-native-webview/2.md","migration_url":"https://registry.npmjs.org/react-native-webview"},{"major":"3","status":"eol","released_at":"2019-01-07","snapshot_path":"knowledge/versions/tech-react-native-webview/3.md","migration_url":"https://registry.npmjs.org/react-native-webview"},{"major":"4","status":"eol","released_at":"2019-01-30","snapshot_path":"knowledge/versions/tech-react-native-webview/4.md","migration_url":"https://registry.npmjs.org/react-native-webview"},{"major":"5","status":"eol","released_at":"2019-02-01","snapshot_path":"knowledge/versions/tech-react-native-webview/5.md","migration_url":"https://registry.npmjs.org/react-native-webview"},{"major":"6","status":"eol","released_at":"2019-05-16","snapshot_path":"knowledge/versions/tech-react-native-webview/6.md","migration_url":"https://registry.npmjs.org/react-native-webview"},{"major":"7","status":"eol","released_at":"2019-08-30","snapshot_path":"knowledge/versions/tech-react-native-webview/7.md","migration_url":"https://registry.npmjs.org/react-native-webview"},{"major":"8","status":"eol","released_at":"2019-12-16","snapshot_path":"knowledge/versions/tech-react-native-webview/8.md","migration_url":"https://registry.npmjs.org/react-native-webview"},{"major":"9","status":"eol","released_at":"2020-03-17","snapshot_path":"knowledge/versions/tech-react-native-webview/9.md","migration_url":"https://registry.npmjs.org/react-native-webview"},{"major":"10","status":"eol","released_at":"2020-05-26","snapshot_path":"knowledge/versions/tech-react-native-webview/10.md","migration_url":"https://registry.npmjs.org/react-native-webview"},{"major":"11","status":"eol","released_at":"2020-11-24","snapshot_path":"knowledge/versions/tech-react-native-webview/11.md","migration_url":"https://registry.npmjs.org/react-native-webview"},{"major":"12","status":"eol","released_at":"2023-04-01","snapshot_path":"knowledge/versions/tech-react-native-webview/12.md","migration_url":"https://registry.npmjs.org/react-native-webview"},{"major":"13","status":"unknown","released_at":"2023-06-10"},{"major":"14","status":"current","released_at":"2026-06-20"},{"major":"15","status":"unknown","released_at":"2026-07-05"},{"major":"16","status":"unknown","released_at":"2026-07-11"},{"major":"17","status":"current","released_at":"2026-11-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: WebView component for React Native embedding web content."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:escape-string-regexp
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists react-native-webview version 14.0.1 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/react-native-webview", "source_tier": "tier2_registry_advisory", "version_scope": "14.0.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 9,292,450 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/react-native-webview", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms react-native-webview module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/react-native-webview","source_tier":"tier2_registry_advisory","version_scope":"14.0.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:react-native-webview: maintainer.name, maintainer.type (source: https://registry.npmjs.org/react-native-webview).'
    source_url: https://registry.npmjs.org/react-native-webview
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:escape-string-regexp for tech:react-native-webview: npm registry dependencies of react-native-webview@14.0.1: ^4.0.0 (source: https://registry.npmjs.org/react-native-webview).'
    source_url: https://registry.npmjs.org/react-native-webview
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/react-native-webview). npm time: major 1 last published 2018-10-17; major 8 first published 2019-12-16; zero publishes since || npm time: major 2…'
    source_url: https://registry.npmjs.org/react-native-webview
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/react-native-webview/react-native-webview/releases/tag/v17.1.0). GitHub GET /repos/react-native-webview/react-native-webview/releases/latest tag_name=v17…'
    source_url: https://github.com/react-native-webview/react-native-webview/releases/tag/v17.1.0
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "react-native-webview"
  install_command: "npm install react-native-webview"
  module_formats: ["cjs"]
maintainer:
  name: react-native-community-bot
  type: unknown
---

# React Native Webview

## Overview
WebView component for React Native embedding web content.

## When to use
- You are working on a npm project and need: WebView component for React Native embedding web content.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install react-native-webview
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
- Latest stable recorded at creation: 14.0.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists react-native-webview version 14.0.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/react-native-webview | 2026-12-12 |
| `ev-002` | Demand evidence: 9,292,450 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/react-native-webview | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
