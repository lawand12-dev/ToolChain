---
schema_version: "2.0.0"
id: "tech:fluentd"
record_revision: 2
kind: "developer_tool"
name: "Fluentd"
aliases: []
summary: "CNCF open-source data collector routing logs and events from inputs through filters/parsers and buffering to many outputs with a large plugin ecosystem, complementing Fluent Bit at the aggregator tier."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "observability", "self-hosted", "extensible", "api-first"]
maintainer:
  name: "Fluentd project"
  type: "foundation"
  url: "https://www.fluentd.org/"
external_ids:
  github_repo: "fluent/fluentd"
links:
  official_site: "https://www.fluentd.org/"
  documentation: "https://docs.fluentd.org/"
  repository: "https://github.com/fluent/fluentd"
  changelog: "https://github.com/fluent/fluentd/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source collector free to run; Kubernetes/cloud/storage backends are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream under the Fluentd project (CNCF ecosystem); Fluentd releases track Ruby/plugin support independently of Fluent Bit."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.20.1"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2022-02-09"
fit:
  use_when:
    - statement: "You need a flexible log/event aggregator tier: tail/collect from many sources, parse/filter/enrich, buffer, and fan out to Elasticsearch/OpenSearch/S3/Kafka and other outputs via plugins."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need only a tiny per-node tailer (Fluent Bit is lighter) or a fully managed SaaS ingestion pipeline with vendor operations."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Extremely pluggable routing/transform power at the aggregator tier, traded against Ruby-daemon footprint, config complexity, and plugin quality variance."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:elasticsearch"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Fluentd commonly outputs parsed events to Elasticsearch/OpenSearch via output plugins with index templates and buffering per official docs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cribl"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Open-source log-routing alternative to Cribl for teams preferring Fluentd's plugin/config model over Cribl's vendor platform/tier pricing."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Fluentd Kubernetes deployment documentation describes DaemonSet deployment on Kubernetes."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["tls_certificates", "filesystem_access", "outbound_network"]
  trust_notes: "Fluentd reads your logs and forwards them: run it with least-privilege file/network access, TLS to outputs, secret-scrubbing filters, and reviewed plugin/config changes."
evidence:
  - id: "ev-001"
    claim: "The fluent/fluentd repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/fluent/fluentd/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Fluentd documentation covers input/filter/output plugin architecture, configuration syntax, buffering, tagging, and deployment on Kubernetes/hosts."
    source_url: "https://docs.fluentd.org/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official fluent/fluentd release v1.20.1 confirms version 1.20.1 exists as a published GitHub release."
    source_url: "https://github.com/fluent/fluentd/releases/tag/v1.20.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.20.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official fluent/fluentd releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/fluent/fluentd/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Fluentd Kubernetes deployment documentation describes running Fluentd on Kubernetes, including a DaemonSet form that ensures nodes run a copy of the pod."
    source_url: "https://docs.fluentd.org/container-deployment/kubernetes"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Fluentd release, Ruby support window, and individual plugin maintenance status are not pinned here; check fluent/fluentd releases and pin plugin versions per deployment."
spec:
  interface: "daemon"
  install_methods: ["gems/packages", "Docker images", "Kubernetes (DaemonSet/aggregator) per official docs"]
  primary_workflows: ["collect events from file/syslog/HTTP inputs", "parse/filter/enrich records (tags, fields, scrubbing)", "buffer and retry delivery to outputs", "fan out to search, object storage, and streaming sinks"]
  config_files: ["fluent.conf (input/filter/output sections)", "plugin gem dependencies (Gemfile)", "Kubernetes ConfigMap manifests"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Fluentd

## Overview
Fluentd is the Apache-2.0 CNCF-ecosystem data collector for the aggregator tier: inputs (tail, syslog, forward protocol) produce tagged events, filters parse/enrich/scrub them, and buffered outputs ship to Elasticsearch/OpenSearch, S3, Kafka, and dozens of plugin destinations. Fluent Bit handles the lightweight per-node edge; Fluentd is the heavier, plugin-rich middle.

## When to use
- You need a flexible log/event aggregator tier: tail/collect from many sources, parse/filter/enrich, buffer, and fan out to Elasticsearch/OpenSearch/S3/Kafka and other outputs via plugins.

## When to avoid
- You need only a tiny per-node tailer (Fluent Bit is lighter) or a fully managed SaaS ingestion pipeline with vendor operations.

## Installation and setup
Install Fluentd (gem/package/image) per official docs for your tier, then start with a minimal tail-to-stdout config to verify flow:

```bash
fluentd --version # after installing per official Fluentd docs; verify method there
fluentd -c fluent.conf # example; verify config path/flags in official docs
```

## Configuration and usage
Model the pipeline declaratively — source, transforms, destination — and buffer outputs so downstream outages don't drop logs:

```
# fluent.conf (example shape only; verify directives/plugins in official docs)
<source>
  @type tail
  path /var/log/app/*.log
  tag app
</source>
<match app>
  @type elasticsearch # example output plugin; verify host/index settings per docs
  <buffer>
    flush_interval 5s
  </buffer>
</match>
```

## Limitations and trade-offs
- Power invites sprawl: hundreds of plugins/config directives with varying quality — pin and vet plugins like dependencies.
- Heavier than Fluent Bit per node (Ruby runtime, memory); place Fluentd at aggregators, not every tiny workload.

## Security and trust
- Fluentd sees every log line: scrub secrets/PII in filters before outputs, TLS-encrypt forwarding, and restrict config/plugin supply chain.
- Run with minimal filesystem/network privileges; a compromised aggregator config can exfiltrate or drop your whole log stream.

## Version notes
- Fluentd follows semver with Ruby/plugin compatibility per release; the exact latest stable is not pinned — check GitHub releases/docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The fluent/fluentd repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Fluentd documentation covers input/filter/output plugin architecture, configuration syntax, buffering, tagging, and deployment on Kubernetes/hosts. | docs.fluentd.org | 2026-12-11 |

**Unknowns:** Latest stable Fluentd release, Ruby support window, and individual plugin maintenance status are not pinned here; check fluent/fluentd releases and pin plugin versions per deployment.
