---
schema_version: "2.0.0"
id: "tech:electric"
record_revision: 1
kind: "developer_tool"
name: "ElectricSQL"
aliases: ["Electric"]
summary: "Open-source local-first sync engine that replicates PostgreSQL changes into local embedded databases for offline-capable applications."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source", "self-hosted", "local-first", "sql", "postgresql", "distributed-systems"]
maintainer: {name: "ElectricSQL", type: "company", url: "https://electric-sql.com"}
external_ids: {github_repo: "electric-sql/electric"}
links: {official_site: "https://electric-sql.com", documentation: "https://electric-sql.com/docs", repository: "https://github.com/electric-sql/electric", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Apache-2.0 open-source sync engine; any hosted Electric cloud pricing was not verified in this revision."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: PAYG
      price_usd_month: 0
      summary: 'Pay as you go; $1 per 1M writes and $0.10 per GB-month of retention. Usage under $5/month is waived. Limits: 10 databases and 50 users per workspace.'
    - name: Pro
      price_usd_month: 249
      summary: '$249/month, acting as prepaid usage credit; 10% discount ($0.90 per 1M writes and $0.09 per GB-month of retention). Limits: 50 databases and 50 users per workspace.'
    - name: Scale
      price_usd_month: 1999
      summary: '$1,999/month, acting as prepaid usage credit, with a 6-month commitment; 20% discount ($0.80 per 1M writes and $0.08 per GB-month of retention). Limits: 200 databases and 50 users per workspace.'
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing and commitment; custom usage rates. Unlimited databases and users per workspace; custom support and SLAs.
platforms: ["linux", "macos", "windows", "cloud", "browser"]
languages: ["TypeScript", "SQL"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "Your Postgres-backed app needs offline-capable local data synced incrementally to browsers or embedded clients.", evidence_ids: ["ev-002"]}
    - {statement: "You want shape-based replication from PostgreSQL logical replication instead of polling or websocket fan-out code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your source of truth is not PostgreSQL, or you only need one-way pub/sub messaging between servers.", evidence_ids: ["ev-002"]}
    - {statement: "You need a general message broker for ephemeral events with no relational state to sync.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Electric simplifies local-first Postgres sync, but writes, conflict policy, and auth still belong in your application schema and API.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:postgresql", relation: "requires", status: "conditional", conditions: "Electric replicates from PostgreSQL using logical replication slots configured on the source database.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sqlite", relation: "works_with", status: "conditional", conditions: "Synced shapes are commonly materialized into local SQLite or embedded stores on clients.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Electric connects directly to PostgreSQL replication: scope its database user minimally, authorize shape access server-side, and serve clients over TLS."
evidence:
  - {id: "ev-001", claim: "ElectricSQL is distributed under the Apache License 2.0 in the electric-sql/electric repository on GitHub.", source_url: "https://github.com/electric-sql/electric", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official ElectricSQL documentation covers Postgres logical replication, shapes, the HTTP sync API, and client integration patterns.", source_url: "https://electric-sql.com/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - id: ev-003
    claim: 'Staging draft evidence: context draft applied to tech:electric: pricing.tiers (source: https://electric.ax/pricing).'
    source_url: https://electric.ax/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable Electric version was not verified in this revision; check the official Electric releases."
  - "Hosted Electric cloud pricing, limits, and Postgres version support details were not verified in this revision."
spec:
  interface: "daemon"
  install_methods: ["Docker", "Docker Compose"]
  primary_workflows: ["replicate PostgreSQL row changes from logical replication", "serve shapes over HTTP to sync clients", "materialize synced data into local embedded stores"]
---

# ElectricSQL

## Overview
ElectricSQL (Electric) is a local-first sync engine that replicates changes from PostgreSQL into local embedded databases. Electric tails the Postgres write-ahead log through logical replication and serves incrementally syncable shapes over HTTP, so clients can work offline against local data.

## When to use
- Collaborative or offline-capable apps backed by PostgreSQL.
- Browser and mobile clients that need fast local reads with background sync.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Non-Postgres sources of truth or pure ephemeral pub/sub messaging.
- Apps that cannot accept eventual local-store consistency semantics.

## Installation and setup
Run Electric with Docker against a PostgreSQL database with logical replication enabled (replace the connection string):

```bash
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://electric:p@ssw0rd@db:5432/app" \
  ghcr.io/electric-sql/electric:latest
```

## Configuration and usage
Stream a shape for one table over the HTTP API (consumer code tracks the handle/offset):

```bash
curl "http://localhost:3000/v1/shape?table=public.notes"
```

## Limitations and trade-offs
- Writes and conflict resolution remain application responsibilities; Electric syncs data, not business rules.
- Shape definitions and liveness filters need careful design as data grows.
- Postgres logical replication imposes WAL and slot retention duties on the source database.

## Security and trust
- Electric connects directly to PostgreSQL replication: scope its database user minimally, authorize shape access server-side, and serve clients over TLS.
- Never expose unrestricted shapes containing other tenants' rows to clients.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Electric and Postgres versions must remain compatible; pin Electric and database versions and test replication upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | ElectricSQL is distributed under the Apache License 2.0 in the electric-sql/electric repository on GitHub. | https://github.com/electric-sql/electric | 2026-12-11 |
| `ev-002` | Official ElectricSQL documentation covers Postgres logical replication, shapes, the HTTP sync API, and client integration patterns. | https://electric-sql.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable Electric version was not verified in this revision; check the official Electric releases. Hosted Electric cloud pricing, limits, and Postgres version support details were not verified in this revision.
