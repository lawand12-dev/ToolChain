---
schema_version: "2.0.0"
id: "tech:bottleneck"
record_revision: 3
kind: "library"
name: "Bottleneck"
aliases: []
summary: "Bottleneck rate limiter throttling requests and jobs."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "bottleneck", github_repo: "SGrondin/bottleneck"}
links:
  official_site: null
  documentation: "https://github.com/SGrondin/bottleneck/blob/HEAD/README.md"
  repository: "https://github.com/SGrondin/bottleneck"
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
  note: "Listed on the npm registry at version 2.19.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.19.5","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-01-20"},{"major":"1","status":"unknown","released_at":"2014-01-20"},{"major":"2","status":"current","released_at":"2018-01-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Bottleneck rate limiter throttling requests and jobs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:redis
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:p-queue"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Bottleneck schedules distributed tasks with rate limiting, while p-queue manages in-process promise queues."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:nodejs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bottleneck runs as a Node.js library for rate-limited task execution."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in SGrondin/bottleneck states MIT license terms for bottleneck.", source_url: "https://raw.githubusercontent.com/SGrondin/bottleneck/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.19.5", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in SGrondin/bottleneck describes Bottleneck as a distributed task scheduler and rate limiter.", source_url: "https://raw.githubusercontent.com/SGrondin/bottleneck/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official package.json in SGrondin/bottleneck at HEAD lists the bottleneck package manifest including its entry points.", source_url: "https://raw.githubusercontent.com/SGrondin/bottleneck/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.19.5", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official SGrondin/bottleneck repository is the project home of bottleneck."
    source_url: "https://github.com/SGrondin/bottleneck"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official README in SGrondin/bottleneck states Bottleneck uses Redis and strictly atomic operations for clustering across instances."
    source_url: "https://raw.githubusercontent.com/SGrondin/bottleneck/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official SGrondin/bottleneck releases page publishes the version release history for bottleneck."
    source_url: "https://github.com/SGrondin/bottleneck/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official sindresorhus/p-queue repository is the project home of p-queue."
    source_url: "https://github.com/sindresorhus/p-queue"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Node.js site is the project home of Node.js."
    source_url: "https://nodejs.org/en/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "bottleneck"
  install_command: "npm install bottleneck"
  module_formats: ["cjs"]
maintainer:
  name: sgrondin
  type: unknown
---

# Bottleneck

## Overview
Bottleneck rate limiter throttling requests and jobs.

## When to use
- You are working on a npm project and need: Bottleneck rate limiter throttling requests and jobs.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install bottleneck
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
- Latest stable recorded at creation: 2.19.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists bottleneck version 2.19.5 under license MIT (accessed 2026-12-12). | registry.npmjs.org/bottleneck | 2026-12-12 |
| `ev-002` | Demand evidence: 16,434,136 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/bottleneck | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
