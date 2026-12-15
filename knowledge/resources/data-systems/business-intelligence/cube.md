---
schema_version: "2.0.0"
id: "tech:cube"
record_revision: 3
kind: "cloud_service"
name: "Cube"
aliases: ["cube-js", "Cube Core"]
summary: "Open-source semantic layer (Apache-2.0 by default) defining metrics, dimensions, joins, and access rules once in code and exposing them via SQL, REST, and GraphQL APIs, with hosted Cube Cloud."
primary_category: "data-systems"
subcategory: "business-intelligence"
tags: ["managed-saas", "self-hosted", "open-source", "business-intelligence", "api-first", "free-tier"]
maintainer:
  name: "Cube"
  type: "company"
  url: "https://cube.dev"
external_ids:
  github_repo: "cube-js/cube"
links:
  official_site: "https://cube.dev"
  documentation: "https://docs.cube.dev/docs/introduction"
  repository: "https://github.com/cube-js/cube"
  changelog: "https://github.com/cube-js/cube/releases"
  pricing: "https://cube.dev/pricing"
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Cube Cloud has a free-forever plan; paid dedicated deployment is listed hourly (from $0.60/hour) plus per-seat charges, so no flat monthly tier is pinned here."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "Free forever plan for hobbyists/small projects (official pricing page accessed 2026-12-12)."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Cube Core is the maintained open-source semantic layer; Cube Cloud is the hosted commercial deployment of the same core."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.8.39"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2025-03-11"
fit:
  use_when:
    - statement: "You want metrics, joins, and access rules defined once in code and consumed consistently by BI tools, apps, or agents via APIs."
      evidence_ids: ["ev-003", "ev-005"]
  avoid_when:
    - statement: "You need a built-in end-user BI/dashboarding UI; Cube is a headless semantic layer, not a dashboard product."
      evidence_ids: ["ev-003", "ev-005"]
  tradeoffs:
    - statement: "Governed metrics portable between open-source Cube Core and Cube Cloud, traded against modelling/ops work and hourly cloud infrastructure pricing."
      evidence_ids: ["ev-001", "ev-002", "ev-003"]
relationships:
  - target_id: "tech:lightdash"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: Cube semantic models can feed Lightdash dashboards; Cube governs metrics, Lightdash renders dbt-based analytics.
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:snowflake"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cube Core works with Snowflake as a cloud data warehouse data source."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cube Core works with Postgres as an application database data source."
    status: "verified"
    evidence_ids: ["ev-008"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["warehouse_credentials", "api_token", "outbound_network"]
  trust_notes: "Cube applies access policies over warehouse data: scope API tokens per use, keep warehouse credentials least-privilege, and review security contexts pushed into queries."
evidence:
  - id: "ev-001"
    claim: "The cube-js/cube LICENSE states source is covered by Apache-2.0 or MIT, with Apache-2.0 as the default unless a header/package states otherwise."
    source_url: "https://github.com/cube-js/cube/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official Cube pricing lists a free-forever plan and dedicated deployment from $0.60/hour with per-seat charges on paid tiers."
    source_url: "https://cube.dev/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Cube documentation describes an open-source semantic layer (Cube Core) centralising metrics, joins, access rules, and caching for BI and embedded analytics."
    source_url: "https://docs.cube.dev/docs/introduction"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "GitHub releases page latest release was v1.8.39 when accessed on 2026-12-12."
    source_url: "https://github.com/cube-js/cube/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.8.39"
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "The cube-js/cube README states Cube Core exposes the semantic layer through SQL, REST, and GraphQL APIs and is headless (no UI of its own)."
    source_url: "https://github.com/cube-js/cube/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-12"
  - id: "ev-006"
    claim: "Official cube-js/cube releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/cube-js/cube/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Cube README states Cube Core works with cloud data warehouses including Snowflake."
    source_url: "https://github.com/cube-js/cube/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Cube README states Cube Core works with application databases including Postgres."
    source_url: "https://github.com/cube-js/cube/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Paid Cube Cloud seat/infrastructure combinations were not pinned to one monthly price because pricing mixes hourly infrastructure and per-seat charges."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["SQL", "REST", "GraphQL"]
  auth_methods: ["api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free forever cloud plan; Cube Core open source is self-hostable"
  data_portability: "Semantic models defined in code port between Cube Core and Cube Cloud; deployed cloud configuration needs re-creation"
---

# Cube

## Overview
Cube is an open-source semantic layer (Cube Core, Apache-2.0 by default): engineers define metrics, dimensions, joins, and access rules once in code, and Cube serves them with caching and policy enforcement through SQL, REST, and GraphQL APIs. Cube Cloud is the hosted deployment; Cube itself ships no end-user dashboard UI.

## When to use
- You want metrics, joins, and access rules defined once in code and consumed consistently by BI tools, apps, or agents via APIs.

## When to avoid
- You need a built-in end-user BI/dashboarding UI; Cube is a headless semantic layer, not a dashboard product.

## Installation and setup
Self-host Cube Core from the repository, point it at your warehouse, and define a semantic model; or create a Cube Cloud deployment and model there:

```bash
# Self-hosted: clone cube-js/cube and follow its deployment docs; models deploy unchanged to Cube Cloud.
```

## Configuration and usage
Data engineers commit the semantic model (metrics, dimensions, joins, access rules) to code; downstream tools query it via SQL/REST/GraphQL. Cube applies the model's access policies and caching before querying the warehouse.

## Limitations and trade-offs
- Metrics quality depends on modelling discipline: Cube governs definitions, not their business correctness.
- Cube Cloud charges combine hourly infrastructure with per-seat fees, so monthly cost depends on deployment shape.

## Security and trust
- Scope API tokens per consuming application and keep warehouse credentials least-privilege.
- Review security contexts/access rules in the model; a permissive rule exposes governed data to every consumer.

## Version notes
- Self-hosted releases are pinned here at `1.8.39` from the GitHub releases page (accessed 2026-12-12); Cube Cloud rolls separately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LICENSE: Apache-2.0 or MIT, Apache-2.0 by default. | github.com | 2026-12-12 |
| `ev-002` | Official pricing lists a free-forever plan and dedicated deployment from $0.60/hour. | cube.dev | 2026-12-12 |
| `ev-003` | Official docs describe Cube Core semantic layer for BI/embedded analytics. | docs.cube.dev | 2026-12-12 |
| `ev-004` | GitHub releases latest was v1.8.39 when accessed. | github.com | 2026-12-12 |
| `ev-005` | README states SQL/REST/GraphQL APIs; Cube Core is headless (no UI). | github.com | 2026-12-12 |

**Unknowns:** Paid Cube Cloud seat/infrastructure combinations were not pinned to one monthly price because pricing mixes hourly infrastructure and per-seat charges.
