---
schema_version: "2.0.0"
id: "tech:node-forge"
record_revision: 2
kind: "library"
name: "node-forge"
aliases: []
summary: "JavaScript implementations of network transports, cryptography, ciphers, PKI, message digests, and various utilities."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {npm_package: "node-forge", github_repo: "digitalbazaar/forge"}
links:
  official_site: null
  documentation: https://digitalbazaar.com/
  repository: "https://github.com/digitalbazaar/forge"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "(BSD-3-Clause OR GPL-2.0)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "(BSD-3-Clause OR GPL-2.0) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 1.4.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.4.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-06-19"},{"major":"1","status":"current","released_at":"2022-01-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JavaScript implementations of network transports, cryptography, ciphers, PKI, message digests, and various utilities."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept (BSD-3-Clause OR GPL-2.0) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:nodejs
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists node-forge version 1.4.4 under license (BSD-3-Clause OR GPL-2.0) (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/node-forge", "source_tier": "tier2_registry_advisory", "version_scope": "1.4.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 59,176,549 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/node-forge", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms node-forge module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/node-forge","source_tier":"tier2_registry_advisory","version_scope":"1.4.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:node-forge: maintainer.name, maintainer.type (source: https://registry.npmjs.org/node-forge).'
    source_url: https://registry.npmjs.org/node-forge
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:node-forge: links.documentation (source: https://github.com/digitalbazaar/forge).'
    source_url: https://github.com/digitalbazaar/forge
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/node-forge). npm time: major 0 last published 2020-09-02; major 1 first published 2022-01-05; zero publishes since'
    source_url: https://registry.npmjs.org/node-forge
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:nodejs for tech:node-forge: README Installation section ''### Node.js'': ''If you want to use forge with [Node.js][], it is available through `npm`:'' (source:…'
    source_url: https://raw.githubusercontent.com/digitalbazaar/forge/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "node-forge"
  install_command: "npm install node-forge"
  module_formats: ["cjs"]
maintainer:
  name: davidlehn
  type: unknown
---

# node-forge

## Overview
JavaScript implementations of network transports, cryptography, ciphers, PKI, message digests, and various utilities.

## When to use
- You are working on a npm project and need: JavaScript implementations of network transports, cryptography, ciphers, PKI, message digests, and various utilities.

## When to avoid
- Your license policy cannot accept (BSD-3-Clause OR GPL-2.0) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install node-forge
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
- Latest stable recorded at creation: 1.4.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists node-forge version 1.4.4 under license (BSD-3-Clause OR GPL-2.0) (accessed 2026-12-12). | registry.npmjs.org/node-forge | 2026-12-12 |
| `ev-002` | Demand evidence: 59,176,549 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/node-forge | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
