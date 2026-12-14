---
schema_version: "2.0.0"
id: "tech:bufbuild-protobuf"
record_revision: 2
kind: "library"
name: "@bufbuild/protobuf"
aliases: []
summary: "Protocol Buffers for ECMAScript. Fully compliant with the Protobuf conformance tests."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {npm_package: "@bufbuild/protobuf", github_repo: "bufbuild/protobuf-es"}
links:
  official_site: "https://protobufes.com/"
  documentation: null
  repository: "https://github.com/bufbuild/protobuf-es"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "(Apache-2.0 AND BSD-3-Clause)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "(Apache-2.0 AND BSD-3-Clause) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the npm registry at version 2.17.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.17.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2022-03-07"},{"major":"1","status":"unknown","released_at":"2022-12-20"},{"major":"2","status":"current","released_at":"2024-07-30"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Protocol Buffers for ECMAScript. Fully compliant with the Protobuf conformance tests."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept (Apache-2.0 AND BSD-3-Clause) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:bufbuild-protoc-gen-es", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository packages list pairs the @bufbuild/protobuf runtime library with @bufbuild/protoc-gen-es as the standard Protobuf plugin for TypeScript and JavaScript generation.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:buf", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository states that its generation works with the Buf CLI as well as protoc.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:protobufjs", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are JavaScript and TypeScript Protocol Buffers runtimes, with @bufbuild/protobuf serializing messages to the Protobuf wire format per the evidence and the protobufjs catalog record describing Protocol Buffers for JavaScript and…", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @bufbuild/protobuf version 2.17.0 under license (Apache-2.0 AND BSD-3-Clause) (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@bufbuild%2fprotobuf", "source_tier": "tier2_registry_advisory", "version_scope": "2.17.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 47,908,392 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@bufbuild%2Fprotobuf", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:bufbuild-protoc-gen-es documented: The repository packages list pairs the @bufbuild/protobuf runtime library with @bufbuild/protoc-gen-es as the standard Protobuf plugin for TypeScript and JavaScript generation.", "source_url": "https://github.com/bufbuild/protobuf-es", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms @bufbuild/protobuf module formats esm, cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/%40bufbuild%2Fprotobuf","source_tier":"tier2_registry_advisory","version_scope":"2.17.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:bufbuild-protobuf: maintainer.name, maintainer.type (source: https://registry.npmjs.org/%40bufbuild%2Fprotobuf).'
    source_url: https://registry.npmjs.org/%40bufbuild%2Fprotobuf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40bufbuild%2Fprotobuf). npm time: major 0 last published 2022-12-14; major 2 first published 2024-04-22; zero publishes since'
    source_url: https://registry.npmjs.org/%40bufbuild%2Fprotobuf
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "@bufbuild/protobuf"
  install_command: "npm install @bufbuild/protobuf"
  module_formats: ["esm", "cjs"]
maintainer:
  name: bufdev
  type: unknown
---

# @bufbuild/protobuf

## Overview
Protocol Buffers for ECMAScript. Fully compliant with the Protobuf conformance tests.

## When to use
- You are working on a npm project and need: Protocol Buffers for ECMAScript. Fully compliant with the Protobuf conformance tests.

## When to avoid
- Your license policy cannot accept (Apache-2.0 AND BSD-3-Clause) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @bufbuild/protobuf
```

## Configuration and usage
See the upstream documentation at https://protobufes.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.17.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @bufbuild/protobuf version 2.17.0 under license (Apache-2.0 AND BSD-3-Clause) (accessed 2026-12-12). | registry.npmjs.org/@bufbuild%2fprotobuf | 2026-12-12 |
| `ev-002` | Demand evidence: 47,908,392 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@bufbuild%2Fprotobuf | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
