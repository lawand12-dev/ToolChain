---
schema_version: "2.0.0"
id: "tech:gvisor"
record_revision: 3
kind: "developer_tool"
name: "gVisor"
aliases: ["runsc", "GKE Sandbox runtime"]
summary: "Apache-2.0 application kernel by Google that implements the OCI runtime spec (runsc) and sandboxes containers by intercepting syscalls, giving VM-like isolation without a hypervisor."
primary_category: "agent-ecosystem"
subcategory: "agent-sandboxes-evals"
tags: ["open-source", "sandbox", "containers", "security", "kubernetes", "go", "cli-first"]
maintainer:
  name: "Google"
  type: "company"
  url: "https://gvisor.dev"
external_ids:
  github_repo: "google/gvisor"
  pypi_package: "gvisor"
  context7_id: "/google/gvisor"
links:
  official_site: "https://gvisor.dev"
  documentation: "https://gvisor.dev/docs/"
  repository: "https://github.com/google/gvisor"
  changelog: "https://github.com/google/gvisor/releases"
  security_advisories: "https://github.com/google/gvisor/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source runtime; managed offerings such as GKE Sandbox are billed by the cloud provider separately."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with weekly dated releases; release-20261207.3 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: "date_based"
  latest_stable: "20261207.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2026-07-13"
    - major: '2026'
      status: current
      released_at: "2026-10-08"
fit:
  use_when:
    - statement: "You run untrusted agent-generated code in containers and need kernel-level isolation stronger than runc namespaces alone."
      evidence_ids: ["ev-002", "ev-003"]
    - statement: "You already run Docker or Kubernetes and can adopt the OCI runsc runtime or a RuntimeClass without changing container images."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your workload needs full Linux syscall compatibility or specific kernel features gVisor does not yet implement."
      evidence_ids: ["ev-002"]
    - statement: "You need bare-metal performance for known-trusted code and cannot accept Sentry syscall-interposition overhead."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Defense-in-depth isolation with VM-like performance, traded against a user-space kernel that lags the real Linux API surface."
      evidence_ids: ["ev-003"]
relationships:
  - target_id: "tech:firecracker"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both isolate untrusted code strongly; Firecracker uses hardware virtualization microVMs while gVisor interposes syscalls in a userspace Sentry kernel."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "runsc implements the OCI Runtime Spec, so Docker and containerd can launch existing OCI bundles under gVisor unchanged."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "gVisor provides a standard Kubernetes RuntimeClass (as in GKE Sandbox) so sandboxed pods run without custom VM images."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:e2b"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both sandbox untrusted agent code; E2B is a hosted Firecracker cloud, gVisor is a self-hosted OCI runtime you operate."
    status: "verified"
    evidence_ids: ["ev-003"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: 7.2
  permissions_required: ["host_write", "outbound_network"]
  trust_notes: "runsc is a privileged runtime component; install pinned dated releases, restrict who can register runtimes, and still apply seccomp and resource limits inside the sandbox."
evidence:
  - id: "ev-001"
    claim: "gVisor release-20261207.3 is published on GitHub by Google under the Apache-2.0 license."
    source_url: "https://github.com/google/gvisor/releases/tag/release-20261207.3"
    source_tier: "tier1_official_primary"
    version_scope: "20261207.3"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official docs define runsc as the OCI runtime entrypoint and describe integrating gVisor with Docker and Kubernetes tooling."
    source_url: "https://gvisor.dev/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "20261207.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official site describes gVisor as the sandbox kernel for agents implementing the OCI Runtime Spec as a standard Kubernetes RuntimeClass with defense-in-depth syscall interception."
    source_url: "https://gvisor.dev/"
    source_tier: "tier1_official_primary"
    version_scope: "20261207.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub releases page for google/gvisor lists the weekly dated release stream including release-20261207.3."
    source_url: "https://github.com/google/gvisor/releases"
    source_tier: "tier1_official_primary"
    version_scope: "20261207.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official google/gvisor GitHub release release-20261207.3 confirms latest stable version 20261207.3 (accessed 2026-12-15)."
    source_url: "https://github.com/google/gvisor/releases/tag/release-20261207.3"
    source_tier: "tier1_official_primary"
    version_scope: "20261207.3"
    observed_at: "2026-12-15"
unknowns:
  - "Exact syscall and kernel-feature compatibility gaps for a specific workload should be checked against the release notes of the pinned dated release before rollout."
spec:
  interface: "daemon"
  install_methods: ["binary_release", "docker", "kubernetes_runtimeclass"]
  primary_workflows: ["sandboxed_code_execution", "agent_code_sandboxing", "untrusted_workload_isolation"]
  config_files: ["/etc/containerd/config.toml", "runsc runtime registration"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# gVisor

## Overview
gVisor is Google's Apache-2.0 sandboxing technology: an application kernel that implements the Linux API in user space (the Sentry) and provides an OCI runtime named `runsc`. Instead of trusting container namespaces, every application syscall is intercepted, limiting the host kernel surface exposed to untrusted code while still running unmodified OCI images. Google markets it as "the sandbox kernel for agents," and it ships as the runtime behind GKE Sandbox via a standard Kubernetes `RuntimeClass`.

## When to use
- Executing model-generated or user-submitted code (agent sandboxes, eval harnesses, online judges) in containers on your own hosts.
- Kubernetes clusters needing stronger pod isolation via `RuntimeClass: gvisor` without custom VM images or hypervisor bridges.
- Docker/containerd hosts where an OCI runtime swap is acceptable downtime-wise.

## When to avoid
- Workloads depending on unimplemented syscalls, io_uring edge cases, or exotic kernel features gVisor has not caught up with.
- Trusted first-party services where runc isolation suffices and raw performance matters more than defense-in-depth.

## Installation and setup
Install the pinned dated `runsc` release binary:

```bash
curl -fsSL https://storage.googleapis.com/gvisor/releases/release/20261207.3/runsc -o runsc
chmod +x runsc
sudo mv runsc /usr/local/bin/
runsc --version
```

## Configuration and usage
Register the runtime with containerd so existing images run sandboxed:

```bash
sudo mkdir -p /etc/containerd
containerd config default | sudo tee /etc/containerd/config.toml >/dev/null
# add under [plugins."io.containerd.runc.v2".runtimes]:
#   [plugins."io.containerd.runc.v2".runtimes.runsc]
#     runtime_type = "io.containerd.runsc.v1"
sudo systemctl restart containerd
docker run --runtime=runsc --rm hello-world
```

On Kubernetes, request isolation per-pod with `runtimeClassName: gvisor` instead of changing images.

## Limitations and trade-offs
- The Sentry is a reimplementation of the Linux API; compatibility gaps appear in rarely used syscalls and some networking paths.
- Syscall interposition costs CPU versus native runc, though Google positions performance as VM-like without virtualization overhead.
- Operationally it is a privileged runtime to patch and pin like a kernel component, not a library upgrade.

## Security and trust
- Defense-in-depth comes from interposing syscalls while the Sentry itself is isolated from the host; keep both layers (also apply seccomp profiles and resource quotas inside).
- Install only pinned dated releases from the official bucket and verify host runtime registration privileges.
- Sandbox networking still needs egress controls; gVisor isolates the kernel, not your network policy.

## Version notes
- `release-20261207.3` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0); gVisor cuts weekly dated releases.
- Pin the full dated tag (for example `20261207.3`) in deployment manifests; `latest` tracks a moving target.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `release-20261207.3` and `Apache-2.0` license | GitHub release | 2026-12-11 |
| `ev-002` | runsc OCI runtime, Docker/Kubernetes integration | gvisor.dev/docs | 2026-12-11 |
| `ev-003` | Sandbox kernel for agents, RuntimeClass, defense-in-depth | gvisor.dev | 2026-12-11 |
| `ev-004` | Dated release stream | GitHub releases | 2026-12-11 |

**Unknowns:** Syscall/kernel-feature compatibility for a specific workload should be checked against the pinned release notes before rollout.
