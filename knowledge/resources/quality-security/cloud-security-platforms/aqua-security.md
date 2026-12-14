---
schema_version: "2.0.0"
id: "tech:aqua-security"
record_revision: 2
kind: "cloud_service"
name: "Aqua Security"
aliases: ["aquasec"]
summary: "Aqua Security is a CNAPP platform securing containers, Kubernetes, and cloud workloads, combining image and infrastructure scanning, posture management, and runtime protection across multi-cloud estates."
primary_category: "quality-security"
subcategory: "cloud-security-platforms"
tags: ["managed-saas", "security", "vulnerability-scanning", "containers", "kubernetes", "observability"]
maintainer: {name: "Aqua Security", type: "company", url: "https://www.aquasec.com"}
links:
  official_site: "https://www.aquasec.com/"
  documentation: null
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Proprietary", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "paid", summary: "Commercial CNAPP subscription priced by monitored workloads/clusters; exact terms are Aqua Security's and not pinned here.", status: "unknown", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Covers the lifecycle from IaC/image scanning through Kubernetes/cloud posture to runtime protection, in SaaS or self-managed Aqua platform deployments depending on plan."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Container/Kubernetes-heavy organisations wanting one platform spanning image scanning, cloud/Kubernetes posture, and runtime workload protection."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Small estates needing only a single open-source image scanner, and teams unable to accept either SaaS data processing or operating Aqua platform components themselves."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "End-to-end container-to-cloud coverage including runtime sensors, at the cost of platform complexity, footprint pricing, and sensor/agent operations where runtime features are used."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:trivy", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare Aqua Security's container/cloud platform with Trivy as a standalone open-source scanner for images, filesystems, and IaC.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:aws", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Aqua connects to AWS accounts and EKS clusters among its supported clouds for posture and workload coverage.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wiz", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare Aqua Security's container/Kubernetes/cloud CNAPP coverage with Wiz's agentless multi-cloud CNAPP scanning.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_account_access", "outbound_network", "cluster_access"]
  trust_notes: "Aqua Security connects to cloud/Kubernetes estates and may deploy runtime sensors; scope cloud and cluster permissions least-privilege, review where scan/runtime data is processed, and confirm authorisation for every connected account and cluster."
evidence:
  - {id: "ev-001", claim: "Aqua Security is a commercial CNAPP offered as a subscription platform (SaaS and/or self-managed components per plan); no SPDX licence is pinned here.", source_url: "https://www.aquasec.com/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Aqua Security site describes a CNAPP securing containers, Kubernetes, and cloud workloads across scanning, posture, and runtime protection.", source_url: "https://www.aquasec.com/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:aqua-security: license.spdx (source: https://www.aquasec.com/).'
    source_url: https://www.aquasec.com/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current pricing, included workload/cluster counts, and plan-gated features were not pinned here; confirm with Aqua Security."
  - "SaaS versus self-managed deployment options, sensor requirements, and API/auth details per plan were not pinned here; verify before rollout."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["rest"]
  auth_methods: ["token", "oauth"]
---

# Aqua Security

## Overview
Aqua Security is a CNAPP platform focused on containers, Kubernetes, and cloud workloads. It spans the lifecycle: scanning infrastructure-as-code and container images before deployment, managing cloud/Kubernetes security posture, and protecting running workloads with runtime sensors. Findings across build, cluster, and cloud layers are correlated in one platform so teams can trace a vulnerable image to the cluster and cloud account actually exposed.

## When to use
- Container/Kubernetes-heavy organisations wanting one platform spanning image scanning, cloud/Kubernetes posture, and runtime workload protection.
- Platform teams consolidating scanner, posture, and runtime signals for images promoted from registry to cluster.

## When to avoid
- Small estates needing only a single open-source image scanner, and teams unable to accept either SaaS data processing or operating Aqua platform components themselves.
- Organisations with no container/Kubernetes footprint; most of Aqua's differentiating value sits in that lifecycle.

## Installation and setup
Aqua is a platform, not a per-developer tool; onboarding follows official Aqua deployment guidance for your chosen model:

```bash
# 1. Create the Aqua tenant (SaaS) or provision platform components (self-managed)
# 2. Connect cloud accounts / Kubernetes clusters per your authorised scope
# 3. Deploy runtime sensors only where runtime protection is licensed and approved
```

Scope cloud roles and cluster permissions to the minimum Aqua requires, and record every connected account/cluster.

## Configuration and usage
A typical lifecycle pattern after integrations are connected:

```text
build: IaC + image scanning gates in CI/registry promotion
deploy: Kubernetes/cloud posture checks against cluster/account policy
runtime: sensor-based detection and response for running workloads
verify: re-scan after fixes and trace image -> cluster -> account exposure
```

Keep scan policies tied to promotion paths so unscanned images cannot quietly reach production clusters.

## Limitations and trade-offs
- End-to-end container-to-cloud coverage including runtime sensors, at the cost of platform complexity, footprint pricing, and sensor/agent operations where runtime features are used.
- Value depends on connecting registries, clusters, and cloud accounts consistently; unconnected estates produce a partial picture that looks complete.
- Runtime sensors add cluster privileges and operational overhead that must be weighed against agentless-only CNAPPs.

## Security and trust
- Aqua Security connects to cloud/Kubernetes estates and may deploy runtime sensors; scope cloud and cluster permissions least-privilege, review where scan/runtime data is processed, and confirm authorisation for every connected account and cluster.
- Protect Aqua tenant/admin and sensor enrolment credentials like cluster-admin-adjacent secrets, and audit platform component updates as privileged software changes.

## Version notes
- Aqua platform components, sensors, and integrations evolve continuously per deployment model; pin component versions where self-managed and track SaaS release notes.
- Latest stable version is not pinned in this entry (`latest_stable: null`, platform service); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Aqua Security is a commercial CNAPP offered as a subscription platform (SaaS and/or self-managed components per plan); no SPDX licence is pinned here. | https://www.aquasec.com/ | 2026-12-11 |
| `ev-002` | Official Aqua Security site describes a CNAPP securing containers, Kubernetes, and cloud workloads across scanning, posture, and runtime protection. | https://www.aquasec.com/ | 2026-12-11 |

**Unknowns:** Exact current pricing, included workload/cluster counts, and plan-gated features were not pinned here; confirm with Aqua Security. SaaS versus self-managed deployment options, sensor requirements, and API/auth details per plan were not pinned here; verify before rollout.
