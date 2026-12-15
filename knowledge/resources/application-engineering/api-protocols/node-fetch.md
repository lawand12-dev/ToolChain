---
schema_version: "2.0.0"
id: "tech:node-fetch"
record_revision: 3
kind: "library"
name: "node-fetch"
aliases: []
summary: "A light-weight module that brings Fetch API to node.js."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "node-fetch", github_repo: "node-fetch/node-fetch"}
links:
  official_site: null
  documentation: "https://github.com/node-fetch/node-fetch/blob/HEAD/README.md"
  repository: "https://github.com/node-fetch/node-fetch"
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
  note: "Listed on the npm registry at version 3.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.3.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-01-27"},{"major":"1","status":"eol","released_at":"2015-01-27","snapshot_path":"knowledge/versions/tech-node-fetch/1.md","migration_url":"https://registry.npmjs.org/node-fetch"},{"major":"2","status":"unknown","released_at":"2018-02-03"},{"major":"3","status":"current","released_at":"2021-08-31"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A light-weight module that brings Fetch API to node.js."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Node-fetch is a light-weight module that brings the Fetch API to Node.js.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:axios", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Node-fetch brings the Fetch API to Node.js, while Axios is a promise-based HTTP client for browsers and Node.js.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:undici", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "node-fetch brings the Fetch API to Node.js, while undici provides fetch APIs behind Node built-in fetch.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official node-fetch/node-fetch LICENSE.md file is the MIT license text for node-fetch.", source_url: "https://github.com/node-fetch/node-fetch/blob/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official node-fetch/node-fetch release tag v3.3.2 confirms version 3.3.2 of node-fetch.", source_url: "https://github.com/node-fetch/node-fetch/releases/tag/v3.3.2", source_tier: "tier1_official_primary", version_scope: "3.3.2", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Node-fetch is a light-weight module that brings the Fetch API to Node.js.", "source_url": "https://github.com/node-fetch/node-fetch", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package manifest at tag v3.3.2 declares type module and a main entry of ./src/index.js.", source_url: "https://github.com/node-fetch/node-fetch/blob/v3.3.2/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official package manifest at tag v3.3.2 declares node-fetch under the MIT license with type module and main entry ./src/index.js."
    source_url: "https://github.com/node-fetch/node-fetch/blob/v3.3.2/package.json"
    source_tier: "tier1_official_primary"
    version_scope: "3.3.2"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official repository README describes node-fetch as a light-weight module that brings the Fetch API to Node.js."
    source_url: "https://github.com/node-fetch/node-fetch/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "node-fetch"
  install_command: "npm install node-fetch"
  module_formats: ["esm"]
maintainer:
  name: endless
  type: unknown
---

# node-fetch

## Overview
A light-weight module that brings Fetch API to node.js.

## When to use
- You are working on a npm project and need: A light-weight module that brings Fetch API to node.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install node-fetch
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
- Latest stable recorded at creation: 3.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists node-fetch version 3.3.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/node-fetch | 2026-12-12 |
| `ev-002` | Demand evidence: 327,669,313 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/node-fetch | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
