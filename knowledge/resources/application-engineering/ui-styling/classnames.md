---
schema_version: "2.0.0"
id: "tech:classnames"
record_revision: 3
kind: "library"
name: "classnames"
aliases: []
summary: "Utility for conditionally joining CSS class names from objects, arrays and strings."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: [open-source]
external_ids: {npm_package: "classnames", github_repo: "JedWatson/classnames"}
links:
  official_site: null
  documentation: "https://github.com/JedWatson/classnames/blob/HEAD/README.md"
  repository: "https://github.com/JedWatson/classnames"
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
  note: "Listed on the npm registry at version 2.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.5.1", lts: null, tracked_majors: [{"major": "2", "status": "current", "released_at": "2015-05-03"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Utility for conditionally joining CSS class names from objects, arrays and strings."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:clsx", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "The clsx README describes clsx as a faster and smaller drop-in replacement for the classnames module for conditional className construction.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:react", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Classnames conditionally joins class names together for components such as React elements that set className.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:tailwindcss", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Classnames conditionally joins class names together, which pairs with Tailwind CSS utility classes in component markup.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official JedWatson/classnames LICENSE file is the MIT license text for classnames.", source_url: "https://github.com/JedWatson/classnames/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official JedWatson/classnames release tag v2.5.1 confirms version 2.5.1 of classnames.", source_url: "https://github.com/JedWatson/classnames/releases/tag/v2.5.1", source_tier: "tier1_official_primary", version_scope: "2.5.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:clsx documented: The clsx README describes clsx as a faster and smaller drop-in replacement for the classnames module for conditional className construction.", "source_url": "https://github.com/lukeed/clsx", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official package manifest at tag v2.5.1 declares classnames version 2.5.1 under the MIT license.", source_url: "https://github.com/JedWatson/classnames/blob/v2.5.1/package.json", source_tier: "tier1_official_primary", version_scope: "2.5.1", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official package manifest at tag v2.5.1 declares type commonjs, main entry ./index.js, types entry ./index.d.ts and an exports map.", source_url: "https://github.com/JedWatson/classnames/blob/v2.5.1/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official repository README describes classnames as a simple JavaScript utility for conditionally joining classNames together."
    source_url: "https://github.com/JedWatson/classnames/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "classnames"
  install_command: "npm install classnames"
  module_formats: ["cjs"]
maintainer:
  name: jedwatson
  type: unknown
---

# classnames

## Overview
Utility for conditionally joining CSS class names from objects, arrays and strings.

## When to use
- You are working on a npm project and need: Utility for conditionally joining CSS class names from objects, arrays and strings.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install classnames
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
- Latest stable recorded at creation: 2.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists classnames version 2.5.1 under license MIT (accessed 2026-12-12). | registry.npmjs.org/classnames | 2026-12-12 |
| `ev-002` | Demand evidence: 53,178,612 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/classnames | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
