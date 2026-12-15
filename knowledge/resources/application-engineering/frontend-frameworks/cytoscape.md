---
schema_version: "2.0.0"
id: "tech:cytoscape"
record_revision: 3
kind: "library"
name: "Cytoscape.js"
aliases: []
summary: "Graph theory library for network visualization and analysis."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "cytoscape", github_repo: "cytoscape/cytoscape"}
links:
  official_site: null
  documentation: "https://js.cytoscape.org/"
  repository: "https://github.com/cytoscape/cytoscape"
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
  note: "Listed on the npm registry at version 3.35.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.35.1", lts: null, tracked_majors: [{major: "2", status: "unknown", released_at: "2013-11-05"}, {major: "3", status: "current", released_at: "2017-04-11"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Graph theory library for network visualization and analysis."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cytoscape.js renders interactive graphs inside React components through its DOM renderer."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:d3"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Cytoscape.js and D3 both visualise graph data in the browser, Cytoscape focuses on graph theory layouts while D3 is a general visualisation toolkit."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official cytoscape/cytoscape.js LICENSE contains the license text for cytoscape.", source_url: "https://raw.githubusercontent.com/cytoscape/cytoscape.js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official cytoscape/cytoscape.js release v3.35.1 confirms latest stable cytoscape version 3.35.1.", source_url: "https://github.com/cytoscape/cytoscape.js/releases/tag/v3.35.1", source_tier: "tier1_official_primary", version_scope: "3.35.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official cytoscape/cytoscape.js package.json declares the cytoscape package with main, module, and exports entry fields.", source_url: "https://raw.githubusercontent.com/cytoscape/cytoscape.js/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official cytoscape/cytoscape.js repository hosts the cytoscape source code."
    source_url: "https://github.com/cytoscape/cytoscape.js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official cytoscape/cytoscape.js README states Cytoscape.js contains a graph theory model and an optional renderer to display interactive graphs."
    source_url: "https://github.com/cytoscape/cytoscape.js/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cytoscape"
  install_command: "npm install cytoscape"
  module_formats: ["esm", "cjs"]
maintainer:
  name: maxkfranz
  type: unknown
---

# Cytoscape.js

## Overview
Graph theory library for network visualization and analysis.

## When to use
- You are working on a npm project and need: Graph theory library for network visualization and analysis.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cytoscape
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
- Latest stable recorded at creation: 3.35.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cytoscape version 3.35.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cytoscape | 2026-12-12 |
| `ev-002` | Demand evidence: 31,189,393 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cytoscape | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
