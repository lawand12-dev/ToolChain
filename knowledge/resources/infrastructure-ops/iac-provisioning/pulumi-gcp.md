---
schema_version: "2.0.0"
id: "tech:pulumi-gcp"
record_revision: 1
kind: "library"
name: "@pulumi/gcp"
aliases: []
summary: "A Pulumi package for creating and managing Google Cloud Platform resources."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source"]
external_ids: {npm_package: "@pulumi/gcp", github_repo: "pulumi/pulumi-gcp"}
links:
  official_site: "https://pulumi.io"
  documentation: null
  repository: "https://github.com/pulumi/pulumi-gcp"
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
  note: "Listed on the npm registry at version 10.6.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"10.6.0","lts":null,"tracked_majors":[{"major":"4","status":"eol","released_at":"2020-11-05"},{"major":"5","status":"eol","released_at":"2021-04-19","snapshot_path":"knowledge/versions/tech-pulumi-gcp/5.md","migration_url":"https://registry.npmjs.org/%40pulumi%2Fgcp"},{"major":"6","status":"eol","released_at":"2021-11-16","snapshot_path":"knowledge/versions/tech-pulumi-gcp/6.md","migration_url":"https://registry.npmjs.org/%40pulumi%2Fgcp"},{"major":"7","status":"unknown","released_at":"2023-11-09"},{"major":"8","status":"unknown","released_at":"2024-09-13"},{"major":"9","status":"current","released_at":"2025-09-18"},{"major":"10","status":"current","released_at":"2026-10-05"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: A Pulumi package for creating and managing Google Cloud Platform resources."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:gcp", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The Google Cloud Platform resource provider for Pulumi lets you use GCP resources in Pulumi cloud programs.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:pulumi", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The GCP package is a Pulumi resource package installed with npm install @pulumi/gcp for use in Pulumi programs.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:types-express
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @pulumi/gcp version 10.6.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@pulumi%2fgcp", "source_tier": "tier2_registry_advisory", "version_scope": "10.6.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,703,324 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@pulumi%2Fgcp", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:gcp documented: The Google Cloud Platform resource provider for Pulumi lets you use GCP resources in Pulumi cloud programs.", "source_url": "https://github.com/pulumi/pulumi-gcp", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pulumi-gcp: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pulumi/pulumi-gcp).'
    source_url: https://github.com/pulumi/pulumi-gcp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:types-express for tech:pulumi-gcp: npm registry dependencies of @pulumi/gcp@10.6.0: @types/express ^4.16.0 (source: https://registry.npmjs.org/%40pulumi%2Fgcp).'
    source_url: https://registry.npmjs.org/%40pulumi%2Fgcp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:pulumi-gcp: versions.tracked_majors (source: https://github.com/pulumi/pulumi-gcp/releases).'
    source_url: https://github.com/pulumi/pulumi-gcp/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://registry.npmjs.org/%40pulumi%2Fgcp). npm registry @pulumi/gcp@10.6.0 (main/types/exports inspected) plus README for pulumi/pulumi-gcp describing “A Pulumi package for creatin…'
    source_url: https://registry.npmjs.org/%40pulumi%2Fgcp
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40pulumi%2Fgcp). npm time: major 4 last published 2021-04-13; major 7 first published 2023-10-11; zero publishes since || npm time: major 5 last…'
    source_url: https://registry.npmjs.org/%40pulumi%2Fgcp
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40pulumi%2Fgcp). npm dist-tags.latest=10.6.0; major 10 is max tracked major'
    source_url: https://registry.npmjs.org/%40pulumi%2Fgcp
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
  package_name: '@pulumi/gcp'
  install_command: npm install @pulumi/gcp
  module_formats:
    - cjs
  runtime_requirements: Node.js with @pulumi/pulumi
  tree_shakeable: null
  typescript_types: bundled
  zero_dependencies: false
---

# @pulumi/gcp

## Overview
A Pulumi package for creating and managing Google Cloud Platform resources.

## When to use
- You are working on a npm project and need: A Pulumi package for creating and managing Google Cloud Platform resources.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @pulumi/gcp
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
- Latest stable recorded at creation: 10.6.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @pulumi/gcp version 10.6.0 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@pulumi%2fgcp | 2026-12-12 |
| `ev-002` | Demand evidence: 1,703,324 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@pulumi%2Fgcp | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
