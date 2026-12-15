---
schema_version: "2.0.0"
id: tech:microsandbox
record_revision: 2
kind: developer_tool
name: Microsandbox
aliases: []
summary: "Local-first microVM runtime and CLI that runs untrusted AI-agent workloads in fast hardware-isolated VMs with OCI-image workflows."
primary_category: agent-ecosystem
subcategory: agent-sandboxes-evals
tags: [open-source, sandbox, cli-first, containers]
maintainer:
  name: Superrad Company
  type: company
  url: https://microsandbox.dev
external_ids:
  github_repo: superradcompany/microsandbox
links:
  official_site: https://microsandbox.dev
  documentation: https://docs.microsandbox.dev
  repository: https://github.com/superradcompany/microsandbox
  changelog: https://github.com/superradcompany/microsandbox/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache-2.0 licensed open-source runtime is free to run locally; any managed cloud offering is separate and was not pinned here."
  status: verified
platforms: [linux, macos, windows]
languages: ["Rust"]
software_status:
  state: active
  replaced_by: null
  note: "Open-source local microVM runtime from Superrad Company; managed-cloud terms were not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.8.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2026-03-20"
fit:
  use_when:
  - statement: Your agents execute untrusted code locally and need hardware-isolated microVMs rather than shared-kernel containers.
    evidence_ids: ["ev-002"]
  - statement: You want Docker-like image workflows (run, shell, volumes) with a kernel per sandbox on your own hardware.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: Your environment has no hardware virtualization available for microVMs.
    evidence_ids: ["ev-002"]
  - statement: You need a fully hosted sandbox service and cannot run any local runtime.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Per-sandbox kernels improve isolation over containers, at the cost of virtualization requirements and local resource use.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:firecracker
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both provide microVM isolation; Microsandbox is a packaged local-first runtime/CLI/SDK, Firecracker is the underlying microVM monitor you integrate yourself.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:docker"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Microsandbox runs OCI container images from Docker Hub with Docker-like workflows per its README; its isolation is microVM-based rather than the Docker engine, hence conditional."
  status: "conditional"
  evidence_ids: ["ev-004"]
- target_id: "tech:python"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Microsandbox offers a Python SDK installed with uv per the official README."
  status: "verified"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [local_virtualization_access, container_image_pull]
  trust_notes: "MicroVMs isolate untrusted workloads from the host, but images and guest code remain untrusted; keep secrets out of guests unless using its secret handling, and patch the runtime."
evidence:
- id: ev-001
  claim: superradcompany/microsandbox is licensed under Apache-2.0 and provides a local-first microVM runtime and library.
  source_url: https://github.com/superradcompany/microsandbox/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Microsandbox site and docs describe open-source microVM sandboxes for AI agents and untrusted code, run locally.
  source_url: https://docs.microsandbox.dev
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official superradcompany/microsandbox release v0.8.5 confirms latest stable version 0.8.5."
  source_url: "https://github.com/superradcompany/microsandbox/releases/tag/v0.8.5"
  source_tier: "tier1_official_primary"
  version_scope: "0.8.5"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Microsandbox README says it runs standard container images from Docker Hub, GHCR, or any OCI registry with Docker-like workflows."
  source_url: "https://github.com/superradcompany/microsandbox/blob/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: "current"
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official Microsandbox README SDK installation section shows the Python SDK installed with uv add microsandbox."
  source_url: "https://github.com/superradcompany/microsandbox/blob/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: "current"
  observed_at: "2026-12-15"
unknowns:
- Additional plan, pricing, and limit details were not pinned here.
spec:
  interface: cli
  install_methods: [curl_installer, homebrew, npm, uv_tool, cargo]
  primary_workflows: [run_untrusted_agent_code_in_microvm, sandbox_lifecycle_management, oci_image_execution]
  config_files: []
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: null
---

# Microsandbox

## Overview
Microsandbox is an open-source, local-first microVM runtime and CLI from Superrad Company. It runs untrusted workloads — AI agents, user code, plugins, and CI jobs — inside fast hardware-isolated microVMs with their own kernel, while keeping familiar OCI-image workflows such as run, shell, and volumes.

This record pins the local microsandbox runtime/CLI (also available as SDKs). Its optional managed cloud is separate and not priced or specified here.

## When to use
- Your agents execute untrusted code locally and need hardware-isolated microVMs rather than shared-kernel containers.
- You want Docker-like image workflows (run, shell, volumes) with a kernel per sandbox on your own hardware.

## When to avoid
- Your environment has no hardware virtualization available for microVMs.
- You need a fully hosted sandbox service and cannot run any local runtime.

## Installation and setup
Install the CLI with the official install script (or a package manager listed in the README), then run a first sandbox:

```bash
curl -fsSL https://install.microsandbox.dev | sh
```

## Configuration and usage
Run an OCI image in a microVM; agents can also drive sandboxes through its SDK, Agent Skills, or MCP server per official docs:

```text
msb run ubuntu
```

## Limitations and trade-offs
- Requires hardware virtualization on the host; nested or restricted CI environments may not support microVMs.
- Managed-cloud offering, pricing, and regional availability were not pinned here.

## Security and trust
- MicroVMs isolate untrusted workloads from the host, but images and guest code remain untrusted; keep secrets out of guests unless using its secret handling, and patch the runtime.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | superradcompany/microsandbox is licensed under Apache-2.0 and provides a | Official primary source | 2026-12-11 |
| `ev-002` | Official Microsandbox site and docs describe open-source microVM sandbox | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
