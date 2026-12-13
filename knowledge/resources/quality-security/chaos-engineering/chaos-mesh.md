---
schema_version: "2.0.0"
id: "tech:chaos-mesh"
record_revision: 1
kind: "developer_tool"
name: "Chaos Mesh"
aliases: ["chaos-mesh-cncf"]
summary: "Chaos Mesh is a CNCF chaos-engineering platform for Kubernetes that injects network, pod, disk, IO, and time faults through custom resources with a dashboard."
primary_category: "quality-security"
subcategory: "chaos-engineering"
tags: ["open-source", "kubernetes", "observability", "distributed-systems", "containers", "self-hosted"]
maintainer:
  name: "Chaos Mesh Contributors"
  type: "community"
  url: "https://chaos-mesh.org"
external_ids:
  github_repo: "chaos-mesh/chaos-mesh"
links:
  official_site: "https://chaos-mesh.org"
  documentation: "https://chaos-mesh.org/docs/"
  repository: "https://github.com/chaos-mesh/chaos-mesh"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/chaos-mesh/chaos-mesh/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source Kubernetes chaos platform."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
languages: ["Go", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Install via Helm into a cluster; faults are Chaos CRs (NetworkChaos/PodChaos/etc.) scoped by selectors."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.8.9"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-04-26"
    - major: '1'
      status: unknown
      released_at: "2020-09-25"
    - major: '2'
      status: current
      released_at: "2021-07-23"
fit:
  use_when:
    - statement: "A platform team needs Kubernetes-native fault experiments (network delay/loss, pod kill, disk/IO) with scheduling and guardrails in staging."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-Kubernetes estates, uncontrolled production experiments, or teams without chaos guardrails/observability."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rich Kubernetes fault library and orchestration, balanced against cluster-privileged operations requiring strict RBAC and scope control."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:litmuschaos"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Chaos Mesh CRD-driven faults with LitmusChaos experiment framework."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Chaos Mesh injects faults into Kubernetes workloads via custom resources."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:chaos-monkey"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Chaos Mesh Kubernetes faults with Netflix Chaos Monkey instance termination."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["kubernetes_cluster_admin", "pod_disruption"]
  trust_notes: "AUTHORIZED/STAGING ONLY: Chaos Mesh needs powerful cluster permissions to inject faults; run only scoped staging experiments with RBAC, selectors, duration limits, and abort paths."
evidence:
  - id: "ev-001"
    claim: "Chaos Mesh is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/chaos-mesh/chaos-mesh"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Chaos Mesh documentation describes fault types, Helm installation, and Kubernetes custom-resource experiments."
    source_url: "https://chaos-mesh.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms chaos-mesh/chaos-mesh latest stable version 2.8.9 (accessed 2026-12-12)."
    source_url: https://github.com/chaos-mesh/chaos-mesh/releases/tag/v2.8.9
    source_tier: tier2_registry_advisory
    version_scope: "2.8.9"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:chaos-mesh: versions.tracked_majors (source: https://github.com/chaos-mesh/chaos-mesh/releases).'
    source_url: https://github.com/chaos-mesh/chaos-mesh/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Chaos Mesh version was not pinned in this entry; check GitHub releases/Helm charts before pinning."
  - "Supported Kubernetes versions/CRD upgrades constrain installs; verify per cluster."
spec:
  interface: "cli"
  install_methods: ["helm", "kubectl"]
  primary_workflows: ["chaos_experiment", "fault_injection", "scheduling"]
  config_files: ["Chaos CRs (NetworkChaos/PodChaos)", "values.yaml"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Chaos Mesh

## Overview
Chaos Mesh is an open-source chaos-engineering platform for Kubernetes. Operators install controllers into a cluster and declare experiments as custom resources — for example delaying or dropping network traffic, killing pods, injecting disk/IO errors, or skewing time — targeted by label selectors with durations and schedules, observable from a dashboard.

## When to use
- Kubernetes resilience testing of services under network/pod/disk faults in staging.
- Repeatable game-day experiments defined declaratively and reviewed like code.

## When to avoid
- Production clusters without strict scope, guardrails, and executive/stakeholder authorisation.
- Teams lacking observability to define steady-state hypotheses first.

## Installation and setup
Install into a test cluster with Helm (pin chart/app versions):

```bash
helm repo add chaos-mesh https://charts.chaos-mesh.org
helm install chaos-mesh chaos-mesh/chaos-mesh --namespace=chaos-testing
```

## Configuration and usage
Declare a bounded network-delay experiment:

```
apiVersion: chaos-mesh.org/v1alpha1
kind: NetworkChaos
metadata: {name: delay-test, namespace: chaos-testing}
spec:
  action: delay
  mode: one
  selector: {namespaces: [staging], labelSelectors: {app: checkout}}
  delay: {latency: 200ms, correlation: 25, jitter: 100ms}
  duration: 60s
```

Always scope selectors/duration, watch dashboards, and delete the CR to abort immediately.

## Limitations and trade-offs
- Cluster-privileged controllers are a large blast radius if RBAC/selectors are sloppy.
- Fault semantics vary by CNI/runtime; validate effects in your cluster before trusting results.

## Security and trust
- AUTHORIZED/STAGING ONLY: experiments are scoped, time-boxed, and abortable; never blanket-target namespaces.
- Controllers need elevated Kubernetes permissions; audit RBAC and separate chaos operators from app owners.

## Version notes
- Chaos Mesh releases track Kubernetes versions and CRD changes; read upgrade notes before chart upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Chaos Mesh is released on GitHub under the Apache-2.0 license. | https://github.com/chaos-mesh/chaos-mesh | 2026-12-11 |
| `ev-002` | Official Chaos Mesh documentation describes fault types, Helm installation, and Kubernetes custom-resource experiments. | https://chaos-mesh.org/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable Chaos Mesh version was not pinned in this entry; check GitHub releases/Helm charts before pinning. Supported Kubernetes versions/CRD upgrades constrain installs; verify per cluster.
