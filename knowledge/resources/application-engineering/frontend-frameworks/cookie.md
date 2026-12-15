---
schema_version: "2.0.0"
id: "tech:cookie"
record_revision: 3
kind: "library"
name: "cookie"
aliases: []
summary: "HTTP server cookie parsing and serialization."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "cookie", github_repo: "jshttp/cookie"}
links:
  official_site: null
  documentation: "https://github.com/jshttp/cookie/blob/HEAD/README.md"
  repository: "https://github.com/jshttp/cookie"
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
  note: "Listed on the npm registry at version 2.0.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.0.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2012-05-28"}, {major: "1", status: "unknown", released_at: "2024-10-08"}, {major: "2", status: "current", released_at: "2026-06-24"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: HTTP server cookie parsing and serialization."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Cookie provides HTTP server cookie parsing and serialization for Node.js HTTP servers.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:express", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Cookie provides HTTP server cookie parsing and serialization used by Node.js HTTP frameworks such as Express.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:set-cookie-parser", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Cookie parses and serializes HTTP cookie headers, while set-cookie-parser parses Set-Cookie headers into objects.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in jshttp/cookie at HEAD contains the MIT License terms for cookie.", source_url: "https://github.com/jshttp/cookie/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "2.0.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official cookie README describes cookie as a basic HTTP cookie parser and serializer for HTTP servers.", source_url: "https://github.com/jshttp/cookie/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:nodejs documented: Cookie provides HTTP server cookie parsing and serialization for Node.js HTTP servers.", "source_url": "https://github.com/jshttp/cookie", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package.json in jshttp/cookie at HEAD declares the cookie package with type module for HTTP server cookie parsing and serialization.", source_url: "https://github.com/jshttp/cookie/blob/HEAD/package.json", source_tier: "tier1_official_primary", version_scope: "2.0.2", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official jshttp/cookie release v2.0.2 is published upstream for the cookie package."
    source_url: "https://github.com/jshttp/cookie/releases/tag/v2.0.2"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.2"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "cookie"
  install_command: "npm install cookie"
  module_formats: ["esm"]
maintainer:
  name: ulisesgascon
  type: unknown
---

# cookie

## Overview
HTTP server cookie parsing and serialization.

## When to use
- You are working on a npm project and need: HTTP server cookie parsing and serialization.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install cookie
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
- Latest stable recorded at creation: 2.0.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cookie version 2.0.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/cookie | 2026-12-12 |
| `ev-002` | Demand evidence: 371,925,570 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cookie | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
