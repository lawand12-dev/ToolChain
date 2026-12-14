---
schema_version: "2.0.0"
id: "tech:yaml"
record_revision: 2
kind: "library"
name: "yaml"
aliases: []
summary: "JavaScript parser and stringifier for YAML."
primary_category: "data-systems"
subcategory: "lakehouse-formats"
tags: ["open-source"]
external_ids: {npm_package: "yaml", github_repo: "eemeli/yaml"}
links:
  official_site: "https://eemeli.org/yaml/"
  documentation: null
  repository: "https://github.com/eemeli/yaml"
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
  note: "Listed on the npm registry at version 2.9.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.9.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2011-04-15"},{"major":"1","status":"unknown","released_at":"2018-09-19"},{"major":"2","status":"current","released_at":"2022-04-06"},{"major":"3","status":"unknown","released_at":"2026-02-13"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: JavaScript parser and stringifier for YAML."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:js-yaml", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Yaml is a JavaScript parser and serialiser for YAML, while js-yaml is a YAML 1.2 parser and serializer.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:nodejs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Yaml's Node.js example imports node:fs to read a YAML file and parse it with the yaml parser.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists yaml version 2.9.1 under license ISC (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/yaml", "source_tier": "tier2_registry_advisory", "version_scope": "2.9.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 345,433,908 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/yaml", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:js-yaml documented: Yaml is a JavaScript parser and serialiser for YAML, while js-yaml is a YAML 1.2 parser and serializer.", "source_url": "https://github.com/eemeli/yaml", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"npm registry confirms yaml module formats cjs (accessed 2026-12-12).","source_url":"https://registry.npmjs.org/yaml","source_tier":"tier2_registry_advisory","version_scope":"2.9.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:yaml: maintainer.name, maintainer.type (source: https://registry.npmjs.org/yaml).'
    source_url: https://registry.npmjs.org/yaml
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/yaml). npm time: major 0 last published 2016-02-21; major 1 first published 2018-02-13; zero publishes since'
    source_url: https://registry.npmjs.org/yaml
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "npm"
  package_name: "yaml"
  install_command: "npm install yaml"
  module_formats: ["cjs"]
maintainer:
  name: eemeli
  type: unknown
---

# yaml

## Overview
JavaScript parser and stringifier for YAML.

## When to use
- You are working on a npm project and need: JavaScript parser and stringifier for YAML.

## When to avoid
- Your license policy cannot accept ISC terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install yaml
```

## Configuration and usage
See the upstream documentation at https://eemeli.org/yaml/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.9.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists yaml version 2.9.1 under license ISC (accessed 2026-12-12). | registry.npmjs.org/yaml | 2026-12-12 |
| `ev-002` | Demand evidence: 345,433,908 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/yaml | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
