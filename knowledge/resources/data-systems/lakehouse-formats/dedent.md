---
schema_version: "2.0.0"
id: "tech:dedent"
record_revision: 4
kind: "library"
name: "dedent"
aliases: []
summary: "A string tag that strips indentation from multi-line strings. ⬅️."
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {npm_package: "dedent", github_repo: "dmnd/dedent"}
links:
  official_site: null
  documentation: "https://github.com/dmnd/dedent/blob/HEAD/README.md"
  repository: "https://github.com/dmnd/dedent"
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
  note: "Listed on the npm registry at version 1.7.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.7.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2015-01-13"}, {major: "1", status: "current", released_at: "2023-07-02"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A string tag that strips indentation from multi-line strings. ⬅️."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:commitizen
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: tech:promptfoo
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:shadcn-ui
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: tech:typeorm
    relation: works_with
    status: conditional
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official dmnd/dedent LICENSE.md at v1.7.2 states MIT license terms.", source_url: "https://github.com/dmnd/dedent/blob/v1.7.2/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "1.7.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official dmnd/dedent releases page publishes versioned releases and release activity for dedent.", source_url: "https://github.com/dmnd/dedent/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official dmnd/dedent release v1.7.2 confirms latest stable version 1.7.2.", source_url: "https://github.com/dmnd/dedent/releases/tag/v1.7.2", source_tier: "tier1_official_primary", version_scope: "1.7.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official dmnd/dedent repository contains the dedent source code and project documentation."
    source_url: "https://github.com/dmnd/dedent"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official commitizen/cz-cli package.json at v6.1.0 declares dedent as a dependency of commitizen."
    source_url: "https://github.com/commitizen/cz-cli/blob/v6.1.0/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official promptfoo/promptfoo package.json at HEAD declares dedent as a dependency of promptfoo."
    source_url: "https://github.com/promptfoo/promptfoo/blob/HEAD/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official shadcn-ui/ui packages/shadcn/package.json at HEAD declares dedent as a dependency of shadcn."
    source_url: "https://github.com/shadcn-ui/ui/blob/HEAD/packages/shadcn/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official typeorm/typeorm packages/typeorm/package.json at HEAD declares dedent as a dependency of typeorm."
    source_url: "https://github.com/typeorm/typeorm/blob/HEAD/packages/typeorm/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "dedent"
  install_command: "npm install dedent"
  module_formats: ["esm", "cjs"]
maintainer:
  name: dmnd
  type: unknown
---

# dedent

## Overview
A string tag that strips indentation from multi-line strings. ⬅️.

## When to use
- You are working on a npm project and need: A string tag that strips indentation from multi-line strings. ⬅️.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install dedent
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
- Latest stable recorded at creation: 1.7.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists dedent version 1.7.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/dedent | 2026-12-12 |
| `ev-002` | Demand evidence: 100,341,596 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/dedent | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
