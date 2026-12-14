---
schema_version: "2.0.0"
id: "tech:pulumi-kubernetes"
record_revision: 1
kind: "library"
name: "@pulumi/kubernetes"
aliases: []
summary: "Pulumi provider for deploying Kubernetes resources."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source"]
external_ids: {npm_package: "@pulumi/kubernetes", github_repo: "pulumi/pulumi-kubernetes"}
links:
  official_site: "https://pulumi.com"
  documentation: https://www.pulumi.com/docs/reference/clouds/kubernetes/
  repository: "https://github.com/pulumi/pulumi-kubernetes"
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
  note: "Listed on the npm registry at version 4.35.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.35.2","lts":null,"tracked_majors":[{"major":"0","status":"unknown","released_at":"2019-01-14"},{"major":"1","status":"eol","released_at":"2019-09-04","snapshot_path":"knowledge/versions/tech-pulumi-kubernetes/1.md","migration_url":"https://registry.npmjs.org/%40pulumi%2Fkubernetes"},{"major":"2","status":"eol","released_at":"2020-04-16","snapshot_path":"knowledge/versions/tech-pulumi-kubernetes/2.md","migration_url":"https://registry.npmjs.org/%40pulumi%2Fkubernetes"},{"major":"3","status":"unknown","released_at":"2021-04-19"},{"major":"4","status":"current","released_at":"2023-07-19"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Pulumi provider for deploying Kubernetes resources."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:kubernetes", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "The Pulumi Kubernetes provider deploys Kubernetes resources from YAML manifests and Helm charts using kubeconfig credentials.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:pulumi", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "@pulumi/kubernetes is installed as a Pulumi resource provider for deploying Kubernetes resources from Pulumi programs.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:glob
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "npm registry lists @pulumi/kubernetes version 4.35.2 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/@pulumi%2fkubernetes", "source_tier": "tier2_registry_advisory", "version_scope": "4.35.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,386,517 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org).", "source_url": "https://api.npmjs.org/downloads/point/last-week/@pulumi%2Fkubernetes", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:kubernetes documented: The Pulumi Kubernetes provider deploys Kubernetes resources from YAML manifests and Helm charts using kubeconfig credentials.", "source_url": "https://github.com/pulumi/pulumi-kubernetes", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pulumi-kubernetes: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pulumi/pulumi-kubernetes).'
    source_url: https://github.com/pulumi/pulumi-kubernetes
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:glob for tech:pulumi-kubernetes: npm registry dependencies of @pulumi/kubernetes@4.35.2: glob ^14.0.2 (source: https://registry.npmjs.org/%40pulumi%2Fkubernetes).'
    source_url: https://registry.npmjs.org/%40pulumi%2Fkubernetes
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:pulumi-kubernetes: versions.tracked_majors (source: https://github.com/pulumi/pulumi-kubernetes/releases).'
    source_url: https://github.com/pulumi/pulumi-kubernetes/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://registry.npmjs.org/%40pulumi%2Fkubernetes). npm registry @pulumi/kubernetes@4.35.2 (main/types/exports inspected) plus README for pulumi/pulumi-kubernetes describing “Pulumi…'
    source_url: https://registry.npmjs.org/%40pulumi%2Fkubernetes
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40pulumi%2Fkubernetes). npm time: major 1 last published 2020-08-26; major 4 first published 2023-06-23; zero publishes since || npm time: major…'
    source_url: https://registry.npmjs.org/%40pulumi%2Fkubernetes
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
  package_name: '@pulumi/kubernetes'
  install_command: npm install @pulumi/kubernetes
  module_formats:
    - cjs
  runtime_requirements: Node.js with @pulumi/pulumi
  tree_shakeable: null
  typescript_types: bundled
  zero_dependencies: false
---

# @pulumi/kubernetes

## Overview
Pulumi provider for deploying Kubernetes resources.

## When to use
- You are working on a npm project and need: Pulumi provider for deploying Kubernetes resources.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @pulumi/kubernetes
```

## Configuration and usage
See the upstream documentation at https://pulumi.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.35.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @pulumi/kubernetes version 4.35.2 under license Apache-2.0 (accessed 2026-12-12). | registry.npmjs.org/@pulumi%2fkubernetes | 2026-12-12 |
| `ev-002` | Demand evidence: 1,386,517 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@pulumi%2Fkubernetes | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
