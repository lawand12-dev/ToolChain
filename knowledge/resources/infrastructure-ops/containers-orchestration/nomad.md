---
schema_version: "2.0.0"
id: "tech:nomad"
record_revision: 2
kind: "runtime_toolchain"
name: "HashiCorp Nomad"
aliases: []
summary: "HashiCorp workload orchestrator scheduling containerised, VM, and binary batch or long-running jobs across a cluster of servers via HCL job specs."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["self-hosted", "containers", "cli-first", "workflows"]
maintainer:
  name: "HashiCorp (IBM)"
  type: "company"
  url: "https://www.hashicorp.com"
external_ids:
  github_repo: "hashicorp/nomad"
links:
  official_site: "https://www.nomadproject.io"
  documentation: "https://developer.hashicorp.com/nomad/docs"
  repository: "https://github.com/hashicorp/nomad"
  changelog: "https://github.com/hashicorp/nomad/releases"
  pricing: null
  security_advisories: "https://github.com/hashicorp/nomad/security/advisories"
license:
  spdx: "BUSL-1.1"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Source-available under BUSL-1.1 with an Additional Use Grant; HCP Nomad and Enterprise features are commercial."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "HCL"]
software_status:
  state: "active"
  replaced_by: null
  note: "Nomad is a cluster scheduler (not a Kubernetes distribution); since the 1.6 era its license is BUSL-1.1, not MPL-2.0."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.1.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-08-22'
      eol_at: '2021-11-15'
    - major: '1'
      status: eol
      released_at: '2020-12-08'
      snapshot_path: "knowledge/versions/tech-nomad/1.md"
      migration_url: "https://endoflife.date/api/v1/products/nomad/releases/0.12"
      eol_at: '2026-10-31'
    - major: '2'
      status: current
      released_at: '2026-04-21'
fit:
  use_when:
    - statement: "You need a simpler multi-harness scheduler for containers, binaries, and batch jobs across on-prem or cloud hosts, integrated with Consul/Vault."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your platform standard is Kubernetes APIs/GitOps/Helm ecosystem, or your licence policy requires OSI-approved scheduling software."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Single-binary multi-workload scheduling and HashiCorp integration, traded against BUSL-1.1 terms and a smaller ecosystem than Kubernetes."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Nomad's Docker task driver schedules OCI containers as first-class workloads."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:hashicorp-vault"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Nomad templates and job secrets integrate with Vault for dynamic credentials and certificates."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:consul"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Integrate Nomad with Consul for service discovery, alongside Vault and Terraform in the HashiCorp ecosystem."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cluster_rpc_network", "container_runtime_access"]
  trust_notes: "Nomad servers/clients form a trusted cluster: secure RPC/TLS, scope ACL tokens per job namespace, and treat job specs (which can run arbitrary tasks) as privileged code."
evidence:
  - id: "ev-001"
    claim: "The hashicorp/nomad repository publishes Nomad under the Business Source License 1.1 (BUSL-1.1) with an Additional Use Grant."
    source_url: "https://github.com/hashicorp/nomad/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "1.6+"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Nomad documentation covers job specification, drivers, networking, scaling, and cluster operations."
    source_url: "https://developer.hashicorp.com/nomad/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official hashicorp/nomad release v2.1.1 confirms latest stable version 2.1.1."
    source_url: "https://github.com/hashicorp/nomad/releases/tag/v2.1.1"
    source_tier: "tier1_official_primary"
    version_scope: "2.1.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official hashicorp/nomad releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/hashicorp/nomad/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official hashicorp/nomad releases page lists versioned releases with publication dates."
    source_url: "https://github.com/hashicorp/nomad/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Nomad README states Nomad integrates seamlessly with Terraform, Consul, Vault for provisioning, service discovery, and secrets management."
    source_url: "https://raw.githubusercontent.com/hashicorp/nomad/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Whether a specific embedded/hosted use falls outside the BUSL Additional Use Grant requires legal review of the exact LICENSE text."
  - "Latest stable Nomad release number is not pinned in this entry; check hashicorp/nomad releases."
spec:
  role: "runtime"
  target_languages: ["HCL (job specifications)"]
  install_methods: ["binary_release", "homebrew", "docker image hashicorp/nomad"]
---

# HashiCorp Nomad

## Overview
HashiCorp Nomad is a workload orchestrator that schedules long-running services and batch jobs — Docker containers, raw executables, and other drivers — across a fleet of agents from a small set of servers with Raft consensus. Jobs are declared in HCL, support integrations with Consul (discovery/health) and Vault (secrets), and scale without a Kubernetes control plane. Since 1.6 the source license is BUSL-1.1.

## When to use
- You need a simpler multi-harness scheduler for containers, binaries, and batch jobs across on-prem or cloud hosts, integrated with Consul/Vault.

## When to avoid
- Your platform standard is Kubernetes APIs/GitOps/Helm ecosystem, or your licence policy requires OSI-approved scheduling software.

## Installation and setup
Production installs use the binary release or packages with a real server/client `nomad.hcl` config; `-dev` is a single-node evaluation mode only.

```bash
brew install nomad
nomad version
nomad agent -dev
```

## Configuration and usage
Declare a job in HCL, validate it, then run it — hosts must have the Docker driver available for container tasks:

```yaml
job "example" {
  datacenters = ["dc1"]
  group "cache" {
    task "redis" {
      driver = "docker"
      config { image = "redis:7" }
    }
  }
}
```

## Limitations and trade-offs
- Kubernetes-native tooling (Helm charts, operators, service-mesh ecosystems) does not apply; teams re-platform when adopting Nomad.
- BUSL-1.1 prohibits competitive hosted/embedded offerings; confirm the Additional Use Grant for your use.

## Security and trust
- Enable ACLs and TLS between servers/clients and issue tightly scoped tokens per job; a Nomad token that can submit jobs is effectively remote code execution.
- Review job specs like code: task drivers can mount host paths and run privileged containers.

## Version notes
- Nomad follows semver on the 1.x line under BUSL-1.1; the exact latest stable release is not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The hashicorp/nomad repository publishes Nomad under the Business Source License 1.1 (BUSL-1.1) with an Additional Use Grant. | github.com | 2026-12-11 |
| `ev-002` | Official Nomad documentation covers job specification, drivers, networking, scaling, and cluster operations. | developer.hashicorp.com | 2026-12-11 |

**Unknowns:** Whether a specific embedded/hosted use falls outside the BUSL Additional Use Grant requires legal review of the exact LICENSE text.
Latest stable Nomad release number is not pinned in this entry; check hashicorp/nomad releases.
