---
schema_version: "2.0.0"
id: "tech:algoliasearch"
record_revision: 3
kind: "library"
name: "Algolia JS Client"
aliases: []
summary: "A fully-featured and blazing-fast JavaScript API client to interact with Algolia API."
primary_category: "data-systems"
subcategory: "search-engines"
tags: ["open-source"]
external_ids: {npm_package: "algoliasearch", github_repo: "algolia/algoliasearch-client-javascript"}
links:
  official_site: null
  documentation: https://github.com/algolia/algoliasearch-client-javascript/tree/main/packages/algoliasearch#readme
  repository: "https://github.com/algolia/algoliasearch-client-javascript"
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
  note: "Listed on the npm registry at version 5.67.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.67.0", lts: null, tracked_majors: [{"major": "5", "status": "current", "released_at": "2024-08-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A fully-featured and blazing-fast JavaScript API client to interact with Algolia API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:algolia
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:meilisearch
    relation: alternative_to
    conditions: "Both provide full-text search; algoliasearch is the JavaScript client for Algolia hosted search while Meilisearch is a self-hostable search engine."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
  - target_id: tech:nodejs
    relation: works_with
    conditions: "algoliasearch is a JavaScript API client that runs in Node.js and browser applications."
    status: verified
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official algolia/algoliasearch-client-javascript LICENSE file states the MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/algolia/algoliasearch-client-javascript/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official algolia/algoliasearch-client-javascript release 5.67.0 confirms version 5.67.0 of algoliasearch is published.", source_url: "https://github.com/algolia/algoliasearch-client-javascript/releases/tag/5.67.0", source_tier: "tier1_official_primary", version_scope: "5.67.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official algolia/algoliasearch-client-javascript README presents algoliasearch as a JavaScript API client to interact with the Algolia API.", source_url: "https://raw.githubusercontent.com/algolia/algoliasearch-client-javascript/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official algoliasearch-client-javascript package directory contains the algoliasearch JavaScript API client package.", source_url: "https://github.com/algolia/algoliasearch-client-javascript/tree/main/packages/algoliasearch", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official algolia/algoliasearch-client-javascript releases page publishes the 5.x release history for algoliasearch."
    source_url: "https://github.com/algolia/algoliasearch-client-javascript/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official algoliasearch-client-javascript tags page lists the 5.67.0 tag for algoliasearch."
    source_url: "https://github.com/algolia/algoliasearch-client-javascript/tags"
    source_tier: "tier1_official_primary"
    version_scope: "5.67.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official meilisearch/meilisearch repository presents Meilisearch as an open-source search engine."
    source_url: "https://github.com/meilisearch/meilisearch"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "algoliasearch"
  install_command: "npm install algoliasearch"
  module_formats: ["esm", "cjs"]
maintainer:
  name: haroenv
  type: unknown
---

# Algolia JS Client

## Overview
A fully-featured and blazing-fast JavaScript API client to interact with Algolia API.

## When to use
- You are working on a npm project and need: A fully-featured and blazing-fast JavaScript API client to interact with Algolia API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install algoliasearch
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
- Latest stable recorded at creation: 5.67.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists algoliasearch version 5.67.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/algoliasearch | 2026-12-12 |
| `ev-002` | Demand evidence: 10,503,420 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/algoliasearch | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
