---
schema_version: "2.0.0"
id: "tech:litmuschaos"
record_revision: 2
kind: "developer_tool"
name: "LitmusChaos"
aliases: ["litmus-chaos"]
summary: "LitmusChaos is an open-source Kubernetes-native chaos-engineering framework that runs declarative chaos experiments/workflows against applications and infrastructure."
primary_category: "quality-security"
subcategory: "chaos-engineering"
tags: ["open-source", "kubernetes", "observability", "distributed-systems", "containers", "workflows", "self-hosted"]
maintainer:
  name: "LitmusChaos Contributors"
  type: "community"
  url: "https://litmuschaos.io"
external_ids:
  github_repo: "litmuschaos/litmus"
links:
  official_site: "https://litmuschaos.io"
  documentation: "https://docs.litmuschaos.io/docs/introduction/"
  repository: "https://github.com/litmuschaos/litmus"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/litmuschaos/litmus/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source Kubernetes chaos framework."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
languages: ["Go", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Install via Helm/Kubectl or OperatorHub; experiments are ChaosEngine/ChaosExperiment CRs with probes/verdicts."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.33.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-09-13'
    - major: '1'
      status: eol
      released_at: '2020-01-14'
      snapshot_path: "knowledge/versions/tech-litmuschaos/1.md"
      migration_url: "https://api.github.com/repos/litmuschaos/litmus/releases?per_page=100&page=1"
    - major: '2'
      status: unknown
      released_at: '2021-08-11'
    - major: '3'
      status: current
      released_at: '2023-10-04'
fit:
  use_when:
    - statement: "A Kubernetes platform team wants declarative, probe-verified chaos experiments integrated into CI/game-days on staging clusters."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Non-Kubernetes systems, or production fault injection without authorisation, guardrails, and steady-state probes."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Experiment library plus probe verdicts and workflows, balanced against operator complexity and privileged cluster access."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:chaos-mesh"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare LitmusChaos probe-verified experiments with Chaos Mesh fault CRDs."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "LitmusChaos runs chaos experiments against Kubernetes applications via operators."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:krkn"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare LitmusChaos probe-verified ChaosEngine experiments with Krkn's Kubernetes/OpenShift chaos scenarios."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["kubernetes_cluster_admin", "pod_disruption"]
  trust_notes: "AUTHORIZED/STAGING ONLY: LitmusChaos injects faults/non-mutating probes in clusters; run only scoped staging experiments with limits, verdict probes, and abort procedures."
evidence:
  - id: "ev-001"
    claim: "LitmusChaos is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/litmuschaos/litmus"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official LitmusChaos documentation describes installing the platform and running ChaosEngine experiments with probes."
    source_url: "https://docs.litmuschaos.io/docs/introduction/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms litmuschaos/litmus latest stable version 3.33.0 (accessed 2026-12-12)."
    source_url: https://github.com/litmuschaos/litmus/releases/tag/3.33.0
    source_tier: tier2_registry_advisory
    version_scope: "3.33.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:litmuschaos: versions.tracked_majors (source: https://github.com/litmuschaos/litmus/releases).'
    source_url: https://github.com/litmuschaos/litmus/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/litmuschaos/litmus/releases?per_page=100&page=1). github releases litmuschaos/litmus: major 0 last tag 0.9.0 published 2019-12-13; major 2 firs…'
    source_url: https://api.github.com/repos/litmuschaos/litmus/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable LitmusChaos version was not pinned in this entry; check GitHub releases/charts before pinning."
  - "Experiment library compatibility varies by Kubernetes/operator version; verify per cluster."
spec:
  interface: "cli"
  install_methods: ["helm", "kubectl"]
  primary_workflows: ["chaos_experiment", "fault_injection", "probe_verification"]
  config_files: ["ChaosEngine/ChaosExperiment CRs", "values.yaml"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# LitmusChaos

## Overview
LitmusChaos is an open-source chaos-engineering framework for Kubernetes. Experiments are declared as custom resources (ChaosEngine/ChaosExperiment) that inject faults such as pod deletion, network latency, or resource stress into a target application, while probes verify steady-state HTTP/commands and record pass/fail verdicts suitable for CI and game-days.

## When to use
- Repeatable Kubernetes chaos experiments with probe-based verdicts in staging pipelines.
- Platform teams sharing a chaos experiment library across services.

## When to avoid
- Production experiments without explicit authorisation, blast-radius limits, and abort paths.
- Non-Kubernetes estates or teams without observability/probes defined.

## Installation and setup
Install LitmusChaos into a test cluster (pin versions):

```bash
kubectl create ns litmus
helm repo add litmuschaos https://litmuschaos.github.io/litmus-helm/
helm install litmuschaos litmuschaos/litmuschaos --namespace=litmus
```

## Configuration and usage
Attach a ChaosEngine to a staging app with probes (abbreviated):

```
apiVersion: litmuschaos.io/v1alpha1
kind: ChaosEngine
metadata: {name: checkout-chaos, namespace: staging}
spec:
  appinfo: {apptype: deployment, applabel: app=checkout}
  chaosServiceAccount: litmus-admin
  experiments: [{name: pod-delete}]
  # probes verify steady-state before/after fault window
```

Start scoped to staging namespaces with short durations; stop/abort via ChaosEngine status if probes fail unexpectedly.

## Limitations and trade-offs
- Operator/RBAC footprint is significant; mis-scoped service accounts widen blast radius.
- Probe design determines signal quality — weak probes produce meaningless verdicts.

## Security and trust
- AUTHORIZED/STAGING ONLY: scope experiments by namespace/labels/duration and require approvals.
- Chaos service accounts are privileged; audit them like cluster-admin credentials.

## Version notes
- LitmusChaos releases evolve CRDs/experiment APIs; read upgrade notes and validate experiments after operator upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LitmusChaos is released on GitHub under the Apache-2.0 license. | https://github.com/litmuschaos/litmus | 2026-12-11 |
| `ev-002` | Official LitmusChaos documentation describes installing the platform and running ChaosEngine experiments with probes. | https://docs.litmuschaos.io/docs/introduction/ | 2026-12-11 |

**Unknowns:** Exact latest stable LitmusChaos version was not pinned in this entry; check GitHub releases/charts before pinning. Experiment library compatibility varies by Kubernetes/operator version; verify per cluster.
