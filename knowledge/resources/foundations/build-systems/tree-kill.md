---
schema_version: "2.0.0"
id: "tech:tree-kill"
record_revision: 3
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
  documentation: "https://github.com/pkrumins/node-tree-kill/blob/master/README.md"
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
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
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
  - {id: "ev-001", claim: "Official tree-kill LICENSE file states MIT terms.", source_url: "https://raw.githubusercontent.com/pkrumins/node-tree-kill/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pkrumins/node-tree-kill repository presents tree-kill as a tool to kill all processes in the process tree, including the root process.", source_url: "https://github.com/pkrumins/node-tree-kill", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pkrumins/node-tree-kill release v1.2.2 confirms tree-kill version 1.2.2.", source_url: "https://github.com/pkrumins/node-tree-kill/releases/tag/v1.2.2", source_tier: "tier1_official_primary", version_scope: "1.2.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pkrumins/node-tree-kill repository is the project repository for tree-kill."
    source_url: "https://github.com/pkrumins/node-tree-kill"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/pkrumins/node-tree-kill). README: ''Kill all processes in the process tree, including the root process.''; ''Sends signal signal to all children processes of the process wi…'
    source_url: https://github.com/pkrumins/node-tree-kill
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-006"
    claim: "Official concurrently package.json lists tree-kill 1.2.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/open-cli-tools/concurrently/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official @stryker-mutator/core packages/core/package.json lists tree-kill ~1.2.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/stryker-mutator/stryker-js/HEAD/packages/core/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official tsup package.json lists tree-kill ^1.2.2 as a dependency."
    source_url: "https://raw.githubusercontent.com/egoist/tsup/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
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
| `ev-001` | Official tree-kill LICENSE file states MIT terms. | https://raw.githubusercontent.com/pkrumins/node-tree-kill/HEAD/LICENSE | 2026-12-15 |
| `ev-002` | Official pkrumins/node-tree-kill repository presents tree-kill as a tool to kill all processes in the process tree, including the root process. | https://github.com/pkrumins/node-tree-kill | 2026-12-15 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
