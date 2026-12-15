---
schema_version: "2.0.0"
id: "tech:hasura"
record_revision: 2
kind: "cloud_service"
name: "Hasura GraphQL Engine"
aliases: ["Hasura", "Hasura DDN"]
summary: "Hasura GraphQL Engine instantly exposes data sources such as PostgreSQL and other databases as a GraphQL API with fine-grained permissions, actions, and event triggers."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source", "self-hosted", "graphql", "postgresql", "sql", "api-first"]
maintainer: {name: "Hasura", type: "company", url: "https://hasura.io"}
external_ids: {github_repo: "hasura/graphql-engine"}
links: {official_site: "https://hasura.io", documentation: "https://hasura.io/docs/", repository: "https://github.com/hasura/graphql-engine", changelog: null, pricing: "https://hasura.io/pricing", security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open-source engine can be self-hosted; Hasura Cloud/DDN plans are commercial and were not verified in this revision."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: DDN Base
      price_usd_month: null
      summary: Starting at $5 per active model/month (usage-based, not a fixed monthly price); for a single team building a business-critical supergraph. Unlimited supergraph developers; API requests and concurrent API users have no limit; observability r
platforms: ["linux", "macos", "windows", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hasura V2 engine is the open-source line; V3/DDN is the successor data-delivery stack in the same repository."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.51.9"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2019-12-17"
    - major: '2'
      status: current
      released_at: "2021-06-23"
fit:
  use_when:
    - {statement: "You have PostgreSQL (or other supported data sources) and want instant GraphQL with permission rules instead of hand-written resolvers.", evidence_ids: ["ev-002"]}
    - {statement: "Your team wants event triggers, cron triggers, actions, and remote-schema stitching around a data API.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need fully custom resolver orchestration or a non-GraphQL API; Hasura is a data-source GraphQL engine.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot accept Hasura metadata/permissions as a layer between clients and your databases.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Hasura removes resolver boilerplate for data APIs, but permission modelling and metadata management become the central design work.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "works_with", status: "verified", conditions: "Hasura connects to PostgreSQL data sources and generates GraphQL over tracked tables.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:graphql", relation: "works_with", status: "verified", conditions: "Hasura serves a GraphQL API generated from connected data sources.", evidence_ids: ["ev-002"]}
  - target_id: "tech:mongodb"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hasura V3/DDN connects MongoDB data sources via data connectors; the tracked record line is V2, so MongoDB support applies to V3."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["database_access", "network_access"]
  trust_notes: "Hasura admin secrets and JWT/webhook auth are the trust boundary; scope roles/permissions per table and never expose the admin secret publicly."
evidence:
  - {id: "ev-001", claim: "Hasura GraphQL Engine repository (hasura/graphql-engine) contains the open-source engine, with V2 as the stable line and V3/DDN in the v3 folder.", source_url: "https://github.com/hasura/graphql-engine", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Hasura documentation covers connecting data sources, tracked tables, permissions, actions, remote schemas, and deployment.", source_url: "https://hasura.io/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official hasura/graphql-engine release v2.51.9 publishes version 2.51.9.", source_url: "https://github.com/hasura/graphql-engine/releases/tag/v2.51.9", source_tier: "tier1_official_primary", version_scope: "2.51.9", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official hasura/graphql-engine releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/hasura/graphql-engine/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:hasura: pricing.tiers (source: https://hasura.io/docs/3.0/reference/pricing/).'
    source_url: https://hasura.io/docs/3.0/reference/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official Hasura repository README states Hasura V3 supports PostgreSQL, MongoDB, ClickHouse, and MS SQL Server data sources."
    source_url: "https://github.com/hasura/graphql-engine/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable V2 patch was not verified in this revision; check official Hasura releases."
  - "Current Hasura Cloud/DDN pricing, limits, and V2-versus-DDN licensing for new deployments were not verified here."
spec:
  service_model: "baas"
  self_hostable: true
  api_styles: ["GraphQL", "REST (data APIs via actions/config)", "Webhooks"]
  auth_methods: ["jwt", "admin_secret_api_key", "webhook_auth", "session_variables"]
  free_tier_limits: null
  data_portability: "Data stays in your databases; Hasura metadata/configuration can be exported from the service."
---

# Hasura GraphQL Engine

## Overview
Hasura GraphQL Engine connects to data sources such as PostgreSQL and instantly generates a GraphQL API over tracked tables and relationships. Permissions are declared per role in Hasura metadata, and the engine adds actions for custom business logic, event/cron triggers, and remote schemas. V2 is the open-source stable line; the repository also carries the V3/DDN successor stack.

## When to use
- You have PostgreSQL (or other supported data sources) and want instant GraphQL with permission rules instead of hand-written resolvers.
- Your team wants event triggers, cron triggers, actions, and remote-schema stitching around a data API.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- You need fully custom resolver orchestration or a non-GraphQL API; Hasura is a data-source GraphQL engine.
- You cannot accept Hasura metadata/permissions as a layer between clients and your databases.

## Installation and setup
Run the self-hosted engine with Docker (set a strong admin secret in real deployments):

```bash
docker run -d -p 8080:8080 -e HASURA_GRAPHQL_DATABASE_URL=postgres://postgres:password@host.docker.internal:5432/app hasura/graphql-engine:latest
```

## Configuration and usage
```bash
docker run -d \
  -p 8080:8080 \
  -e HASURA_GRAPHQL_ADMIN_SECRET=change-me \
  -e HASURA_GRAPHQL_DATABASE_URL=postgres://postgres:password@host:5432/app \
  hasura/graphql-engine:latest
```

## Limitations and trade-offs
- Hasura removes resolver boilerplate for data APIs, but permission modelling and metadata management become the central design work.
- Hasura Cloud/DDN commercial terms differ from the open-source V2 engine; verify which line you are adopting.
- Effective authorization depends on correctly modelled Hasura permissions plus database-level constraints.

## Security and trust
- Hasura admin secrets and JWT/webhook auth are the trust boundary; scope roles/permissions per table and never expose the admin secret publicly.
- Keep admin secret/JWT signing config secret, define least-privilege roles, enable TLS in front of the engine, and track Hasura security releases.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Hasura V2 remains the stable open-source engine line in hasura/graphql-engine; verify V2 patch releases and DDN migration guidance before new adoption.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Hasura GraphQL Engine repository (hasura/graphql-engine) contains the open-source engine, with V2 as the stable line and V3/DDN in the v3 folder. | https://github.com/hasura/graphql-engine | 2026-12-11 |
| `ev-002` | Official Hasura documentation covers connecting data sources, tracked tables, permissions, actions, remote schemas, and deployment. | https://hasura.io/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable V2 patch was not verified in this revision; check official Hasura releases. Current Hasura Cloud/DDN pricing, limits, and V2-versus-DDN licensing for new deployments were not verified here.
