---
schema_version: "2.0.0"
id: "tech:orbstack"
record_revision: 2
kind: "developer_tool"
name: "OrbStack"
aliases: []
summary: "Fast container and Linux VM runtime for macOS (and Windows) replacing Docker Desktop with a lightweight virtualization layer, Docker-compatible engine, and optional built-in Kubernetes."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["containers", "kubernetes", "cli-first", "local-first", "cross-platform"]
maintainer:
  name: "OrbStack"
  type: "company"
  url: "https://orbstack.dev"
links:
  official_site: "https://orbstack.dev"
  documentation: "https://docs.orbstack.dev/"
  repository: null
  changelog: null
  pricing: "https://orbstack.dev/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary desktop runtime with free personal-use terms and paid commercial licensing; exact current terms/prices belong on official OrbStack pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Always free for personal, non-commercial use; run containers and Linux machines; community support.
    - name: Pro
      price_usd_month: 8
      summary: $8 per user per month; business and commercial use; Debug Shell for container debugging, priority support, and batch organization purchases.
    - name: Enterprise
      price_usd_month: null
      summary: Companies with advanced needs; pricing not shown, contact sales; includes SAML SSO and invoice and PO payments.
platforms: ["macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: "Proprietary desktop app with rolling updates; engine/Kubernetes components version with the app and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.2.5"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You develop containers on macOS/Windows and want a fast, lightweight Docker Desktop alternative with Linux VMs, file sharing, and optional local Kubernetes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are on Linux hosts (use your native Docker/containerd stack), need production cluster operations, or cannot use proprietary desktop virtualization software."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Snappy VM/container startup and polished desktop UX, traded against a proprietary per-seat runtime and virtualization-layer differences from Linux-native Docker."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Desktop alternative to Docker Desktop: OrbStack provides a Docker-compatible engine/CLI context plus Linux VMs on macOS/Windows."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OrbStack can run a local Kubernetes distribution for development, exposing a kubeconfig alongside its container engine."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker-compose"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OrbStack runs Docker-compatible containers and Compose workflows on macOS."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["local_virtualization", "docker_socket_access"]
  trust_notes: "OrbStack runs privileged local virtualization and a Docker-compatible socket: keep it on trusted dev machines, pin images, and do not treat the dev VM as a production trust boundary."
evidence:
  - id: "ev-001"
    claim: "Official OrbStack site describes its fast containers/Linux VMs for macOS and pricing; specific current license/pricing terms are not pinned in this entry."
    source_url: "https://orbstack.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official OrbStack documentation covers the Docker engine, Linux machines, Kubernetes, file sharing, networking, and CLI usage."
    source_url: "https://docs.orbstack.dev/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 2.2.5 confirmed via Official OrbStack release-notes page top heading: 'v2.2.5 (October 23, 2026)', above v2.2.4. (accessed 2026-12-12)."
    source_url: https://docs.orbstack.dev/release-notes
    source_tier: tier1_official_primary
    version_scope: "2.2.5"
    observed_at: '2026-12-12'
  - id: "ev-004"
    claim: "Official OrbStack pricing page describes OrbStack plans for its container and Linux VM platform on macOS."
    source_url: "https://orbstack.dev/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current OrbStack release, per-platform availability, and commercial license/pricing terms are not pinned here; check official OrbStack docs/pricing before adopting fleet-wide."
spec:
  interface: "gui"
  install_methods: ["direct download (DMG/PKG)", "Homebrew cask"]
  primary_workflows: ["run Docker-compatible containers locally", "create Linux VM machines", "optional local Kubernetes clusters", "fast file sharing/networking between host and VMs"]
  config_files: ["OrbStack app settings", "Docker context configuration"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# OrbStack

## Overview
OrbStack is a proprietary desktop virtualization runtime for macOS (and Windows) that runs Linux containers and full Linux machines in lightweight VMs, exposing a Docker-compatible engine/CLI and optionally a built-in Kubernetes cluster. It targets developers who want faster, lighter local container development than Docker Desktop without giving up the Docker workflow.

## When to use
- You develop containers on macOS/Windows and want a fast, lightweight Docker Desktop alternative with Linux VMs, file sharing, and optional local Kubernetes.

## When to avoid
- You are on Linux hosts (use your native Docker/containerd stack), need production cluster operations, or cannot use proprietary desktop virtualization software.

## Installation and setup
Install OrbStack (download or Homebrew cask per official docs), launch it so the VM/engine starts, then verify Docker context:

```bash
brew install --cask orbstack
orb start
docker version
```

## Configuration and usage
Use OrbStack machines (`orb`) for persistent Linux environments and the normal Docker CLI for containers; enable Kubernetes in settings when you need a local cluster:

```bash
orb create ubuntu dev
orb run dev   # shell in the Linux machine; verify current orb subcommands in official docs
docker run --rm -p 8080:80 nginx
```

## Limitations and trade-offs
- Virtualization on macOS/Windows still differs from native Linux networking/filesystem behaviour; performance pathologies can differ from CI/production Linux.
- Per-seat commercial licensing and a closed runtime mean fleet adoption, not just download cost, needs checking against official terms.

## Security and trust
- The local daemon/socket is host-privileged like any Docker engine: run only trusted images/compose and keep dev machines patched.
- Do not reuse personal/free licensing for a company fleet without checking terms; license compliance is part of adoption.

## Version notes
- OrbStack versions as a desktop app with rolling updates; the exact latest stable release is not pinned — check official OrbStack changelog/downloads before standardising images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official OrbStack site describes its fast containers/Linux VMs for macOS and pricing; specific current license/pricing terms are not pinned in this entry. | orbstack.dev | 2026-12-11 |
| `ev-002` | Official OrbStack documentation covers the Docker engine, Linux machines, Kubernetes, file sharing, networking, and CLI usage. | docs.orbstack.dev | 2026-12-11 |

**Unknowns:** Exact current OrbStack release, per-platform availability, and commercial license/pricing terms are not pinned here; check official OrbStack docs/pricing before adopting fleet-wide.
