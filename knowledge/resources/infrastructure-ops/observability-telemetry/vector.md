---
schema_version: "2.0.0"
id: "tech:vector"
record_revision: 2
kind: "developer_tool"
name: "Vector"
aliases: []
summary: "Datadog's open-source Rust observability pipeline collecting, transforming with VRL, and routing logs, metrics, and traces from agents/hosts to stores and clouds with strict typing and backpressure."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "observability", "rust", "self-hosted", "cli-first"]
maintainer:
  name: "Datadog (Vector project)"
  type: "company"
  url: "https://vector.dev"
external_ids:
  github_repo: "vectordotdev/vector"
links:
  official_site: "https://vector.dev"
  documentation: "https://vector.dev/docs/"
  repository: "https://github.com/vectordotdev/vector"
  changelog: "https://github.com/vectordotdev/vector/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 open-source pipeline free to run; destination stores/clouds and Datadog services are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "MPL-2.0 upstream from the Vector project (Datadog); Vector releases track source/sink support independently of destination stores."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.63.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-07-02"
fit:
  use_when:
    - statement: "You need one high-performance agent/aggregator pipeline for logs/metrics/traces with typed transforms (VRL), schema enforcement, and many cloud/store sinks."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a vendor-managed ingestion service only, or have a tiny single-source tailing need that Fluent Bit/OTel Collector already covers."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rust performance, end-to-end typing, and unified telemetry routing, traded against a second pipeline/config system (VRL, topology) to learn and operate."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opensearch"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vector ships transformed logs/events to OpenSearch/Elasticsearch and other stores via native sinks with batching/backpressure per official docs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cribl"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Open-source observability-pipeline alternative to Cribl for teams preferring Vector's Rust agent/VRL model over Cribl's vendor platform."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Vector can be installed on Kubernetes per official Vector documentation."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["tls_certificates", "filesystem_access", "outbound_network"]
  trust_notes: "Vector reads logs/metrics on hosts and forwards them: TLS to sinks, least-privilege file access, VRL secret-redaction where needed, and reviewed topology configs."
evidence:
  - id: "ev-001"
    claim: "The vectordotdev/vector repository LICENSE is the Mozilla Public License 2.0 text."
    source_url: "https://github.com/vectordotdev/vector/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Vector documentation covers sources/transforms(VRL)/sinks topology, agents/aggregators, configuration, and deployment on hosts/Kubernetes."
    source_url: "https://vector.dev/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official vectordotdev/vector release tag v0.63.0 confirms latest stable version 0.63.0."
    source_url: "https://github.com/vectordotdev/vector/releases/tag/v0.63.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.63.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official vectordotdev/vector releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/vectordotdev/vector/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Vector documentation provides an Install Vector on Kubernetes page."
    source_url: "https://vector.dev/docs/setup/installation/platforms/kubernetes/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Vector release and per-source/sink support status are not pinned here; check vectordotdev/vector releases/docs and pin Vector versions per fleet."
spec:
  interface: "daemon"
  install_methods: ["binary/package releases", "Docker images", "Kubernetes (agent/DaemonSet/aggregator) per official docs"]
  primary_workflows: ["collect logs/metrics/traces from host/Kubernetes sources", "transform/route events with VRL and remap/filter", "apply schema typing, enrichment, and redaction", "deliver batched events to store/cloud sinks with backpressure"]
  config_files: ["vector.yaml (or vector.toml) topology config", "Kubernetes manifests/Helm values", "VRL programs inline in transforms"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Vector

## Overview
Vector is Datadog's MPL-2.0 Rust observability pipeline: sources (files, journald, Kubernetes, metrics endpoints) feed transforms written in the Vector Remap Language (VRL) with schema coercion and redaction, then sinks batch and deliver events to OpenSearch, S3, Kafka, Datadog, and more. One agent/aggregator binary handles logs, metrics, and traces with backpressure instead of best-effort shippers.

## When to use
- You need one high-performance agent/aggregator pipeline for logs/metrics/traces with typed transforms (VRL), schema enforcement, and many cloud/store sinks.

## When to avoid
- You want a vendor-managed ingestion service only, or have a tiny single-source tailing need that Fluent Bit/OTel Collector already covers.

## Installation and setup
Install Vector (package/image) per official docs, validate a minimal topology, then run it as agent/aggregator:

```bash
vector --version # after installing per official Vector docs; verify method there
vector validate vector.yaml # example; verify CLI commands in official docs
```

## Configuration and usage
Declare the topology (sources → transforms → sinks) in one config file; keep credentials in env/secrets, not committed YAML:

```
# vector.yaml (example shape only; verify schema/sinks in official docs)
sources:
  app_logs:
    type: file
    include: ['/var/log/app/*.log']
transforms:
  parsed:
    type: remap
    inputs: ['app_logs']
    source: '.message = parse_json!(.message)' # example VRL; verify syntax per docs
sinks:
  out:
    type: elasticsearch # example sink; verify endpoints/auth per docs
    inputs: ['parsed']
```

## Limitations and trade-offs
- A full pipeline system to learn: VRL, schema definitions, and topology debugging are real investment beyond simple tailing forks.
- Sink/source coverage churns per release; exotic destinations may need aggregator-side helpers or vendor plugins.

## Security and trust
- Vector touches every event stream: encrypt sink traffic (TLS), redact secrets in VRL/filters, and scope host file permissions narrowly.
- Treat vector.yaml/VRL changes as production data-path code — a bad transform can drop or leak telemetry fleet-wide.

## Version notes
- Vector follows semver; the exact latest stable release and source/sink matrix are not pinned — check GitHub releases/docs and pin per deployment.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The vectordotdev/vector repository LICENSE is the Mozilla Public License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Vector documentation covers sources/transforms(VRL)/sinks topology, agents/aggregators, configuration, and deployment on hosts/Kubernetes. | vector.dev | 2026-12-11 |

**Unknowns:** Latest stable Vector release and per-source/sink support status are not pinned here; check vectordotdev/vector releases/docs and pin Vector versions per fleet.
