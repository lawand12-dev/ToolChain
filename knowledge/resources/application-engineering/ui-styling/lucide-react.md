---
schema_version: "2.0.0"
id: "tech:lucide-react"
record_revision: 2
kind: "library"
name: "Lucide"
aliases: []
summary: "React wrapper around the Lucide open-source icon set drawn with consistent stroke styling."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags: [open-source]
external_ids: {npm_package: "lucide-react", github_repo: "lucide-icons/lucide"}
links:
  official_site: "https://lucide.dev"
  documentation: null
  repository: "https://github.com/lucide-icons/lucide"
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
  note: "Listed on the npm registry at version 1.91.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.91.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2020-12-02"}, {major: "1", status: "current", released_at: "2026-03-23"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: React wrapper around the Lucide open-source icon set drawn with consistent stroke styling."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:react", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Lucide provides a React component library where each icon is a standalone React component rendering an inline SVG.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists lucide-react version 1.91.0 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/lucide-react", "source_tier": "tier2_registry_advisory", "version_scope": "1.91.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 150,840,258 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/lucide-react", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:react documented: Lucide provides a React component library where each icon is a standalone React component rendering an inline SVG.", "source_url": "https://lucide.dev/guide/react/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms lucide-react module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/lucide-react","source_tier":"tier2_registry_advisory","version_scope":"1.91.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:lucide-react: maintainer.name, maintainer.type (source: https://registry.npmjs.org/lucide-react).'
    source_url: https://registry.npmjs.org/lucide-react
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "lucide-react"
  install_command: "npm install lucide-react"
  module_formats: ["esm", "cjs"]
maintainer:
  name: ericfennis
  type: unknown
---

# Lucide

## Overview
React wrapper around the Lucide open-source icon set drawn with consistent stroke styling.

## When to use
- You are working on a npm project and need: React wrapper around the Lucide open-source icon set drawn with consistent stroke styling.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install lucide-react
```

## Configuration and usage
See the upstream documentation at https://lucide.dev; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.91.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists lucide-react version 1.91.0 under license ISC (accessed 2026-12-12). | registry.npmjs.org/lucide-react | 2026-12-12 |
| `ev-002` | Demand evidence: 150,840,258 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/lucide-react | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
