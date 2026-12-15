---
schema_version: "2.0.0"
id: "tech:fastq"
record_revision: 3
kind: "library"
name: "fastq"
aliases: []
summary: fastq is a fast, in-memory work queue offering both callback and promise APIs.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "fastq", github_repo: "mcollina/fastq"}
links:
  official_site: null
  documentation: "https://github.com/mcollina/fastq/blob/HEAD/README.md"
  repository: "https://github.com/mcollina/fastq"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "ISC", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "ISC licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 1.20.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.20.3", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2015-06-14"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Fast, in memory work queue."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:p-queue", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Fastq is a fast in-memory work queue with a promise API, while p-queue is a promise queue with concurrency control.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Fastq's usage examples use require('fastq').promise(worker, concurrency) in Node.js.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:bullmq", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both queue background jobs in Node.js; fastq is an in-memory queue while BullMQ persists jobs in Redis.", "status": "conditional", "evidence_ids": ["ev-007"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "Official mcollina/fastq LICENSE file states ISC License terms for fastq.", "source_url": "https://raw.githubusercontent.com/mcollina/fastq/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-002", "claim": "Official mcollina/fastq repository presents fastq as a fast, in-memory work queue for Node.js.", "source_url": "https://github.com/mcollina/fastq", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-15"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:p-queue documented: Fastq is a fast in-memory work queue with a promise API, while p-queue is a promise queue with concurrency control.", "source_url": "https://github.com/mcollina/fastq", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official mcollina/fastq release v1.20.3 confirms fastq version 1.20.3.", "source_url": "https://github.com/mcollina/fastq/releases/tag/v1.20.3", "source_tier": "tier1_official_primary", "version_scope": "1.20.3", "observed_at": "2026-12-15"}
  - id: "ev-005"
    claim: "Official mcollina/fastq releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/mcollina/fastq/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/mcollina/fastq). README: ''Fast, in memory work queue.'' and Usage headings ''(callback API)'' / ''(promise API)'''
    source_url: https://github.com/mcollina/fastq
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official BullMQ site presents BullMQ as a job queue library for Node.js applications."
    source_url: "https://bullmq.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "fastq"
  install_command: "npm install fastq"
  module_formats: ["cjs"]
maintainer:
  name: matteo.collina
  type: unknown
---

# fastq

## Overview
Fast, in memory work queue.

## When to use
- You are working on a npm project and need: Fast, in memory work queue.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install fastq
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
- Latest stable recorded at creation: 1.20.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists fastq version 1.20.3 under license ISC (accessed 2026-12-12). | registry.npmjs.org/fastq | 2026-12-12 |
| `ev-002` | Demand evidence: 200,304,528 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/fastq | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
