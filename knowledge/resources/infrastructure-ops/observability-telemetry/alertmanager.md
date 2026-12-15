---
schema_version: "2.0.0"
id: "tech:alertmanager"
record_revision: 2
kind: "developer_tool"
name: "Alertmanager"
aliases: []
summary: "Prometheus-ecosystem alert routing and notification server grouping, deduplicating, inhibiting, and silencing alerts from Prometheus and routing them to PagerDuty, Slack, email, webhooks, and more."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "observability", "metrics", "self-hosted", "api-first"]
maintainer:
  name: "Prometheus contributors"
  type: "community"
  url: "https://prometheus.io"
external_ids:
  github_repo: "prometheus/alertmanager"
links:
  official_site: null
  documentation: "https://prometheus.io/docs/alerting/latest/alertmanager/"
  repository: "https://github.com/prometheus/alertmanager"
  changelog: "https://github.com/prometheus/alertmanager/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source server free to run; Prometheus clusters and notification services are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream in the Prometheus ecosystem; Alertmanager releases track Prometheus compatibility and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.35.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2015-05-05"
fit:
  use_when:
    - statement: "Your Prometheus alerts need grouping/dedup/inhibition/silences and routing to multiple notification channels with HA clustering you operate."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You already consolidated alerting in Grafana Unified Alerting or a SaaS (PagerDuty Opsgenesis-style routing), or have no Prometheus alerts to route."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Open, declarative alert routing owned alongside Prometheus, traded against operating HA Alertmanager/cluster gossip and notification integrations yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:prometheus"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Prometheus Alertmanager/Alerting rules fire alerts to Alertmanager, which groups/routes them and exposes silence/status APIs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:grafana"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted Prometheus-native alert routing alternative to Grafana Alerting for teams keeping notification routing inside the Prometheus stack."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pagerduty"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Alertmanager can route alerts to PagerDuty receivers per the official README."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["notification_credentials", "outbound_network", "cluster_network"]
  trust_notes: "Alertmanager config holds webhook/notification credentials and silence power over your alerting: protect config/secrets, restrict its API/UI to operators, and audit silences like production changes."
evidence:
  - id: "ev-001"
    claim: "The prometheus/alertmanager repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/prometheus/alertmanager/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Prometheus Alertmanager documentation covers routing/grouping/inhibition, silences, notification integrations (email, Slack, PagerDuty, webhooks), and HA clustering."
    source_url: "https://prometheus.io/docs/alerting/latest/alertmanager/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official prometheus/alertmanager release v0.35.1 confirms latest stable version 0.35.1."
    source_url: "https://github.com/prometheus/alertmanager/releases/tag/v0.35.1"
    source_tier: "tier1_official_primary"
    version_scope: "0.35.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official prometheus/alertmanager releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/prometheus/alertmanager/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Alertmanager README routes alerts to receiver integrations such as email, PagerDuty, and OpsGenie."
    source_url: "https://raw.githubusercontent.com/prometheus/alertmanager/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Alertmanager release and Prometheus compatibility are not pinned here; check prometheus/alertmanager releases and pin Alertmanager/Prometheus versions together."
spec:
  interface: "daemon"
  install_methods: ["Docker images", "binaries", "Kubernetes manifests/Helm charts"]
  primary_workflows: ["receive alerts from Prometheus and group/deduplicate them", "route notifications by label trees to receivers", "apply inhibitions and operator silences", "cluster for HA with gossip membership"]
  config_files: ["alertmanager.yml (routers/receivers/inhibit rules)", "Prometheus alerting rules"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Alertmanager

## Overview
Alertmanager is the Prometheus project's Apache-2.0 alert-routing server: Prometheus fires alerts to it, and it groups, deduplicates, inhibits, and silences them before routing notifications to email, Slack, PagerDuty, Opsgenie, webhooks, and more. Runs clustered for HA, it is where 'alert fired' becomes 'exactly one notification to the right team' — declarative routing trees instead of alert-rule sprawl.

## When to use
- Your Prometheus alerts need grouping/dedup/inhibition/silences and routing to multiple notification channels with HA clustering you operate.

## When to avoid
- You already consolidated alerting in Grafana Unified Alerting or a SaaS (PagerDuty Opsgenesis-style routing), or have no Prometheus alerts to route.

## Installation and setup
Run Alertmanager (binary/container/Kubernetes per official docs) with a routing config, point Prometheus at it, and test-fire an alert:

```bash
docker run -p 9093:9093 -v ./alertmanager.yml:/etc/alertmanager.yml prom/alertmanager # example shape; verify image/flags in official docs
curl -s localhost:9093/-/healthy # verify endpoints in official docs
```

## Configuration and usage
Route by labels with conservative grouping; keep receiver credentials in secret files/env, not committed config:

```
route:
  group_by: ['alertname', 'cluster']
  receiver: default
  routes:
    - match: {severity: critical}
      receiver: pagerduty-prod # example shape; verify schema/secrets handling in official docs
```

## Limitations and trade-offs
- Notification routing only: Alertmanager knows nothing about dashboards, incidents, or on-call scheduling — pair with PagerDuty/Grafana/on-call tooling.
- HA clustering, gossip, and retention/silence state are yours to operate; a single replica is a paging single-point-of-failure.

## Security and trust
- Protect Alertmanager API/UI and config: silences and webhook secrets are incident-response power.
- Scope receiver credentials per service, use TLS/webhook signing where supported, and expire silences instead of permanent mute-by-default.

## Version notes
- Alertmanager follows semver alongside Prometheus; the exact latest stable release is not pinned — check GitHub releases and upgrade Prometheus/Alertmanager as a tested pair.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The prometheus/alertmanager repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Prometheus Alertmanager documentation covers routing/grouping/inhibition, silences, notification integrations (email, Slack, PagerDuty, webhooks), and HA clustering. | prometheus.io | 2026-12-11 |

**Unknowns:** Latest stable Alertmanager release and Prometheus compatibility are not pinned here; check prometheus/alertmanager releases and pin Alertmanager/Prometheus versions together.
