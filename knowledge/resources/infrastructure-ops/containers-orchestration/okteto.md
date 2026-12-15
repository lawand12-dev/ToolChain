---
schema_version: "2.0.0"
id: "tech:okteto"
record_revision: 2
kind: "developer_tool"
name: "Okteto"
aliases: []
summary: "Remote Kubernetes development environments from an okteto.yaml manifest: `okteto up` syncs local code into a Development Container in-cluster with hot reload, port forwarding, and SSH access."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "cli-first", "ci-cd"]
maintainer:
  name: "Okteto"
  type: "company"
  url: "https://www.okteto.com"
external_ids:
  github_repo: "okteto/okteto"
links:
  official_site: "https://www.okteto.com"
  documentation: "https://www.okteto.com/docs/development/"
  repository: "https://github.com/okteto/okteto"
  changelog: "https://github.com/okteto/okteto/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Apache-2.0 CLI is free; the separate Okteto platform offering is commercial — current tiers are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Starter
      price_usd_month: 0
      summary: Free; up to 5 users and 500 environments per month; one-year license.
    - name: Scale
      price_usd_month: null
      summary: Contact us for pricing; priced per seat, not per environment, with unlimited users and environments.
    - name: Enterprise
      price_usd_month: null
      summary: Contact us for pricing; priced per seat, not per environment, with unlimited users and environments.
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 CLI upstream (okteto/okteto) plus a separate commercial platform; exact platform release cadence is not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.26.0"
  lts: null
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2023-05-31"
    - major: '3'
      status: current
      released_at: "2024-10-04"
fit:
  use_when:
    - statement: "You debug a service daily against its real cluster neighbours (database, queue, sidecars) and want local code, hot reload, and a debugger running inside a production-like namespace."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You have no accessible Kubernetes cluster, work fully offline, or local Docker Compose already reproduces the environment faithfully enough."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Faithful in-cluster development with synced code and forwarded ports, traded against cluster/RBAC dependency and manifest plus hot-reload setup per service."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Okteto runs Development Containers in a Kubernetes namespace the CLI can authenticate to (kubeconfig) per official docs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:tilt"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Alternative live-reload development loop: Okteto syncs code into an in-cluster Development Container, where Tilt instead builds/runs workloads locally against a cluster."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Define Okteto environments reusing existing Helm charts through the Okteto manifest."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubeconfig_credentials", "cluster_roles", "filesystem_access", "ssh_keys"]
  trust_notes: "Okteto clones your Deployment into a dev copy inheriting its service account, env, secrets, and volumes: scope dev namespaces/RBAC narrowly, review what gets synced, and protect the CLI SSH key (~/.okteto)."
evidence:
  - id: "ev-001"
    claim: "The okteto/okteto repository LICENSE is the Apache License 2.0 text (open-source CLI)."
    source_url: "https://github.com/okteto/okteto/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Okteto docs: `okteto up` replaces a service with a Development Container, Syncthing File Sync keeps code in sync both ways, and ports forward over SSH with hot reload/debugger in-cluster."
    source_url: "https://www.okteto.com/docs/development/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official okteto/okteto release 3.26.0 confirms latest stable version 3.26.0."
    source_url: "https://github.com/okteto/okteto/releases/tag/3.26.0"
    source_tier: "tier1_official_primary"
    version_scope: "3.26.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official okteto/okteto releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/okteto/okteto/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Okteto README states the versioned Okteto manifest reuses existing Helm charts, Docker Compose files or Kubernetes manifests, and the Okteto Platform requires installation of the Okteto Helm Chart."
    source_url: "https://raw.githubusercontent.com/okteto/okteto/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:okteto: pricing.tiers (source: https://www.okteto.com/pricing/).'
    source_url: https://www.okteto.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Latest stable Okteto CLI release, manifest fields per version, and current platform pricing/tiers are not pinned here; check official Okteto docs/releases."
spec:
  interface: "cli"
  install_methods: ["binary releases per official docs", "package managers per official docs"]
  primary_workflows: ["okteto up/down a synced Development Container in a namespace", "okteto build/deploy/test from the Okteto manifest", "forward ports and SSH into the Development Container"]
  config_files: ["okteto.yaml (Okteto manifest)", "Dockerfile dev target used as the development image"]
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: true
---

# Okteto

## Overview
Okteto is an open-source CLI (plus a separate commercial platform) for developing inside Kubernetes: from an `okteto.yaml` manifest, `okteto up` replaces one service's Deployment with a Development Container in your namespace, keeps local code synced into it (File Sync/Syncthing), and runs your hot-reload command and debugger in-cluster. Port forwards over SSH expose localhost access to the dev container and neighbouring services, so you test changes against the real database/queue/sidecars instead of local stand-ins.

## When to use
- You debug a service daily against its real cluster neighbours (database, queue, sidecars) and want local code, hot reload, and a debugger running inside a production-like namespace.

## When to avoid
- You have no accessible Kubernetes cluster, work fully offline, or local Docker Compose already reproduces the environment faithfully enough.

## Installation and setup
Install the `okteto` CLI for your OS per official docs, authenticate to a cluster, add a `dev` section to your manifest, then start the Development Container:

```bash
okteto version # after installing per official docs; verify commands in official docs
okteto up api # example service name; replaces it with a Development Container
okteto down api # restore the original Deployment when done
```

## Configuration and usage
The manifest's `build` section builds a dev image (compilers, debuggers, hot reload) and `dev` wires sync/forward/command per service:

```yaml
build:
  api-dev:
    context: api
    target: dev
dev:
  api:
    image: ${OKTETO_BUILD_API_DEV_IMAGE}
    command: node --watch server.js # hot reload inside the Development Container
    sync:
      - api:/usr/src/app
    forward:
      - 9229:9229 # debugger port on localhost
```

## Limitations and trade-offs
- You need a reachable cluster and permission to create/replace Deployments in a namespace; the dev copy inherits the original service account, env vars, secrets, and volumes.
- File Sync and hot reload are per-service setup: watcher limits, `.stignore` rules, and language-specific reload commands decide whether the loop actually feels instant.

## Security and trust
- Treat the Development Container as production-adjacent: it runs with the workload's identity and synced code, so keep dev namespaces and RBAC scoped and never sync secret files you do not need in-cluster.
- The CLI manages an SSH key (`~/.okteto/id_ecdsa_okteto`) for the dev container SSH server and port forwards; protect it like any other credential.

## Version notes
- The Apache-2.0 CLI follows semver independently of the Kubernetes version it targets; the exact latest stable release and platform pricing are not pinned — check official Okteto docs/GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The okteto/okteto repository LICENSE is the Apache License 2.0 text (open-source CLI). | github.com | 2026-12-11 |
| `ev-002` | Official Okteto docs: `okteto up` replaces a service with a Development Container, Syncthing File Sync keeps code in sync both ways, and ports forward over SSH with hot reload/debugger in-cluster. | okteto.com | 2026-12-11 |

**Unknowns:** Latest stable Okteto CLI release, manifest fields per version, and current platform pricing/tiers are not pinned here; check official Okteto docs/releases.
