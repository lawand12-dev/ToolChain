---
schema_version: "2.0.0"
id: "tech:spinnaker"
record_revision: 2
kind: "cloud_service"
name: "Spinnaker"
aliases: []
summary: "Netflix-originated multi-cloud continuous-delivery platform orchestrating pipelines, deployment strategies, and approvals across AWS, GCP, Azure, and Kubernetes."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "self-hosted", "ci-cd", "workflows", "kubernetes"]
maintainer:
  name: "Spinnaker community"
  type: "community"
  url: "https://spinnaker.io"
external_ids:
  github_repo: "spinnaker/spinnaker"
links:
  official_site: "https://spinnaker.io"
  documentation: "https://spinnaker.io/docs/"
  repository: "https://github.com/spinnaker/spinnaker"
  changelog: "https://github.com/spinnaker/spinnaker/releases"
  pricing: null
  security_advisories: "https://github.com/spinnaker/spinnaker/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source platform self-hosted via Halyard or the Spinnaker Operator; cloud accounts it deploys to are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud", "browser"]
languages: ["Java", "Kotlin", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Recorded as cloud_service per catalog brief; Spinnaker is self-hosted software (Halyard-managed or Operator-managed), not a Spinnaker-party SaaS."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.2.7"
  lts: null
  tracked_majors: [{"major": "2026", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You deploy the same services to multiple clouds/clusters and need guarded pipelines, bake/test stages, and canary strategies in one CD system."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You deploy to a single Kubernetes cluster from Git and Argo CD/Flux GitOps already covers delivery without pipeline-stage modelling."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Mature multi-cloud delivery strategies and approvals, traded against a heavy follow-the-leader component stack to operate and upgrade."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Spinnaker's Kubernetes provider deploys server groups/manifests and canary configs to managed clusters."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Spinnaker's original AWS provider orchestrates ECS/EC2/ASG deployments, bake stages, and load balancer strategies."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:argo-cd"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Spinnaker provides multi-cloud application delivery pipelines, while Argo CD automates Kubernetes deployments through GitOps reconciliation."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_provider_credentials", "kubernetes_rbac", "git_repository_access"]
  trust_notes: "Spinnaker service accounts hold cross-cloud deploy power: enforce fiat permissions/approvals, scope cloud accounts per application, and protect Halyard/Operator credentials."
evidence:
  - id: "ev-001"
    claim: "The spinnaker/spinnaker repository publishes Spinnaker under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/spinnaker/spinnaker"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Spinnaker documentation covers Halyard/Operator installation, cloud providers, pipelines, deployment strategies, and managed delivery."
    source_url: "https://spinnaker.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 2026.2.7 confirmed via GitHub releases/latest redirects to tag spinnaker-release-2026.2.7 in official spinnaker/spinnaker repo. (accessed 2026-12-12)."
    source_url: https://github.com/spinnaker/spinnaker/releases/tag/spinnaker-release-2026.2.7
    source_tier: tier1_official_primary
    version_scope: "2026.2.7"
    observed_at: '2026-12-12'
unknowns:
  - "Latest stable Spinnaker release number is not pinned in this entry; check spinnaker/spinnaker releases and Halyard/Operator compatibility before pinning."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "pipeline JSON/YAML", "CLI (spin/hal)"]
  auth_methods: ["oauth2", "sso", "rbac", "api_token"]
  regions_summary: "Runs where you install it; deploys into your AWS/GCP/Azure/Kubernetes accounts and regions"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Pipelines are JSON-exportable, but cloud accounts, bake recipes, and managed-delivery templates need re-creation elsewhere"
---

# Spinnaker

## Overview
Spinnaker is the Netflix-originated, Apache-2.0 continuous-delivery platform for multi-cloud deployments: applications, server groups, load balancers, and guarded pipeline stages (bake, deploy, canary, manual judgments) across AWS, GCP, Azure, and Kubernetes. It is installed and operated by you — via Halyard or the Spinnaker Operator — despite the `cloud_service` kind used here; `self_hostable` records that honestly.

## When to use
- You deploy the same services to multiple clouds/clusters and need guarded pipelines, bake/test stages, and canary strategies in one CD system.

## When to avoid
- You deploy to a single Kubernetes cluster from Git and Argo CD/Flux GitOps already covers delivery without pipeline-stage modelling.

## Installation and setup
Install Halyard (or the Operator) per the pinned Spinnaker version, create a deployment, attach cloud providers, then deploy:

```bash
hal version
hal config version update
hal deploy apply
```

## Configuration and usage
Pipelines are modelled as stages in the UI or exported as JSON; gate production with manual judgments and approver groups:

```json
{
  "name": "deploy-prod",
  "stages": [
    {"type": "manualJudgment", "name": "approve"},
    {"type": "deploy", "name": "deploy-canary"}
  ]
}
```

## Limitations and trade-offs
- Many services (front50, orca, clouddriver, echo, fiat, rosco) mean many upgrades, backups, and failure modes to own.
- Pipeline JSON and provider-specific stages create Spinnaker-specific operational knowledge.

## Security and trust
- Fiat permissions and pipeline approvers are production gates: audit who can deploy where, and separate dev/test/prod accounts.
- Protect cloud credentials in Halyard/Operator secrets; Spinnaker can modify infrastructure across accounts.

## Version notes
- Spinnaker follows semver; the exact latest stable release is not pinned in this entry — check releases and operator/Halyard compatibility matrices.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The spinnaker/spinnaker repository publishes Spinnaker under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Spinnaker documentation covers Halyard/Operator installation, cloud providers, pipelines, deployment strategies, and managed delivery. | spinnaker.io | 2026-12-11 |

**Unknowns:** Latest stable Spinnaker release number is not pinned in this entry; check spinnaker/spinnaker releases and Halyard/Operator compatibility before pinning.
