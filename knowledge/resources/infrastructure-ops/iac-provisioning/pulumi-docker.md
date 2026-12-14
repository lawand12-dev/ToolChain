---
schema_version: "2.0.0"
id: "tech:pulumi-docker"
record_revision: 1
kind: "library"
name: "@pulumi/docker"
aliases: []
summary: "A Pulumi package for interacting with Docker in Pulumi programs."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source"]
external_ids: {npm_package: "@pulumi/docker", github_repo: "pulumi/pulumi-docker"}
links:
  official_site: "https://pulumi.io"
  documentation: null
  repository: "https://github.com/pulumi/pulumi-docker"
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
  note: "Listed on the npm registry at version 5.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.3.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2020-03-16"},{"major":"2","status":"eol","released_at":"2020-06-17","snapshot_path":"knowledge/versions/tech-pulumi-docker/2.md","migration_url":"https://registry.npmjs.org/%40pulumi%2Fdocker"},{"major":"3","status":"eol","released_at":"2021-04-19","snapshot_path":"knowledge/versions/tech-pulumi-docker/3.md","migration_url":"https://registry.npmjs.org/%40pulumi%2Fdocker"},{"major":"4","status":"unknown","released_at":"2023-03-08"},{"major":"5","status":"current","released_at":"2026-04-21"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A Pulumi package for interacting with Docker in Pulumi programs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:docker", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The Docker Pulumi resource package provides multi-language access to Docker resources and building images.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:pulumi", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The Docker resource provider for Pulumi lets you manage Docker resources in Pulumi cloud programs.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @pulumi/docker version 5.3.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@pulumi%2fdocker", "source_tier": "tier2_registry_advisory", "version_scope": "5.3.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,564,335 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@pulumi%2Fdocker", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:docker documented: The Docker Pulumi resource package provides multi-language access to Docker resources and building images.", "source_url": "https://github.com/pulumi/pulumi-docker", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pulumi-docker: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pulumi/pulumi-docker).'
    source_url: https://github.com/pulumi/pulumi-docker
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:pulumi-docker: npm registry dependencies of @pulumi/docker@5.3.0: semver ^7.0.0 (source: https://registry.npmjs.org/%40pulumi%2Fdocker).'
    source_url: https://registry.npmjs.org/%40pulumi%2Fdocker
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:pulumi-docker: versions.tracked_majors (source: https://github.com/pulumi/pulumi-docker/releases).'
    source_url: https://github.com/pulumi/pulumi-docker/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://registry.npmjs.org/%40pulumi%2Fdocker). npm registry @pulumi/docker@5.3.0 (main/types/exports inspected) plus README for pulumi/pulumi-docker describing “A Pulumi package for…'
    source_url: https://registry.npmjs.org/%40pulumi%2Fdocker
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40pulumi%2Fdocker). npm time: major 1 last published 2020-04-18; major 4 first published 2022-11-29; zero publishes since || npm time: major 2 l…'
    source_url: https://registry.npmjs.org/%40pulumi%2Fdocker
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: pulumi
  type: company
  url: https://github.com/pulumi
spec:
  package_ecosystem: npm
  package_name: '@pulumi/docker'
  install_command: npm install @pulumi/docker
  module_formats:
    - cjs
  runtime_requirements: Node.js with @pulumi/pulumi
  tree_shakeable: null
  typescript_types: bundled
  zero_dependencies: false
---

# @pulumi/docker

## Overview
A Pulumi package for interacting with Docker in Pulumi programs.

## When to use
- You are working on a npm project and need: A Pulumi package for interacting with Docker in Pulumi programs.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @pulumi/docker
```

## Configuration and usage
See the upstream documentation at https://pulumi.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @pulumi/docker version 5.3.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@pulumi%2fdocker | 2026-12-12 |
| `ev-002` | Demand evidence: 1,564,335 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@pulumi%2Fdocker | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
