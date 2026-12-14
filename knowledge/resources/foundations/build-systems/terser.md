---
schema_version: "2.0.0"
id: "tech:terser"
record_revision: 1
kind: "developer_tool"
name: "terser"
aliases: []
summary: "JavaScript parser, mangler/compressor and beautifier toolkit for ES6+."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source"]
external_ids: {npm_package: "terser", github_repo: "terser/terser"}
links:
  official_site: "https://terser.org"
  documentation: null
  repository: "https://github.com/terser/terser"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 5.51.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.51.4", lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JavaScript parser, mangler/compressor and beautifier toolkit for ES6+."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:acorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists terser version 5.51.4 under license BSD-2-Clause (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/terser", "source_tier": "tier2_registry_advisory", "version_scope": "5.51.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 124,158,352 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/terser", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:terser: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/terser/terser).'
    source_url: https://github.com/terser/terser
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:acorn for tech:terser: npm registry dependencies of terser@5.51.4: acorn ^8.15.0 (source: https://registry.npmjs.org/terser).'
    source_url: https://registry.npmjs.org/terser
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:terser: npm registry dependencies of terser@5.51.4: commander ^2.20.0 (source: https://registry.npmjs.org/terser).'
    source_url: https://registry.npmjs.org/terser
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/terser/terser). README for terser/terser describes “JavaScript parser, mangler/compressor and beautifier toolkit for ES6+.” (heading: Command line usage); install…'
    source_url: https://github.com/terser/terser
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: terser
  type: company
  url: https://github.com/terser
spec:
  interface: cli
  install_methods:
    - npm
    - npx
  primary_workflows:
    - javascript_minification_and_mangling
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# terser

## Overview
JavaScript parser, mangler/compressor and beautifier toolkit for ES6+.

## When to use
- You are working on a npm project and need: JavaScript parser, mangler/compressor and beautifier toolkit for ES6+.

## When to avoid
- Your license policy cannot accept BSD-2-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install terser
```

## Configuration and usage
See the upstream documentation at https://terser.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.51.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists terser version 5.51.4 under license BSD-2-Clause (accessed 2026-12-12). | registry.npmjs.org/terser | 2026-12-12 |
| `ev-002` | Demand evidence: 124,158,352 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/terser | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
