---
schema_version: "2.0.0"
id: "tech:thanos"
record_revision: 2
kind: "developer_tool"
name: "Thanos"
aliases: []
summary: "Highly available long-term Prometheus-compatible metrics system federating Querier, Store Gateway, Compactor, and Ruler components over object storage for global querying and retention."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "observability", "metrics", "self-hosted", "distributed-systems", "kubernetes"]
maintainer:
  name: "Thanos contributors"
  type: "community"
  url: "https://thanos.io"
external_ids:
  github_repo: "thanos-io/thanos"
links:
  official_site: "https://thanos.io"
  documentation: "https://thanos.io/tip/thanos/"
  repository: "https://github.com/thanos-io/thanos"
  changelog: "https://github.com/thanos-io/thanos/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source software free to run; Prometheus clusters, object storage, and Kubernetes infrastructure are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream; Thanos releases track compatible Prometheus versions and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.42.5"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2018-09-18"
fit:
  use_when:
    - statement: "You run multiple Prometheus clusters and need HA querying, global PromQL federation, long-term object-storage retention, and downsampling/compaction you operate yourself."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "A single Prometheus fits your retention, you prefer a managed Prometheus-compatible SaaS, or you cannot operate Store Gateway/Compactor/Ruler components."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Open, Prometheus-native long-term/HA metrics on your object storage, traded against running several stateful Thanos components and their scaling/upgrade discipline."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:prometheus"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Thanos sidecars upload Prometheus TSDB blocks to object storage; Querier federates Prometheus and Store Gateway data under one PromQL endpoint."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:grafana"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Grafana queries the Thanos Querier as a Prometheus-compatible datasource for dashboards spanning local and long-term data."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:alertmanager"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Thanos Ruler evaluates rules and sends triggered alerts to Alertmanager via --alertmanagers.url."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["object_storage_credentials", "kubernetes_credentials", "outbound_network"]
  trust_notes: "Store/Compactor credentials can read/delete metric history and Querier/Ruler APIs expose all metrics: scope bucket access per component, use TLS/auth on query paths, and audit Ruler rules."
evidence:
  - id: "ev-001"
    claim: "The thanos-io/thanos repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/thanos-io/thanos/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Thanos documentation covers Sidecar, Store Gateway, Compactor, Querier, Ruler, Receiver, high-availability, and object-storage deployments."
    source_url: "https://thanos.io/tip/thanos/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official thanos-io/thanos GitHub release v0.42.5 confirms latest stable version 0.42.5."
    source_url: "https://github.com/thanos-io/thanos/releases/tag/v0.42.5"
    source_tier: "tier1_official_primary"
    version_scope: "0.42.5"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official thanos-io/thanos GitHub releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/thanos-io/thanos/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Thanos Rule documentation shows --alertmanagers.url flags and describes alerts triggered by Rule being sent to Alertmanager."
    source_url: "https://github.com/thanos-io/thanos/blob/main/docs/components/rule.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Thanos release and Prometheus compatibility matrix are not pinned here; check thanos-io/thanos releases and official docs before upgrading."
spec:
  interface: "daemon"
  install_methods: ["Docker images", "Kubernetes manifests/Helm charts", "binaries"]
  primary_workflows: ["upload Prometheus blocks to object storage via sidecar", "query local+historical data through Querier", "compact/downsample blocks in Compactor", "evaluate global rules in Ruler"]
  config_files: ["thanos.yml (object storage)", "Prometheus scrape/remote config", "Kubernetes manifests for components"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Thanos

## Overview
Thanos is the Apache-2.0 highly-available, long-term layer over Prometheus: sidecars upload TSDB blocks to object storage, Store Gateways serve historical blocks, a Compactor downsamples/deduplicates them, Queriers federate everything under one PromQL endpoint, and Rulers evaluate rules globally. It answers "keep metrics for years across many clusters, on my storage" without a managed metrics SaaS.

## When to use
- You run multiple Prometheus clusters and need HA querying, global PromQL federation, long-term object-storage retention, and downsampling/compaction you operate yourself.

## When to avoid
- A single Prometheus fits your retention, you prefer a managed Prometheus-compatible SaaS, or you cannot operate Store Gateway/Compactor/Ruler components.

## Installation and setup
Deploy Prometheus with the Thanos sidecar uploading to a bucket, plus Store/Compactor/Querier per official docs, then query through the Querier:

```bash
thanos --version
# Prometheus args include: --storage.tsdb.path=/data/prometheus --web.external-prefix=/thanos
# Sidecar args include: --tsdb.path=/data/prometheus --objstore.config-file=/etc/thanos/objstore.yml
curl http://querier:9090/-/healthy # verify component ports/paths in official docs
```

## Configuration and usage
Declare object storage once (shared by sidecar/store/compactor) and point dashboards/alerts at the Querier instead of individual Promethei:

```yaml
objstore:
  type: S3
  config:
    bucket: "thanos-metrics" # verify current config keys in official docs
    endpoint: "s3.amazonaws.com"
```

## Limitations and trade-offs
- Four-plus components (sidecar, store, compactor, querier, ruler) each with scaling/failure modes; bucket listing and compaction load need capacity planning.
- Global querying fans out to stores/Promethei: slow stores make every dashboard slow, and cardinality surprises surface as query timeouts, not just bills.

## Security and trust
- Scope object-storage credentials per component (compactor needs delete/retention rights others should not have) and protect bucket lifecycle policies.
- Put authentication/TLS in front of Querier/Ruler/management endpoints where exposed; metrics reveal topology, volumes, and incident timing.

## Version notes
- Thanos follows semver and tracks Prometheus compatibility per release; the exact latest stable release is not pinned — check GitHub releases before upgrading components.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The thanos-io/thanos repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Thanos documentation covers Sidecar, Store Gateway, Compactor, Querier, Ruler, Receiver, high-availability, and object-storage deployments. | thanos.io | 2026-12-11 |

**Unknowns:** Latest stable Thanos release and Prometheus compatibility matrix are not pinned here; check thanos-io/thanos releases and official docs before upgrading.
