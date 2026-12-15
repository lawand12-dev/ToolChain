---
schema_version: "2.0.0"
id: "tech:cadvisor"
record_revision: 2
kind: "developer_tool"
name: "cAdvisor"
aliases: []
summary: "Google's Apache-2.0 container resource-usage daemon collecting per-container CPU, memory, network, filesystem, and process metrics on Linux hosts for Prometheus and other monitoring systems."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "observability", "containers", "metrics", "self-hosted"]
maintainer:
  name: "Google"
  type: "company"
  url: "https://github.com/google/cadvisor"
external_ids:
  github_repo: "google/cadvisor"
links:
  official_site: null
  documentation: "https://github.com/google/cadvisor/blob/main/README.md"
  repository: "https://github.com/google/cadvisor"
  changelog: "https://github.com/google/cadvisor/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source daemon free to run; hosts, Prometheus/storage, and Kubernetes are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream from Google; cAdvisor releases track supported container runtimes/cgroups and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.61.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2014-08-13"
fit:
  use_when:
    - statement: "You run containers/Kubernetes nodes and need node-local per-container resource metrics (the metrics kubelet/Prometheus scrape) without a commercial agent."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need full APM/tracing/logs (Datadog/New Relic/Instana), application-level instrumentation, or a managed SaaS agent with vendor support."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Tiny, factual kernel/cgroup container metrics on every node, traded against no tracing/log intelligence and node-daemon operations."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "cAdvisor runs on Kubernetes nodes (often via kubelet's embedded cadvisor or as a DaemonSet) exporting per-pod/container usage."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:prometheus"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Prometheus scrapes cAdvisor's `/metrics` endpoint for container CPU/memory/network series and alerting."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "cAdvisor runs in a Docker container to monitor host containers, with native Docker container support."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["root_daemon", "cgroup_access", "outbound_network"]
  trust_notes: "cAdvisor runs privileged on nodes reading cgroup/runtime state and exposing metrics: restrict its HTTP endpoint to your monitoring network and keep the daemon patched with the node OS."
evidence:
  - id: "ev-001"
    claim: "The google/cadvisor repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/google/cadvisor/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official cAdvisor README/docs cover running the daemon/Docker container on Linux, supported runtimes/cgroups, and the Prometheus metrics endpoint."
    source_url: "https://github.com/google/cadvisor/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official google/cadvisor release v0.61.1 publishes cAdvisor version 0.61.1."
    source_url: "https://github.com/google/cadvisor/releases/tag/v0.61.1"
    source_tier: "tier1_official_primary"
    version_scope: "0.61.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official google/cadvisor releases page publishes the cAdvisor release history used for tracked majors."
    source_url: "https://github.com/google/cadvisor/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official cAdvisor README states cAdvisor has native support for Docker containers and gives a Quick Start for running cAdvisor in a Docker container."
    source_url: "https://github.com/google/cadvisor/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable cAdvisor release and runtime/cgroup-v2 support matrix are not pinned here; check google/cadvisor releases and docs for your node OS/kernel."
spec:
  interface: "daemon"
  install_methods: ["Docker image", "binaries", "Kubernetes DaemonSet/kubelet-bundled"]
  primary_workflows: ["collect per-container CPU/memory/network/filesystem stats from cgroups", "expose Prometheus-format metrics endpoints", "integrate via kubelet or standalone DaemonSet", "feed node/pod dashboards and alerts"]
  config_files: ["cAdvisor flags (listen port, storage duration)", "kubelet cadvisor integration config"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# cAdvisor

## Overview
cAdvisor is Google's Apache-2.0 per-container resource monitor: a small daemon on each Linux host that reads cgroup/runtime stats for every container (CPU, memory, network, filesystem, tasks) and exposes them in Prometheus format. Kubernetes' kubelet embeds cAdvisor-derived stats, and standalone/DaemonSet deployments feed Prometheus directly — the factual substrate under container dashboards, deliberately without APM/tracing opinion.

## When to use
- You run containers/Kubernetes nodes and need node-local per-container resource metrics (the metrics kubelet/Prometheus scrape) without a commercial agent.

## When to avoid
- You need full APM/tracing/logs (Datadog/New Relic/Instana), application-level instrumentation, or a managed SaaS agent with vendor support.

## Installation and setup
Run cAdvisor as a privileged container/DaemonSet on Linux nodes per official docs, then verify metrics locally before wiring Prometheus:

```bash
docker run --volume=/:/rootfs:ro --volume=/sys:/sys:ro --volume=/var/lib/docker/:/var/lib/docker:ro \
  --publish=8080:8080 --detach=true --name=cadvisor gcr.io/cadvisor/cadvisor:latest # example shape; verify image/flags in official docs
curl -s localhost:8080/metrics | head # verify endpoint in official docs
```

## Configuration and usage
Scrape only from your monitoring network and label jobs/namespaces so per-container series stay queryable and cardinality sane:

```
- job_name: cadvisor
  static_configs:
    - targets: ['node1:8080'] # example Prometheus scrape shape; verify config in Prometheus docs
```

## Limitations and trade-offs
- Resource metrics only: no traces, logs, profiles, or application semantics — you still need OTel/APM and log pipelines for those.
- Privileged host daemon with runtime-specific quirks (cgroup v1/v2, containerd vs Docker paths); node upgrades need cAdvisor compatibility checks.

## Security and trust
- Bind metrics endpoints to trusted monitoring networks; container stats reveal workload topology and abuse patterns to anyone who can scrape.
- Run cAdvisor with the minimum host mounts it needs, patch with the node, and treat its image like any privileged DaemonSet.

## Version notes
- cAdvisor follows semver with runtime/cgroup support per release; the exact latest stable is not pinned — check GitHub releases against your node OS/container runtime.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The google/cadvisor repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official cAdvisor README/docs cover running the daemon/Docker container on Linux, supported runtimes/cgroups, and the Prometheus metrics endpoint. | github.com | 2026-12-11 |

**Unknowns:** Latest stable cAdvisor release and runtime/cgroup-v2 support matrix are not pinned here; check google/cadvisor releases and docs for your node OS/kernel.
