---
schema_version: "2.0.0"
id: "tech:kibana"
record_revision: 1
kind: "developer_tool"
name: "Kibana"
aliases: []
summary: "Elastic's browser-based data-visualisation and management interface for Elasticsearch data: Discover search, dashboards, canvas/maps, observability/security UIs, and stack administration against Elasticsearch clusters."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["observability", "analytics", "full-text-search", "self-hosted", "api-first"]
maintainer:
  name: "Elastic"
  type: "company"
  url: "https://www.elastic.co/"
external_ids:
  github_repo: "elastic/kibana"
links:
  official_site: "https://www.elastic.co/kibana"
  documentation: "https://www.elastic.co/guide/en/kibana/current/index.html"
  repository: "https://github.com/elastic/kibana"
  changelog: "https://github.com/elastic/kibana/releases"
  pricing: null
  security_advisories: null
license:
  spdx: AGPL-3.0-only OR SSPL-1.0 OR Elastic-2.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Core Kibana under Elastic's mixed source-available licences with paid Elastic subscriptions for advanced features; exact licence/plan boundary is not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Platinum
      price_usd_month: null
      summary: Subscription tier; no fixed monthly price shown. Provides the same support SLA as Enterprise, with a 99.95% Monthly Uptime SLA for Hosted and Serverless.
    - name: Enterprise
      price_usd_month: null
      summary: Subscription tier; no fixed monthly price shown. Provides the same support SLA as Platinum, with a 99.95% Monthly Uptime SLA for Hosted and Serverless.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Mixed upstream licensing (AGPLv3-only / SSPLv1 / Elastic License 2.0 triple, or Apache-2.0-compatible components per LICENSE.txt); single SPDX intentionally not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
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
      snapshot_path: "knowledge/versions/tech-kibana/7.md"
      migration_url: "https://endoflife.date/api/v1/products/kibana/releases/6"
      eol_at: '2026-01-15'
    - major: '8'
      status: unknown
      released_at: '2022-02-10'
    - major: '9'
      status: current
      released_at: '2025-04-15'
fit:
  use_when:
    - statement: "You store observability/search data in Elasticsearch and want Kibana Discover, dashboards, alerting UIs, APM/logs/metrics views, and stack management in one browser interface."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You standardise visualisation on Grafana across many backends, need an OSI-licensed single-SPDX UI, or have no Elasticsearch data to explore."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deepest native UI for Elasticsearch data (search, dashboards, observability/security apps), traded against Elastic-stack coupling and mixed-licence/subscription boundaries."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:elasticsearch"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Kibana requires an Elasticsearch cluster as its data/config backend; without Elasticsearch there is nothing for Kibana to visualise."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:grafana"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Elasticsearch-native visualisation/management alternative to Grafana for teams whose data and alerting already live in the Elastic Stack."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["tls_certificates", "elasticsearch_credentials", "outbound_network"]
  trust_notes: "Kibana sessions reach Elasticsearch with powerful read/admin rights: unique user roles, TLS, SSO where available, and audited saved-object/dashboard sharing."
evidence:
  - id: "ev-001"
    claim: "The elastic/kibana LICENSE.txt describes a triple licence (AGPLv3-only, SSPLv1, Elastic License 2.0) or Apache-2.0-compatible components; a single SPDX is not pinned here."
    source_url: "https://github.com/elastic/kibana/blob/main/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Elastic Kibana documentation covers installation/configuration, Discover, dashboards, observability/security applications, and connecting Kibana to Elasticsearch."
    source_url: "https://www.elastic.co/guide/en/kibana/current/index.html"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms elastic/kibana latest stable version 9.6.0 (accessed 2026-12-12)."
    source_url: https://github.com/elastic/kibana/releases/tag/v9.6.0
    source_tier: tier2_registry_advisory
    version_scope: "9.6.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:kibana: versions.tracked_majors (source: https://github.com/elastic/kibana/releases).'
    source_url: https://github.com/elastic/kibana/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:kibana: license.spdx (source: https://raw.githubusercontent.com/elastic/kibana/HEAD/LICENSE.txt).'
    source_url: https://raw.githubusercontent.com/elastic/kibana/HEAD/LICENSE.txt
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/kibana/releases/6). endoflife.date product ''kibana'' (https://endoflife.date/api/v1/products/kibana), latest cycle ''9.6'', observed 202…'
    source_url: https://endoflife.date/api/v1/products/kibana/releases/6
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:kibana: pricing.tiers (source: https://www.elastic.co/subscriptions).'
    source_url: https://www.elastic.co/subscriptions
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact licence/plan boundary per Kibana feature and artifact, latest stable release, and Elasticsearch version compatibility are not pinned here; check official Elastic licensing/docs."
spec:
  interface: "daemon"
  install_methods: ["official packages/tarballs", "Docker images", "Elastic Cloud / Kubernetes per Elastic docs"]
  primary_workflows: ["search/explore Elasticsearch data in Discover", "build dashboards and visualisations (Lens, maps, canvas)", "use Logs/Metrics/Traces and security UIs", "administer indices, users, and stack settings"]
  config_files: ["kibana.yml (server/Elasticsearch settings)", "keystore secrets (kibana-keystore)", "saved objects / dashboard exports"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Kibana

## Overview
Kibana is Elastic's browser interface to Elasticsearch: Discover for ad-hoc document search, Lens/dashboards/maps for visualisation, and Logs/Metrics/Traces plus Security applications on top of stack data, with index/user administration. It is served by a Node.js daemon and is inseparable from an Elasticsearch backend. Upstream licensing is multi-licence (AGPLv3/SSPL/Elastic-2.0 triple or Apache-compatible components), so this entry leaves SPDX null.

## When to use
- You store observability/search data in Elasticsearch and want Kibana Discover, dashboards, alerting UIs, APM/logs/metrics views, and stack management in one browser interface.

## When to avoid
- You standardise visualisation on Grafana across many backends, need an OSI-licensed single-SPDX UI, or have no Elasticsearch data to explore.

## Installation and setup
Install/run Kibana per official Elastic docs pointed at your Elasticsearch, then create a least-privilege user (never share the elastic superuser):

```bash
kibana --version # after installing per official Elastic docs; verify method there
# kibana.yml: server.host/port + elasticsearch.hosts (TLS/auth per docs); start service per docs
```

## Configuration and usage
Terminate TLS, set a publish URL, and inject Elasticsearch credentials from the keystore/environment — never commit passwords in kibana.yml:

```
# kibana.yml (example shape only; verify keys in official docs)
server.port: 5601
server.host: "0.0.0.0"
elasticsearch.hosts: ["https://es.example.com:9200"]
# elasticsearch.username/password via kibana-keystore or env, per docs
```

## Limitations and trade-offs
- Elastic-stack coupling: Kibana without Elasticsearch is an empty shell, and upgrades must pair Kibana/Elasticsearch versions.
- Mixed licensing/subscription gating spans features (see unknowns): verify licence/plan fit before embedding or redistributing.

## Security and trust
- Kibana roles can expose every index the backend identity can read: scope roles per team/index, enable audit/SSO, and review dashboard sharing.
- Protect kibana.yml/keystore and backend credentials like database root; rotate them and restrict admin UI network exposure.

## Version notes
- Kibana releases follow semver aligned with Elasticsearch; the exact latest stable and licence boundary are not pinned — check Elastic docs/releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The elastic/kibana LICENSE.txt describes a triple licence (AGPLv3-only, SSPLv1, Elastic License 2.0) or Apache-2.0-compatible components; a single SPDX is not pinned here. | github.com | 2026-12-11 |
| `ev-002` | Official Elastic Kibana documentation covers installation/configuration, Discover, dashboards, observability/security applications, and connecting Kibana to Elasticsearch. | elastic.co | 2026-12-11 |

**Unknowns:** Exact licence/plan boundary per Kibana feature and artifact, latest stable release, and Elasticsearch version compatibility are not pinned here; check official Elastic licensing/docs.
