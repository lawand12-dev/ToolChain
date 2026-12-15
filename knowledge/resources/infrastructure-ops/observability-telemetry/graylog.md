---
schema_version: "2.0.0"
id: "tech:graylog"
record_revision: 2
kind: "developer_tool"
name: "Graylog"
aliases: []
summary: "Self-hosted log-management platform capturing, parsing, indexing (OpenSearch), searching, and alerting on machine logs through a web UI, with content packs, pipelines, and enterprise extensions."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["self-hosted", "observability", "analytics", "full-text-search", "api-first"]
maintainer:
  name: "Graylog"
  type: "company"
  url: "https://www.graylog.org/"
external_ids:
  github_repo: "Graylog2/graylog"
links:
  official_site: "https://www.graylog.org/"
  documentation: "https://docs.graylog.org/"
  repository: "https://github.com/Graylog2/graylog"
  changelog: "https://github.com/Graylog2/graylog/releases"
  pricing: null
  security_advisories: null
license:
  spdx: SSPL-1.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open core free to self-host with paid Graylog enterprise/operations features; exact licence and plan boundary are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open-core upstream with enterprise components; exact per-component SPDX/licence boundary is not pinned here — check official Graylog licensing/docs."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 7.2.3
  lts: null
  tracked_majors:
    - major: "7"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You run self-hosted log management and want ingestion (syslog/GELF/Beats), pipeline parsing, OpenSearch-backed search/dashboards, and alerting without a SaaS log vendor."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a fully managed SaaS log service with no server/OpenSearch operations, or metrics/traces-first observability (Prometheus/Grafana/Tempo stack)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Own-your-logs search/alerting with mature pipeline/content-pack ecosystem, traded against operating Graylog + OpenSearch clusters and open-core/enterprise feature boundaries."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opensearch"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Graylog indexes and searches log events in OpenSearch (or Elasticsearch) through its indexer layer per official docs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:loki"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted log-platform alternative to Grafana Loki for teams preferring Graylog pipelines/full-text search over Loki's label-indexed model."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:splunk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Graylog and Splunk are both log management platforms for searching and alerting on machine data."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["tls_certificates", "indexer_credentials", "outbound_network"]
  trust_notes: "Graylog servers and OpenSearch hold your full log corpus (often containing secrets): TLS everywhere, least-privilege indexer/UI accounts, audit log access, and scrub secrets at ingestion."
evidence:
  - id: "ev-001"
    claim: "Official Graylog repository/docs describe the self-hosted Graylog server, inputs/pipelines, OpenSearch indexing, search/alerting, and enterprise extensions; exact per-component SPDX is not pinned here."
    source_url: "https://docs.graylog.org/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Graylog site describes log management for capturing, storing, and analysing machine data with search, pipelines, and alerting; plan/licence details are not pinned here."
    source_url: "https://www.graylog.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Graylog2/graylog2-server LICENSE file states the Server Side Public License Version 1 terms."
    source_url: "https://raw.githubusercontent.com/Graylog2/graylog2-server/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Graylog2/graylog2-server release 7.2.3 confirms latest stable version 7.2.3."
    source_url: "https://github.com/Graylog2/graylog2-server/releases/tag/7.2.3"
    source_tier: "tier1_official_primary"
    version_scope: "7.2.3"
    observed_at: "2026-12-15"
unknowns:
  - "Exact per-component licence/SPDX (open core vs enterprise), latest stable release, and OpenSearch/Elasticsearch version support are not pinned here; check official Graylog docs/repo."
spec:
  interface: "daemon"
  install_methods: ["Docker Compose", "VM/package installs per official docs"]
  primary_workflows: ["ingest logs via syslog/GELF/Beats/HTTP inputs", "parse/normalise with pipelines and extractors", "search, dashboard, and alert in the Graylog web UI", "manage streams, content packs, and indexer rotation"]
  config_files: ["graylog.conf (server configuration)", "pipeline rules/extractors in web UI/API", "content packs (JSON) for shared config"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Graylog

## Overview
Graylog is the self-hosted, open-core log-management platform: inputs (syslog, GELF, Beats, HTTP) feed pipeline rules/extractors, events are indexed into OpenSearch, and a web UI provides full-text search, dashboards, streams, and alerting. Enterprise/operations features sit on top of the open core — which is why this entry does not pin a single SPDX.

## When to use
- You run self-hosted log management and want ingestion (syslog/GELF/Beats), pipeline parsing, OpenSearch-backed search/dashboards, and alerting without a SaaS log vendor.

## When to avoid
- You need a fully managed SaaS log service with no server/OpenSearch operations, or metrics/traces-first observability (Prometheus/Grafana/Tempo stack).

## Installation and setup
Deploy Graylog with its indexer (OpenSearch) per official docs — Docker Compose or VMs — then create an admin user and first input over TLS:

```bash
# Example starting point only; verify versions/steps in official Graylog install docs
# docker compose up -d  # per official Graylog Docker/Compose docs for your version
curl -k https://localhost:9000 # example health/UI check; verify ports/TLS in docs
```

## Configuration and usage
Normalise at ingestion with pipelines/extractors so stored fields are queryable, and scrub secrets before indexing:

```
# graylog.conf (example shape only; verify keys in official docs)
http_bind_address = 0.0.0.0:9000
http_publish_uri = https://graylog.example.com/
# indexer endpoints and passwords-file settings belong in real secret storage, per docs
```

## Limitations and trade-offs
- You operate the stack: Graylog nodes plus OpenSearch JVM/cluster tuning, retention/rotation, and upgrades are ongoing ownership.
- Open-core boundaries matter: advanced enterprise features, support, and some integrations are paid — verify feature-by-feature.

## Security and trust
- Logs concentrate secrets/PII: encrypt in transit/at rest, restrict UI/indexer access by role/network, and audit searches/exports.
- Input listeners accept machine data from your fleet: authenticate inputs where possible and rate-limit/validate sources at the edge.

## Version notes
- Graylog server releases follow semver with paired OpenSearch versions; the exact latest stable and licence boundary are not pinned — check official releases/docs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Graylog repository/docs describe the self-hosted Graylog server, inputs/pipelines, OpenSearch indexing, search/alerting, and enterprise extensions; exact per-component SPDX is not pinned here. | docs.graylog.org | 2026-12-11 |
| `ev-002` | Official Graylog site describes log management for capturing, storing, and analysing machine data with search, pipelines, and alerting; plan/licence details are not pinned here. | graylog.org | 2026-12-11 |

**Unknowns:** Exact per-component licence/SPDX (open core vs enterprise), latest stable release, and OpenSearch/Elasticsearch version support are not pinned here; check official Graylog docs/repo.
