---
schema_version: "2.0.0"
id: "tech:tree-kill"
record_revision: 2
kind: "library"
name: "tree-kill"
aliases: []
summary: tree-kill kills all processes in a process tree, including the root process, sending a signal (SIGTERM by default) to all descendant processes of a given pid.
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "tree-kill", github_repo: "pkrumins/node-tree-kill"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/pkrumins/node-tree-kill"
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
  note: "Listed on the npm registry at version 1.2.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.2.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2013-04-11"}, {major: "1", status: "current", released_at: "2015-09-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: kill trees of processes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:concurrently
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:stryker-mutator-core
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:tsup
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists tree-kill version 1.2.2 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/tree-kill", "source_tier": "tier2_registry_advisory", "version_scope": "1.2.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 76,470,044 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/tree-kill", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms tree-kill module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/tree-kill","source_tier":"tier2_registry_advisory","version_scope":"1.2.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tree-kill: maintainer.name, maintainer.type (source: https://registry.npmjs.org/tree-kill).'
    source_url: https://registry.npmjs.org/tree-kill
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pkrumins/node-tree-kill). README: ''Kill all processes in the process tree, including the root process.''; ''Sends signal signal to all children processes of the process wi…'
    source_url: https://github.com/pkrumins/node-tree-kill
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:concurrently for tech:tree-kill: Reciprocity draft: reverse of original catalog edge tech:concurrently -requires(unknown)-> tech:tree-kill (ev-007 on tech:concurrently); re-fetched evidence_url 2026-12-14…'
    source_url: https://registry.npmjs.org/concurrently
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:stryker-mutator-core for tech:tree-kill: Reciprocity draft: reverse of original catalog edge tech:stryker-mutator-core -requires(unknown)-> tech:tree-kill (ev-011 on tech:stryker-mutator-core); re-fetched…'
    source_url: https://registry.npmjs.org/%40stryker-mutator%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:tsup for tech:tree-kill: Reciprocity draft: reverse of original catalog edge tech:tsup -requires(unknown)-> tech:tree-kill (ev-011 on tech:tsup); re-fetched evidence_url 2026-12-14 (HTTP 200): npm registry…'
    source_url: https://registry.npmjs.org/tsup
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "tree-kill"
  install_command: "npm install tree-kill"
  module_formats: ["cjs"]
maintainer:
  name: pkrumins
  type: unknown
---

# tree-kill

## Overview
kill trees of processes.

## When to use
- You are working on a npm project and need: kill trees of processes.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install tree-kill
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
- Latest stable recorded at creation: 1.2.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists tree-kill version 1.2.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/tree-kill | 2026-12-12 |
| `ev-002` | Demand evidence: 76,470,044 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/tree-kill | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
