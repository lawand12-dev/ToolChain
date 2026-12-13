---
schema_version: "2.0.0"
id: "tech:langchain-core"
record_revision: 2
kind: "library"
name: "LangChain Core (JS)"
aliases: []
summary: "Core LangChain.js abstractions and schemas."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@langchain/core", github_repo: "langchain-ai/langchainjs"}
links:
  official_site: null
  documentation: https://github.com/langchain-ai/langchainjs/tree/main/langchain-core/
  repository: "https://github.com/langchain-ai/langchainjs"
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
  note: "Listed on the npm registry at version 1.5.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.5.4", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-11-22"}, {major: "1", status: "current", released_at: "2025-10-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Core LangChain.js abstractions and schemas."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:p-queue
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @langchain/core version 1.5.4 under license MIT (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@langchain%2fcore", "source_tier": "tier2_registry_advisory", "version_scope": "1.5.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 9,538,138 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@langchain%2Fcore", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"npm registry confirms @langchain/core module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40langchain%2Fcore","source_tier":"tier2_registry_advisory","version_scope":"1.5.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:langchain-core: maintainer.name, maintainer.type, links.documentation (source: https://registry.npmjs.org/%40langchain%2Fcore).'
    source_url: https://registry.npmjs.org/%40langchain%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:p-queue for tech:langchain-core: npm registry dependencies of @langchain/core@1.5.4: ^6.6.2 (source: https://registry.npmjs.org/%40langchain%2Fcore).'
    source_url: https://registry.npmjs.org/%40langchain%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:zod for tech:langchain-core: npm registry dependencies of @langchain/core@1.5.4: ^4.6.6 (source: https://registry.npmjs.org/%40langchain%2Fcore).'
    source_url: https://registry.npmjs.org/%40langchain%2Fcore
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@langchain/core"
  install_command: "npm install @langchain/core"
  module_formats: ["esm", "cjs"]
maintainer:
  name: lc-oss-admin
  type: unknown
---

# LangChain Core (JS)

## Overview
Core LangChain.js abstractions and schemas.

## When to use
- You are working on a npm project and need: Core LangChain.js abstractions and schemas.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @langchain/core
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
- Latest stable recorded at creation: 1.5.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @langchain/core version 1.5.4 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@langchain%2fcore | 2026-12-12 |
| `ev-002` | Demand evidence: 9,538,138 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@langchain%2Fcore | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
