---
schema_version: "2.0.0"
id: "tech:cohere-ai"
record_revision: 3
kind: "library"
name: "Cohere TS SDK"
aliases: []
summary: "Cohere TypeScript SDK for the Cohere API."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["javascript"]
external_ids: {npm_package: "cohere-ai", github_repo: "cohere-ai/cohere-typescript"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/cohere-ai/cohere-typescript"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Cohere TypeScript SDK repo states MIT license for the SDK; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 8.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.3.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2021-01-22"},{"major":"2","status":"eol","released_at":"2021-11-16","snapshot_path":"knowledge/versions/tech-cohere-ai/2.md","migration_url":"https://registry.npmjs.org/cohere-ai"},{"major":"3","status":"eol","released_at":"2022-03-01","snapshot_path":"knowledge/versions/tech-cohere-ai/3.md","migration_url":"https://registry.npmjs.org/cohere-ai"},{"major":"4","status":"eol","released_at":"2022-07-20","snapshot_path":"knowledge/versions/tech-cohere-ai/4.md","migration_url":"https://registry.npmjs.org/cohere-ai"},{"major":"5","status":"eol","released_at":"2022-12-21","snapshot_path":"knowledge/versions/tech-cohere-ai/5.md","migration_url":"https://registry.npmjs.org/cohere-ai"},{"major":"6","status":"eol","released_at":"2023-02-28","snapshot_path":"knowledge/versions/tech-cohere-ai/6.md","migration_url":"https://registry.npmjs.org/cohere-ai"},{"major":"7","status":"unknown","released_at":"2023-11-03"},{"major":"8","status":"current","released_at":"2026-04-01"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Cohere TypeScript SDK for the Cohere API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:mistralai-mistralai", relation: "alternative_to", status: "conditional", conditions: "Cohere TS SDK is the TypeScript SDK for the Cohere API, while the Mistral AI SDK is the TypeScript client library for the Mistral AI API.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists cohere-ai version 8.3.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://registry.npmjs.org/cohere-ai", "source_tier": "tier2_registry_advisory", "version_scope": "8.3.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 806,105 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/cohere-ai", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies MIT terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/cohere-ai/cohere-typescript/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Cohere TypeScript SDK repo states MIT license for the SDK; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/cohere-ai/cohere-typescript", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"npm registry confirms cohere-ai module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/cohere-ai","source_tier":"tier2_registry_advisory","version_scope":"8.3.1","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:cohere-ai: maintainer.name, maintainer.type (source: https://registry.npmjs.org/cohere-ai).'
    source_url: https://registry.npmjs.org/cohere-ai
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/cohere-ai). npm time: major 1 last published 2021-08-13; major 5 first published 2022-08-25; zero publishes since || npm time: major 2 last publi…'
    source_url: https://registry.npmjs.org/cohere-ai
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "npm"
  package_name: "cohere-ai"
  install_command: "npm install cohere-ai"
  module_formats: ["cjs"]
maintainer:
  name: knajjars
  type: unknown
---

# Cohere TS SDK

## Overview
Cohere TypeScript SDK for the Cohere API.

## When to use
- You are working on a npm project and need: Cohere TypeScript SDK for the Cohere API.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
npm install cohere-ai
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 8.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists cohere-ai version 8.3.1 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | registry.npmjs.org/cohere-ai | 2026-12-12 |
| `ev-002` | Demand evidence: 806,105 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/cohere-ai | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
