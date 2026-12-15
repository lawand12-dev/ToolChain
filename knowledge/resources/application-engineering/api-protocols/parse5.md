---
schema_version: "2.0.0"
id: "tech:parse5"
record_revision: 4
kind: "library"
name: "parse5"
aliases: []
summary: parse5 is an HTML parsing and serialization toolset for Node.js, compliant with the WHATWG HTML Living Standard, and describes itself as the fastest spec-compliant HTML parser for Node.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "parse5", github_repo: "inikulin/parse5"}
links:
  official_site: "https://parse5.js.org"
  documentation: "https://github.com/inikulin/parse5/blob/HEAD/README.md"
  repository: "https://github.com/inikulin/parse5"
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
  note: "Listed on the npm registry at version 8.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.1.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-07-03"},{"major":"1","status":"eol","released_at":"2014-07-07","snapshot_path":"knowledge/versions/tech-parse5/1.md","migration_url":"https://registry.npmjs.org/parse5"},{"major":"2","status":"eol","released_at":"2015-12-07","snapshot_path":"knowledge/versions/tech-parse5/2.md","migration_url":"https://registry.npmjs.org/parse5"},{"major":"3","status":"eol","released_at":"2016-12-05","snapshot_path":"knowledge/versions/tech-parse5/3.md","migration_url":"https://registry.npmjs.org/parse5"},{"major":"4","status":"eol","released_at":"2018-01-13","snapshot_path":"knowledge/versions/tech-parse5/4.md","migration_url":"https://registry.npmjs.org/parse5"},{"major":"5","status":"eol","released_at":"2018-05-23","snapshot_path":"knowledge/versions/tech-parse5/5.md","migration_url":"https://registry.npmjs.org/parse5"},{"major":"6","status":"eol","released_at":"2020-04-15","snapshot_path":"knowledge/versions/tech-parse5/6.md","migration_url":"https://registry.npmjs.org/parse5"},{"major":"7","status":"unknown","released_at":"2022-04-20"},{"major":"8","status":"current","released_at":"2025-07-09"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: HTML parser and serializer."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Parse5 is an HTML parsing and serialization toolset for Node.js compliant with the WHATWG HTML Living Standard.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:htmlparser2", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Parse5 is a spec-compliant HTML parser for Node.js, while htmlparser2 is a fast forgiving HTML and XML parser.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:entities
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official inikulin/parse5 packages/parse5/package.json lists parse5 version 8.1.1 under the MIT license.", source_url: "https://github.com/inikulin/parse5/blob/HEAD/packages/parse5/package.json", source_tier: "tier1_official_primary", version_scope: "8.1.1", observed_at: "2026-12-15"}
  - {"id": "ev-002", "claim": "Demand evidence: 272,768,064 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/parse5", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Parse5 is an HTML parsing and serialization toolset for Node.js compliant with the WHATWG HTML Living Standard.", "source_url": "https://github.com/inikulin/parse5", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official inikulin/parse5 packages/parse5/package.json defines ESM entry points for parse5 through its type module setting and main and module dist/index.js fields.", source_url: "https://github.com/inikulin/parse5/blob/HEAD/packages/parse5/package.json", source_tier: "tier1_official_primary", version_scope: "8.1.1", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official inikulin/parse5 repository contains the parse5 source and documentation."
    source_url: "https://github.com/inikulin/parse5"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official inikulin/parse5 packages/parse5/package.json lists entities ^9.0.0 as a dependency of parse5."
    source_url: "https://github.com/inikulin/parse5/blob/HEAD/packages/parse5/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official inikulin/parse5 releases page publishes the 8.x release history used to classify tracked major lifecycle status."
    source_url: "https://github.com/inikulin/parse5/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://parse5.js.org). Official site: ''HTML parsing/serialization toolset for Node.js. WHATWG HTML Living Standard (aka HTML5)-compliant.'' and ''It''s the fastest spec-compliant HTML parser…'
    source_url: https://parse5.js.org
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "parse5"
  install_command: "npm install parse5"
  module_formats: ["esm"]
maintainer:
  name: fb55
  type: unknown
---

# parse5

## Overview
HTML parser and serializer.

## When to use
- You are working on a npm project and need: HTML parser and serializer.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install parse5
```

## Configuration and usage
See the upstream documentation at https://parse5.js.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 8.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists parse5 version 8.1.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/parse5 | 2026-12-12 |
| `ev-002` | Demand evidence: 272,768,064 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/parse5 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
