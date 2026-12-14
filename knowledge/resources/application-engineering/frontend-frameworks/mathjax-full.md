---
schema_version: "2.0.0"
id: "tech:mathjax-full"
record_revision: 2
kind: "library"
name: "MathJax"
aliases: []
summary: "MathJax full package rendering math to accessible output."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "mathjax-full", github_repo: "mathjax/Mathjax-src"}
links:
  official_site: null
  documentation: https://www.mathjax.org/
  repository: "https://github.com/mathjax/Mathjax-src"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 3.2.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.2.2", lts: null, tracked_majors: [{major: "3", status: "current", released_at: "2019-09-04"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: MathJax full package rendering math to accessible output."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists mathjax-full version 3.2.2 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/mathjax-full", "source_tier": "tier2_registry_advisory", "version_scope": "3.2.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,495,066 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/mathjax-full", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms mathjax-full module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/mathjax-full","source_tier":"tier2_registry_advisory","version_scope":"3.2.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mathjax-full: maintainer.name, maintainer.type (source: https://registry.npmjs.org/mathjax-full).'
    source_url: https://registry.npmjs.org/mathjax-full
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:mathjax-full: links.documentation (source: https://github.com/mathjax/MathJax-src).'
    source_url: https://github.com/mathjax/MathJax-src
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:mathjax-full: README section ''### Using MathJax Components in node applications'' + ''Node applications can use either the component files, or call the MathJax JavaScript files directly.''…'
    source_url: https://raw.githubusercontent.com/mathjax/Mathjax-src/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "mathjax-full"
  install_command: "npm install mathjax-full"
  module_formats: ["cjs"]
maintainer:
  name: mjadmin
  type: unknown
---

# MathJax

## Overview
MathJax full package rendering math to accessible output.

## When to use
- You are working on a npm project and need: MathJax full package rendering math to accessible output.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install mathjax-full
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
- Latest stable recorded at creation: 3.2.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists mathjax-full version 3.2.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/mathjax-full | 2026-12-12 |
| `ev-002` | Demand evidence: 1,495,066 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/mathjax-full | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
