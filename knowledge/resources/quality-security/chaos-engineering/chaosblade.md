---
schema_version: "2.0.0"
id: "tech:chaosblade"
record_revision: 1
kind: "developer_tool"
name: "ChaosBlade"
aliases: ["chaosblade-io"]
summary: "ChaosBlade is Alibaba's open-source chaos-engineering tool that injects host, container, and Kubernetes faults (CPU, memory, network, process) via a CLI and operator agents."
primary_category: "quality-security"
subcategory: "chaos-engineering"
tags: ["open-source", "observability", "distributed-systems", "containers", "kubernetes", "local-first", "cli-first"]
maintainer:
  name: "ChaosBlade contributors"
  type: "community"
  url: "https://chaosblade.io"
external_ids:
  github_repo: "chaosblade-io/chaosblade"
links:
  official_site: "https://chaosblade.io"
  documentation: "https://chaosblade.io/docs/"
  repository: "https://github.com/chaosblade-io/chaosblade"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/chaosblade-io/chaosblade/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source fault-injection tooling from the ChaosBlade project (originated at Alibaba)."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "CLI creates/destroys experiments (resource, network, disk, process, script faults) with host agents or Kubernetes operator/YAML support."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.8.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2019-03-27"
    - major: '1'
      status: current
      released_at: "2021-03-19"
fit:
  use_when:
    - statement: "Staging/game-day fault injection on hosts, containers, and Kubernetes where YAML/CLI-driven experiments fit existing runbooks."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Production experiments without authorisation, steady-state checks, TTLs, and an abort owner watching dashboards."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Agents/operators are privileged fault injectors; RBAC, namespace scope, and credential hygiene are security-critical."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:chaos-mesh"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare ChaosBlade CLI/host fault injection with Chaos Mesh's Kubernetes-native CRD experiments."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:litmuschaos"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare ChaosBlade with LitmusChaos workflows for Kubernetes chaos experiments."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ChaosBlade's Kubernetes support targets pods/namespaces through kubectl/operator-managed faults."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["host_agent_install", "outbound_network", "target_system_access"]
  trust_notes: "AUTHORIZED/STAGING-FIRST ONLY: ChaosBlade injects real faults; scope experiments, TTLs, abort paths, and owners before any run."
evidence:
  - id: "ev-001"
    claim: "ChaosBlade is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/chaosblade-io/chaosblade"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official ChaosBlade documentation describes fault types, CLI/operator workflows, and scenario execution."
    source_url: "https://chaosblade.io/docs/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 1.8.2 confirmed via Official chaosblade-io/chaosblade GitHub tags: highest mainline version tag is v1.8.2 (v1.8.1, v1.8.0...). The GitHub 'latest' release shown by /releases/latest is the separate blade-ai subproject tag…"
    source_url: https://github.com/chaosblade-io/chaosblade/releases/tag/v1.8.2
    source_tier: tier1_official_primary
    version_scope: "1.8.2"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:chaosblade: versions.tracked_majors (source: https://github.com/chaosblade-io/chaosblade/releases).'
    source_url: https://github.com/chaosblade-io/chaosblade/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact latest stable ChaosBlade version was not pinned in this entry; check GitHub releases before pinning."
  - "Supported Kubernetes versions and fault/operator capabilities vary by release; verify for the pinned version."
spec:
  interface: "cli"
  install_methods: ["binary_release", "shell_installer"]
  primary_workflows: ["fault_injection", "chaos_experiment", "chaos_drill"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# ChaosBlade

## Overview
ChaosBlade is an open-source chaos-engineering tool originated at Alibaba. A CLI (with agent/operator components on hosts or in Kubernetes) creates fault-injection experiments — CPU/memory pressure, network delay/loss, disk I/O, process kill/stop, and custom scripts — against scoped targets for an explicit duration, and destroys them on completion or abort, with YAML scenario support for reusable drills.

## When to use
- Staging/game-day fault injection on hosts, containers, and Kubernetes where YAML/CLI-driven experiments fit existing runbooks.
- Resilience drills for libraries/services needing CPU/network/process faults without a managed SaaS control plane.

## When to avoid
- Production experiments without authorisation, steady-state checks, TTLs, and an abort owner watching dashboards.
- Teams requiring a Kubernetes-native CRD/control-plane model (Chaos Mesh) or a managed SaaS platform (Gremlin).

## Installation and setup
Install a pinned ChaosBlade release and verify the CLI:

```bash
# Download the pinned release for your OS from GitHub releases, then:
blade --version
```

Never install agents or create experiments on production until scope/guardrails are approved.

Kubernetes deployments follow the operator/YAML path in the pinned version's docs rather than ad-hoc host installs.

## Configuration and usage
A bounded staging experiment pattern (values per your pinned version's docs):

```bash
blade create cpu fullload --cpu-percent 50 --duration 120 --timeout 180
blade status
blade destroy <experiment-uid>
```

Record the hypothesis, steady-state checks, duration cap, and abort command in the game-day plan; always verify `blade destroy` ran and target metrics recovered before widening scope.

## Limitations and trade-offs
- Agents/operators are privileged fault injectors; RBAC, namespace scope, and credential hygiene are security-critical.
- Fault semantics differ by scope (host vs container vs Kubernetes); validate each fault type in staging first.

## Security and trust
- AUTHORIZED/STAGING-FIRST ONLY: define steady-state hypotheses, TTLs, and abort paths before every experiment.
- Protect ChaosBlade credentials/agents like production admin access; custom script faults execute shell code by design.

## Version notes
- ChaosBlade releases add fault types and operator changes; pin CLI/agent versions per environment and re-validate scenarios in staging after upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ChaosBlade is released on GitHub under the Apache-2.0 license. | https://github.com/chaosblade-io/chaosblade | 2026-12-11 |
| `ev-002` | Official ChaosBlade documentation describes fault types, CLI/operator workflows, and scenario execution. | https://chaosblade.io/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable ChaosBlade version was not pinned in this entry; check GitHub releases before pinning. Supported Kubernetes versions and fault/operator capabilities vary by release; verify for the pinned version.
