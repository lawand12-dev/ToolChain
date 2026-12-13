---
schema_version: "2.0.0"
id: "tech:krkn"
record_revision: 1
kind: "developer_tool"
name: "Krkn"
aliases: ["krkn-chaos"]
summary: "Krkn (formerly Kraken) is an open-source Kubernetes chaos-testing tool from the Red Hat ecosystem that injects pod/node/network/application faults from YAML scenarios."
primary_category: "quality-security"
subcategory: "chaos-engineering"
tags: ["open-source", "kubernetes", "containers", "observability", "distributed-systems", "local-first", "cli-first"]
maintainer:
  name: "Krkn contributors"
  type: "community"
  url: "https://krkn-chaos.github.io/krkn/"
external_ids:
  github_repo: "krkn-chaos/krkn"
links:
  official_site: "https://krkn-chaos.github.io/krkn/"
  documentation: null
  repository: "https://github.com/krkn-chaos/krkn"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/krkn-chaos/krkn/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source Kubernetes chaos tooling developed in the Red Hat/Krkn community ecosystem."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs chaos scenarios (pod/node/network faults, application actions) against OpenShift/Kubernetes clusters via container or kube-burner-adjacent workflows."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.3.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2022-08-24"
    - major: '2'
      status: unknown
      released_at: "2024-10-03"
    - major: '3'
      status: unknown
      released_at: "2025-01-31"
    - major: '4'
      status: unknown
      released_at: "2025-07-03"
    - major: '5'
      status: current
      released_at: "2026-02-02"
fit:
  use_when:
    - statement: "OpenShift/Kubernetes resilience testing where YAML scenarios and CI/game-day automation fit platform testing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Production clusters without authorisation, scoped service accounts, and an abort owner watching cluster health."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Scenario schema and supported fault actions move with releases; unpinned schemas break game days silently."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Krkn scenarios target Kubernetes/OpenShift clusters, pods, nodes, and networks."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:chaos-mesh"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Krkn YAML-scenario chaos runs with Chaos Mesh's Kubernetes CRD fault model."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:litmuschaos"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Krkn chaos scenarios with LitmusChaos experiments for Kubernetes resilience testing."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["kubernetes_api_access", "outbound_network", "target_system_access"]
  trust_notes: "AUTHORIZED/STAGING-FIRST ONLY: Krkn injects real cluster faults; scope scenarios, kubeconfig permissions, and abort owners before any run."
evidence:
  - id: "ev-001"
    claim: "Krkn is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/krkn-chaos/krkn"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Krkn documentation describes chaos scenarios, fault types, configuration, and Kubernetes/OpenShift execution."
    source_url: "https://krkn-chaos.github.io/krkn/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms krkn-chaos/krkn latest stable version 5.3.0 (accessed 2026-12-12)."
    source_url: https://github.com/krkn-chaos/krkn/releases/tag/v5.3.0
    source_tier: tier2_registry_advisory
    version_scope: "5.3.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:krkn: versions.tracked_majors (source: https://github.com/krkn-chaos/krkn/releases).'
    source_url: https://github.com/krkn-chaos/krkn/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable Krkn version was not pinned in this entry; check GitHub/container releases before pinning."
  - "OpenShift/Kubernetes version support and scenario schema change per release; verify for the pinned version."
spec:
  interface: "cli"
  install_methods: ["docker", "pip", "kubectl"]
  primary_workflows: ["chaos_experiment", "fault_injection", "kubernetes_chaos"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Krkn

## Overview
Krkn (formerly Kraken) is an open-source chaos-testing tool for Kubernetes/OpenShift, developed in the Red Hat ecosystem. Engineers describe scenarios in YAML — pod kills/deletes, node drain/shutdown, network impairment, application actions, and traffic shifting — and Krkn executes them against a scoped cluster (typically from a container with a service account/kubeconfig), reporting pass/fail against post-action checks.

## When to use
- OpenShift/Kubernetes resilience testing where YAML scenarios and CI/game-day automation fit platform testing.
- Operator/upgrade chaos validation (node drains, pod churn) on staging clusters before production rollout.

## When to avoid
- Production clusters without authorisation, scoped service accounts, and an abort owner watching cluster health.
- Non-Kubernetes host fault injection; ChaosBlade/Chaos Mesh fit host/bare-metal scopes better.

## Installation and setup
Run a pinned Krkn container (or Python install) against a staging cluster with scoped credentials:

```bash
# Pull/run the pinned Krkn image per the version's docs, with a scoped kubeconfig:
krkn --help
```

Use a dedicated, least-privilege service account confined to the test namespace/cluster scope.

Air-gapped clusters need pre-pulled images and offline scenario assets; verify image digests before promotion to any internal registry.

## Configuration and usage
A bounded scenario skeleton (fields per your pinned version's schema):

```yaml
# scenario.yaml (staging cluster only)
chaos_scenarios:
  - pod_scenarios:
      - actions:
          - action: kill
            namespace: staging-app
            label_selector: "app=checkout"
            count: 1
```

```bash
krkn scenario.yaml   # confirm scope, then watch health checks until recovery
```

Record hypotheses, steady-state checks (synthetic probes, error budgets), scenario versions, and abort steps; expand from staging namespaces toward production only with explicit sign-off.

## Limitations and trade-offs
- Scenario schema and supported fault actions move with releases; unpinned schemas break game days silently.
- Kubeconfig/service-account power is the blast radius: over-privileged runners turn experiments into cluster-admin tools.

## Security and trust
- AUTHORIZED/STAGING-FIRST ONLY: define scope, guardrails, duration caps, and abort paths before every run.
- Protect kubeconfigs/tokens and Krkn runner credentials like cluster-admin secrets; rotate per engagement.

## Version notes
- Krkn releases track Kubernetes/OpenShift versions and scenario schemas; pin image, schema, and cluster versions together and rehearse in staging after upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Krkn is released on GitHub under the Apache-2.0 license. | https://github.com/krkn-chaos/krkn | 2026-12-11 |
| `ev-002` | Official Krkn documentation describes chaos scenarios, fault types, configuration, and Kubernetes/OpenShift execution. | https://krkn-chaos.github.io/krkn/ | 2026-12-11 |

**Unknowns:** Exact latest stable Krkn version was not pinned in this entry; check GitHub/container releases before pinning. OpenShift/Kubernetes version support and scenario schema change per release; verify for the pinned version.
