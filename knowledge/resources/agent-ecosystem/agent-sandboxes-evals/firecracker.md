---
schema_version: "2.0.0"
id: "tech:firecracker"
record_revision: 3
kind: "developer_tool"
name: "Firecracker"
aliases: ["Firecracker VMM", "firecracker-microvm"]
summary: "Apache-2.0 lightweight virtual machine monitor from AWS that boots hardware-isolated microVMs in ~125ms for running untrusted code and multi-tenant workloads."
primary_category: "agent-ecosystem"
subcategory: "agent-sandboxes-evals"
tags: ["open-source", "sandbox", "security", "rust", "containers"]
maintainer:
  name: "Amazon Web Services (Firecracker Contributors)"
  type: "company"
  url: "https://firecracker-microvm.github.io"
external_ids:
  github_repo: "firecracker-microvm/firecracker"
  context7_id: "/firecracker-microvm/firecracker"
links:
  official_site: "https://firecracker-microvm.github.io"
  documentation: "https://github.com/firecracker-microvm/firecracker/blob/main/README.md"
  repository: "https://github.com/firecracker-microvm/firecracker"
  changelog: "https://github.com/firecracker-microvm/firecracker/releases"
  security_advisories: "https://github.com/firecracker-microvm/firecracker/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source VMM; you pay only for the hosts (bare metal or KVM-capable cloud instances) you run microVMs on."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained by AWS and contributors (foundation of Lambda/Fargate isolation); v1.18.0 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.18.0"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You execute untrusted or AI-generated code for many tenants and need hardware/KVM isolation stronger than shared-kernel containers."
      evidence_ids: ["ev-002"]
    - statement: "You are building a sandbox platform (agent evals, code runners) and need fast microVM boot with minimal device-model attack surface."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You only run trusted first-party code where Docker containers or serverless functions are simpler and cheaper."
      evidence_ids: ["ev-002"]
    - statement: "Your hosts lack KVM support (nested virtualization unavailable) or you need Windows guests / GPU passthrough microVMs."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Kernel-level isolation per workload costs host KVM capacity and guest-image management versus container-only density."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:e2b"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: ">=1.0"
    conditions: "E2B sandboxes run on Firecracker microVMs; Firecracker is the underlying VMM layer beneath such sandbox services."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:rust"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Firecracker is implemented in Rust and built with the Rust toolchain for release binaries."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:docker"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Firecracker microVMs provide lightweight virtual-machine isolation as an alternative to container runtime isolation."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: 7.1
  permissions_required: ["kvm_device_access", "filesystem_read_write", "network_configuration"]
  trust_notes: "The VMM API socket must be root-only; guest kernels/images are your responsibility — patch them like any host OS and never expose the API socket to tenants."
evidence:
  - id: "ev-001"
    claim: "Firecracker v1.18.0 is published on GitHub under Apache-2.0."
    source_url: "https://github.com/firecracker-microvm/firecracker/releases/tag/v1.18.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.18.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Firecracker documentation describes the minimal device model, KVM-based microVMs, jailer sandboxing, and the HTTP API over a Unix socket."
    source_url: "https://firecracker-microvm.github.io"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Firecracker lists versioned releases and changes."
    source_url: "https://github.com/firecracker-microvm/firecracker/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for Firecracker contains source code, README, and project documentation."
    source_url: "https://github.com/firecracker-microvm/firecracker"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Guest kernel/rootfs pairing for v1.18.0 (kernel config and rootfs build) should be taken from that release's assets and getting-started guide."
spec:
  interface: "daemon"
  install_methods: ["binary_release", "cargo"]
  primary_workflows: ["microvm_execution", "code_sandboxing", "tenant_isolation"]
  config_files: ["/tmp/firecracker.socket"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Firecracker

## Overview
Firecracker is AWS's Apache-2.0 lightweight virtual machine monitor (VMM) written in Rust. It boots Linux microVMs with a deliberately minimal emulated device set (virtio net/block, keyboard-less serial console), giving each workload its own kernel inside a ~125 ms boot, with a small trusted-computing-base attack surface. It is the isolation technology behind AWS Lambda and Fargate, and the layer independent sandbox services such as E2B build on — the natural primitive when agent-generated code must never share a kernel with your host or other tenants.

## When to use
- Building a code-execution sandbox or agent-eval platform that runs untrusted AI-generated code at multi-tenant scale.
- Workloads needing stronger isolation than containers (each tenant gets a real guest kernel) without full-VM console overhead.
- Serverless-style platforms needing sub-second cold starts.

## When to avoid
- Trusted internal code where Docker/containers or plain serverless functions suffice.
- Hosts without KVM (including many shared CI runners) or fleets needing Windows guests.

## Installation and setup
Download the pinned release binary for your architecture from the GitHub release:

```bash
curl -L https://github.com/firecracker-microvm/firecracker/releases/download/v1.18.0/firecracker-v1.18.0-x86_64.tgz | tar -xz
sudo ./firecracker-v1.18.0-x86_64/firecracker --api-sock /tmp/firecracker.socket
```

Verify the daemon answers on its API socket before configuring a VM:

```bash
curl --unix-socket /tmp/firecracker.socket http://localhost/version
```

## Configuration and usage
Configure drives, network, and the boot source over the HTTP API, then start the instance:

```bash
# 1 vCPU / 128 MiB machine configuration
curl --unix-socket /tmp/firecracker.socket -X PUT http://localhost/machine-config \
  -H 'Content-Type: application/json' \
  -d '{"vcpu_count": 1, "mem_size_mib": 128}'

# Boot source: your guest kernel + rootfs drive
curl --unix-socket /tmp/firecracker.socket -X PUT http://localhost/boot-source \
  -H 'Content-Type: application/json' \
  -d '{"kernel_image_path": "/var/lib/firecracker/my-kernel", "boot_args": "console=ttyS0 reboot=k panic=1 pci=off"}'

curl --unix-socket /tmp/firecracker.socket -X PUT http://localhost/actions \
  -H 'Content-Type: application/json' \
  -d '{"action_type": "InstanceStart"}'
```

Wrap the VMM with the `jailer` supervisor (chroot + cgroups + dropped privileges) in production, following the official getting-started guide.

## Limitations and trade-offs
- You own the whole guest stack: kernel builds, rootfs images, networking (tap devices), and snapshot management.
- x86_64 and AArch64 Linux guests only; no Windows guests, no GPU passthrough story.
- Density is lower than containers: each microVM carries a guest kernel's memory overhead.

## Security and trust
- Keep the API socket directory mode `0700` owned by a dedicated user; anyone who can reach the socket controls the VM.
- Patch guest kernels/rootfs images like production hosts; a stale guest is still an attack surface.
- Prefer the jailer and seccomp profiles from the release; do not run the VMM as root without supervision.

## Version notes
- `v1.18.0` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0).
- Kernel/rootfs compatibility is pinned per Firecracker release; use the assets and versions from the same release page.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.18.0` and `Apache-2.0` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Minimal device model, KVM microVMs, API socket, jailer | firecracker-microvm.github.io | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Exact guest kernel/rootfs pairing bundled with v1.18.0 should be taken from that release's assets.
