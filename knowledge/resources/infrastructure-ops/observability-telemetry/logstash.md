---
schema_version: "2.0.0"
id: "tech:logstash"
record_revision: 2
kind: "developer_tool"
name: "Logstash"
aliases: []
summary: "Elastic's event-processing pipeline ingesting logs and events from inputs, parsing/filtering/enriching them in pipeline configuration, and outputting to Elasticsearch, Kafka, files, and other sinks at aggregator scale."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "observability", "self-hosted", "analytics", "api-first"]
maintainer:
  name: "Elastic"
  type: "company"
  url: "https://www.elastic.co/"
external_ids:
  github_repo: "elastic/logstash"
links:
  official_site: "https://www.elastic.co/logstash"
  documentation: "https://www.elastic.co/guide/en/logstash/current/index.html"
  repository: "https://github.com/elastic/logstash"
  changelog: "https://github.com/elastic/logstash/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 core (outside x-pack) free to run; Elastic-licensed x-pack/subscription features are separate — see licence evidence."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Mixed upstream: core outside x-pack is Apache-2.0 while x-pack/distribution parts are Elastic-licensed; verify exactly which artifacts you deploy."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.6.0"
  lts: null
  tracked_majors:
    - major: '6'
      status: eol
      released_at: '2019-06-20'
      eol_at: '2022-02-10'
    - major: '7'
      status: eol
      released_at: '2019-06-25'
      snapshot_path: "knowledge/versions/tech-logstash/7.md"
      migration_url: "https://endoflife.date/api/v1/products/logstash/releases/6"
      eol_at: '2026-01-15'
    - major: '8'
      status: unknown
      released_at: '2022-02-10'
    - major: '9'
      status: current
      released_at: '2025-04-15'
fit:
  use_when:
    - statement: "You run an Elastic/OpenSearch log stack and need a mature aggregator pipeline (Beats/file inputs, grok/JSON/DNS filters, enrichment) shipping to Elasticsearch at scale."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need only lightweight node tailing (Beats/Fluent Bit/Vector/OTel) or a non-Elastic store unless Logstash output plugins fit it."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Battle-tested Elastic pipeline with hundreds of input/filter/output plugins, traded against JVM footprint, config DSL complexity, and x-pack licence boundaries."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:elasticsearch"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Logstash pipelines commonly encode/ship events into Elasticsearch indices with templates, ILM-aware outputs, and monitoring per official Elastic docs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cribl"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted pipeline alternative to Cribl for Elastic-stack teams preferring Logstash plugins/config over Cribl's vendor routing platform."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kafka"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Logstash Kafka output plugin writes pipeline events to Kafka topics."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["tls_certificates", "filesystem_access", "outbound_network"]
  trust_notes: "Logstash aggregators read fleet logs and hold output credentials: TLS to Elasticsearch/sinks, least-privilege inputs, secret-scrubbing filters, and reviewed pipeline configs."
evidence:
  - id: "ev-001"
    claim: "The elastic/logstash LICENSE.txt states code outside x-pack is Apache-2.0 (with Elastic License inside x-pack); core SPDX is summarised here as Apache-2.0 with that boundary noted."
    source_url: "https://github.com/elastic/logstash/blob/main/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Elastic Logstash documentation covers inputs/filters/outputs pipeline syntax, plugins, monitoring, Java versions, and deployment topologies."
    source_url: "https://www.elastic.co/guide/en/logstash/current/index.html"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official elastic/logstash release v9.6.0 confirms latest stable version 9.6.0."
    source_url: "https://github.com/elastic/logstash/releases/tag/v9.6.0"
    source_tier: "tier1_official_primary"
    version_scope: "9.6.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official elastic/logstash releases page publishes the 9.x release history used for tracked majors."
    source_url: "https://github.com/elastic/logstash/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official elastic/logstash releases page lists 9.x releases with publication dates used for tracked majors."
    source_url: "https://github.com/elastic/logstash/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Elastic Logstash Kafka output plugin writes events to a Kafka topic using the Kafka client."
    source_url: "https://www.elastic.co/docs/reference/logstash/plugins/plugins-outputs-kafka"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact Apache-2.0 vs Elastic-License boundary per artifact/x-pack feature, latest stable Logstash release, and plugin compatibility are not pinned here; check official Elastic licensing/docs."
spec:
  interface: "daemon"
  install_methods: ["official packages/tarballs", "Docker images", "Kubernetes per Elastic docs"]
  primary_workflows: ["ingest via file/beats/syslog/kafka inputs", "parse/filter/enrich (grok, JSON, mutate, geoip)", "output to Elasticsearch and other sinks with buffering", "monitor pipeline health via monitoring APIs"]
  config_files: ["pipeline configs (*.conf: input/filter/output)", "logstash.yml / pipelines.yml", "plugin installs (logstash-plugin)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Logstash

## Overview
Logstash is Elastic's JVM event-processing pipeline: inputs (Beats, files, syslog, Kafka, HTTP) feed filters (grok, JSON parsing, field mutation, enrichment, secret scrubbing) and outputs (Elasticsearch above all, plus S3/Kafka/files) with persistent queues and monitoring. It is the heavyweight aggregator tier of the Elastic/Beats stack — the core outside `x-pack` is Apache-2.0, while x-pack/distribution features carry Elastic terms.

## When to use
- You run an Elastic/OpenSearch log stack and need a mature aggregator pipeline (Beats/file inputs, grok/JSON/DNS filters, enrichment) shipping to Elasticsearch at scale.

## When to avoid
- You need only lightweight node tailing (Beats/Fluent Bit/Vector/OTel) or a non-Elastic store unless Logstash output plugins fit it.

## Installation and setup
Install Logstash per official Elastic docs for your OS/JDK, test a trivial pipeline, then deploy at aggregator tier:

```bash
logstash --version # after installing per official Elastic docs; verify method there
logstash -e 'input { stdin { } } output { stdout { } }' # example smoke test; verify flags per docs
```

## Configuration and usage
Model pipelines as input/filter/output blocks with explicit parsing and scrubbing; keep sink credentials in keystores/env, not configs:

```
# pipeline.conf (example shape only; verify syntax/plugins in official docs)
input {
  file { path => "/var/log/app/*.log" codec => json }
}
filter {
  mutate { remove_field => ["password"] } # scrub example; verify fields per docs
}
output {
  elasticsearch { hosts => ["https://es.example.com:9200"] } # TLS/auth per docs
}
```

## Limitations and trade-offs
- Licence nuance: verify Apache-2.0 core vs Elastic-Licensed x-pack/distribution artifacts for your exact deployment (see unknowns).
- JVM daemon with a full pipeline DSL: right-sized at aggregators, overkill/heavy as a per-container tailer.

## Security and trust
- Aggregators concentrate fleet logs + sink credentials: TLS everywhere, least-privilege pipeline hosts, and audited config/plugin changes.
- Grok/filter errors can silently drop or leak fields: test pipelines with sample events and monitor dead-letter/monitoring metrics.

## Version notes
- Logstash follows semver aligned with Elastic releases; the exact latest stable and plugin matrix are not pinned — check Elastic docs/GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The elastic/logstash LICENSE.txt states code outside x-pack is Apache-2.0 (with Elastic License inside x-pack); core SPDX is summarised here as Apache-2.0 with that boundary noted. | github.com | 2026-12-11 |
| `ev-002` | Official Elastic Logstash documentation covers inputs/filters/outputs pipeline syntax, plugins, monitoring, Java versions, and deployment topologies. | elastic.co | 2026-12-11 |

**Unknowns:** Exact Apache-2.0 vs Elastic-License boundary per artifact/x-pack feature, latest stable Logstash release, and plugin compatibility are not pinned here; check official Elastic licensing/docs.
