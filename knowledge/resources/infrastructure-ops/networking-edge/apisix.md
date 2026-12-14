---
schema_version: "2.0.0"
id: "tech:apisix"
record_revision: 1
kind: "developer_tool"
name: "Apache APISIX"
aliases: ["APISIX"]
summary: "Cloud-native API gateway built on NGINX/OpenResty providing dynamic routing, load balancing, plugin-based auth and rate limiting, and declarative configuration via Admin API or files."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "self-hosted", "reverse-proxy", "api-first", "extensible", "kubernetes"]
maintainer:
  name: "Apache Software Foundation"
  type: "foundation"
  url: "https://apisix.apache.org/"
external_ids:
  github_repo: "apache/apisix"
links:
  official_site: "https://apisix.apache.org/"
  documentation: "https://apisix.apache.org/docs/apisix/"
  repository: "https://github.com/apache/apisix"
  changelog: "https://github.com/apache/apisix/releases"
  pricing: null
  security_advisories: "https://github.com/apache/apisix/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source gateway free to self-host; commercial enterprise distributions/support are separate vendor offerings."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Lua", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache APISIX (this entry) is the open-source gateway; commercial APISIX Enterprise offerings are separate products."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.21.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-06-04'
    - major: '1'
      status: eol
      released_at: '2020-01-15'
      snapshot_path: "knowledge/versions/tech-apisix/1.md"
      migration_url: "https://api.github.com/repos/apache/apisix/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2020-10-28'
      snapshot_path: knowledge/versions/tech-apisix/2.md
      migration_url: https://endoflife.date/api/v1/products/apache-apisix/releases/2.15
      eol_at: '2023-03-03'
    - major: '3'
      status: current
      released_at: '2022-11-02'
fit:
  use_when:
    - statement: "You need a dynamic API gateway with hot-reload routing, rich plugins (auth, rate limiting, observability), and Admin API or declarative config."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need a simple reverse proxy with automatic TLS, or a service mesh data plane rather than a north-south API gateway."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Plugin-rich, dynamically reconfigurable gateway on NGINX, traded against Lua/OpenResty plugin complexity and etcd/standalone mode choices."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kong"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Apache-2.0 API-gateway alternative to Kong Gateway with Admin API/declarative routing and plugin policies."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nginx"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "APISIX runs on NGINX/OpenResty internally; its data plane inherits NGINX request handling and balancer behaviour."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "admin_api_access", "outbound_network"]
  trust_notes: "The APISIX Admin API (9180) can rewrite all routing: change the default admin key, bind Admin API to trusted networks only, and review plugins as privileged request-path code."
evidence:
  - id: "ev-001"
    claim: "The apache/apisix repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/apache/apisix/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Apache APISIX documentation covers routes/upstreams, plugins, Admin API, standalone declarative config, and Kubernetes deployment."
    source_url: "https://apisix.apache.org/docs/apisix/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms apache/apisix latest stable version 3.21.0 (accessed 2026-12-12)."
    source_url: https://github.com/apache/apisix/releases/tag/3.21.0
    source_tier: tier2_registry_advisory
    version_scope: "3.21.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:apisix: versions.tracked_majors (source: https://github.com/apache/apisix/releases).'
    source_url: https://github.com/apache/apisix/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/apache-apisix/releases/2.15). endoflife.date product ''apache-apisix'' (https://endoflife.date/api/v1/products/apache-apisix), latest c…'
    source_url: https://endoflife.date/api/v1/products/apache-apisix/releases/2.15
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/apache/apisix/releases?per_page=100&page=1). github releases apache/apisix: major 0 last tag v0.9 published 2019-11-15; major 3 first tag 3.0.0…'
    source_url: https://api.github.com/repos/apache/apisix/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable Apache APISIX release number is not pinned here; check apache/apisix releases before pinning images/charts."
spec:
  interface: "daemon"
  install_methods: ["Docker image apache/apisix", "Helm chart", "OS packages / source build"]
  primary_workflows: ["dynamic HTTP routing and load balancing", "plugin policies (auth/rate limiting)", "Admin API live reconfiguration", "standalone declarative configuration"]
  config_files: ["config.yaml", "apisix.yaml (standalone mode)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Apache APISIX

## Overview
Apache APISIX is the Apache-2.0 API gateway built on NGINX/OpenResty: `Routes` bind URIs/methods to `Upstreams` (load balancing, health checks, retries), and plugins attach authentication, rate limiting, transforms, and observability at route/service/consumer scope. Configuration is applied live through the Admin API (backed by etcd) or fully declaratively in standalone mode from `apisix.yaml`, and it deploys via Docker, packages, or Helm on Kubernetes.

## When to use
- You need a dynamic API gateway with hot-reload routing, rich plugins (auth, rate limiting, observability), and Admin API or declarative config.

## When to avoid
- You only need a simple reverse proxy with automatic TLS, or a service mesh data plane rather than a north-south API gateway.

## Installation and setup
For evaluation, run the standalone image with a declarative file mounted; change all default keys before any shared deployment:

```bash
docker run -d --name apisix -p 9080:9080 apache/apisix
curl -s http://127.0.0.1:9080/ | head -c 200
```

## Configuration and usage
Standalone `apisix.yaml` declares routes and upstreams version-by-version in Git:

```yaml
routes:
  - uri: /get
    upstream:
      type: roundrobin
      nodes:
        "example.com:80": 1
```

## Limitations and trade-offs
- The etcd-backed and standalone configuration models behave differently; pick one deliberately and test reload/rollback paths.
- Lua/OpenResty plugin development is specialised, and third-party plugins run on every request with full data-plane trust.

## Security and trust
- Never expose the Admin API publicly — the sample default key is public knowledge; set unique keys and bind to management networks.
- Vet plugins and upstream TLS settings in review; a misconfigured route can bypass auth or leak internal services.

## Version notes
- Apache APISIX follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning images or charts.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The apache/apisix repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Apache APISIX documentation covers routes/upstreams, plugins, Admin API, standalone declarative config, and Kubernetes deployment. | apisix.apache.org | 2026-12-11 |

**Unknowns:** Latest stable Apache APISIX release number is not pinned here; check apache/apisix releases before pinning images/charts.
