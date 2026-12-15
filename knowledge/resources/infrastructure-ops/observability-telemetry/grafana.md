---
schema_version: "2.0.0"
id: "tech:grafana"
record_revision: 2
kind: "developer_tool"
name: "Grafana"
aliases: []
summary: "Open-source observability platform visualising metrics, logs, and traces from Prometheus, Loki, Tempo, and other sources through dashboards and alerts."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["open-source", "self-hosted", "observability", "metrics", "analytics"]
maintainer:
  name: "Grafana Labs"
  type: "company"
  url: "https://grafana.com"
external_ids:
  github_repo: "grafana/grafana"
links:
  official_site: "https://grafana.com"
  documentation: "https://grafana.com/docs/grafana/latest/"
  repository: "https://github.com/grafana/grafana"
  changelog: "https://github.com/grafana/grafana/releases"
  pricing: "https://grafana.com/pricing/"
  security_advisories: "https://github.com/grafana/grafana/security/advisories"
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Grafana OSS is AGPL-3.0-only and free to self-host; Grafana Cloud and Enterprise features are commercial."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["Go", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Distinguish AGPL-3.0 Grafana OSS from Grafana Cloud/Enterprise offerings sold by Grafana Labs."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "13.4.0"
  lts: null
  tracked_majors:
    - major: '9'
      status: eol
      released_at: '2023-09-05'
      eol_at: '2024-05-14'
    - major: '10'
      status: eol
      released_at: '2023-08-31'
      snapshot_path: "knowledge/versions/tech-grafana/10.md"
      migration_url: "https://endoflife.date/api/v1/products/grafana/releases/9.5"
      eol_at: '2025-06-05'
    - major: '11'
      status: eol
      released_at: '2024-05-14'
      snapshot_path: "knowledge/versions/tech-grafana/11.md"
      migration_url: "https://endoflife.date/api/v1/products/grafana/releases/9.5"
      eol_at: '2026-06-25'
    - major: '12'
      status: maintenance
      released_at: '2025-05-05'
    - major: '13'
      status: current
      released_at: '2026-04-17'
fit:
  use_when:
    - statement: "You need dashboards and alerting over Prometheus metrics, Loki logs, and traces from many sources in one queryable UI."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need raw metric storage/alert evaluation (Prometheus) with no visualisation layer, or licence policy forbids AGPL-3.0."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Best-in-class multi-source dashboards, traded against AGPL-3.0 obligations and operating provisioning/access control yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:prometheus"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Grafana queries Prometheus through its native datasource and ships with Prometheus-focused dashboards and alerting."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:loki"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Grafana queries Loki logs through its built-in Loki data source."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:tempo"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Grafana visualizes Tempo traces through its preinstalled Tempo data source."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["datasource_credentials", "outbound_network"]
  trust_notes: "Grafana admins can reach every connected datasource: enforce SSO/least-privilege roles, scope datasource permissions, and keep provisioning secrets out of Git."
evidence:
  - id: "ev-001"
    claim: "The grafana/grafana repository publishes Grafana OSS under the AGPL-3.0-only license on GitHub."
    source_url: "https://github.com/grafana/grafana"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Grafana documentation covers dashboards, datasources (Prometheus, Loki, Tempo), alerting, and provisioning."
    source_url: "https://grafana.com/docs/grafana/latest/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official grafana/grafana release v13.4.0 publishes version 13.4.0."
    source_url: "https://github.com/grafana/grafana/releases/tag/v13.4.0"
    source_tier: "tier1_official_primary"
    version_scope: "13.4.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official grafana/grafana releases page publishes the 13.x release history used for tracked majors."
    source_url: "https://github.com/grafana/grafana/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official grafana/grafana releases page publishes the tracked Grafana release history including older majors."
    source_url: "https://github.com/grafana/grafana/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Grafana documentation describes the built-in Loki data source in Grafana for querying and visualizing logs."
    source_url: "https://grafana.com/docs/grafana/latest/datasources/loki/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Grafana documentation states Grafana ships preinstalled with the Tempo data source for Grafana Tempo traces."
    source_url: "https://grafana.com/docs/grafana/latest/datasources/tempo/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Grafana release number is not pinned in this entry; check grafana/grafana releases before pinning."
spec:
  interface: "browser"
  install_methods: ["docker image grafana/grafana", "apt/rpm packages", "Helm chart"]
  primary_workflows: ["dashboard_visualisation", "multi_datasource_querying", "alerting", "provisioning"]
  config_files: ["grafana.ini", "provisioning/"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Grafana

## Overview
Grafana is an open-source observability visualisation platform that queries metrics, logs, and traces from Prometheus, Loki, Tempo, and dozens of other datasources behind one dashboard/alerting UI. Dashboards are JSON intended for Git provisioning, and Explore correlates signals around a single investigation. Grafana OSS is AGPL-3.0-only; Grafana Cloud is the managed commercial counterpart.

## When to use
- You need dashboards and alerting over Prometheus metrics, Loki logs, and traces from many sources in one queryable UI.

## When to avoid
- You only need raw metric storage/alert evaluation (Prometheus) with no visualisation layer, or licence policy forbids AGPL-3.0.

## Installation and setup
Open `http://localhost:3000` for the first-run admin setup, then add Prometheus/Loki datasources. Persist `/var/lib/grafana` in a volume for production.

```bash
docker run -d --name grafana -p 127.0.0.1:3000:3000 grafana/grafana
```

## Configuration and usage
Provision datasources declaratively instead of click-configuring them (file above: `provisioning/datasources/prometheus.yaml`):

```yaml
apiVersion: 1
datasources:
  - name: Prometheus
    type: prometheus
    access: proxy
    url: http://prometheus:9090
    isDefault: true
    editable: true
```

## Limitations and trade-offs
- Grafana stores no telemetry itself; long-term retention and querying depend on your Prometheus/Loki/Tempo backends.
- AGPL-3.0 terms apply to modified/distributed Grafana OSS code; Enterprise features are separately licensed.

## Security and trust
- Put Grafana behind SSO, disable anonymous admin, and scope datasource access per team; dashboard viewers can often query sensitive telemetry.
- Rotate datasource credentials and audit API-key usage; treat exported dashboards as internal documents.

## Version notes
- Grafana releases frequently on the 11.x/12.x-era lines; the exact latest stable release is not pinned in this entry — check GitHub releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The grafana/grafana repository publishes Grafana OSS under the AGPL-3.0-only license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Grafana documentation covers dashboards, datasources (Prometheus, Loki, Tempo), alerting, and provisioning. | grafana.com | 2026-12-11 |

**Unknowns:** Latest stable Grafana release number is not pinned in this entry; check grafana/grafana releases before pinning.
