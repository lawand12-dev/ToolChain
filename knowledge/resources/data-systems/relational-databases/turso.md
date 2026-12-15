---
schema_version: "2.0.0"
id: tech:turso
record_revision: 2
kind: database_engine
name: "Turso (libSQL)"
aliases: ["libSQL", "Turso Database"]
summary: "SQLite-compatible database built on libSQL, usable embedded locally or as a replicated distributed database with HTTP access."
primary_category: data-systems
subcategory: relational-databases
tags: ["sqlite", "sql", "embedded", "edge-compatible", "acid"]
maintainer:
  name: "Turso"
  type: company
  url: "https://turso.tech"
external_ids:
  github_repo: tursodatabase/libsql
links:
  official_site: "https://turso.tech"
  documentation: "https://docs.turso.tech"
  repository: "https://github.com/tursodatabase/libsql"
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "libSQL is MIT-licensed and free to embed or self-host; Turso Cloud managed databases are billed by the vendor."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0/month; 100 databases, 5GB storage, 500 million monthly rows read, 10 million monthly rows written, and 3GB monthly syncs.
    - name: Developer
      price_usd_month: 4.99
      summary: $4.99/month; unlimited databases, 9GB storage, 2.5 billion monthly rows read, 25 million monthly rows written, and 10GB monthly syncs; usage above included amounts is billed per unit.
    - name: Scaler
      price_usd_month: 24.92
      summary: $24.92/month; unlimited databases, 24GB storage, 100 billion monthly rows read, 100 million monthly rows written, and 24GB monthly syncs; usage above included amounts is billed per unit.
    - name: Pro
      price_usd_month: 416.58
      summary: $416.58/month; unlimited databases, 50GB storage, 250 billion monthly rows read, 250 million monthly rows written, and 100GB monthly syncs; usage above included amounts is billed per unit.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; unlimited databases, 50GB storage, 250 billion monthly rows read, 250 million monthly rows written, and 100GB monthly syncs.
platforms: ["linux", "macos", "windows", "cloud", "edge"]
languages: ["SQL", "Rust"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.24.32"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-09-06"
fit:
  use_when:
    - {statement: "You need an embedded SQLite-like database for a CLI, desktop, or edge app with later sync to a hosted replica.", evidence_ids: ["ev-002"]}
    - {statement: "You want SQLite ergonomics with built-in replication primitives instead of hand-rolled file sync.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a client-server relational database with complex multi-writer transactions across regions.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Replication and sync semantics are libSQL-specific; migrating back to plain SQLite files needs care.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:sqlite, relation: alternative_to, status: conditional, conditions: "libSQL extends SQLite with replication and server modes while keeping SQLite compatibility.", evidence_ids: ["ev-002"]}
  - {target_id: tech:drizzle-orm, relation: works_with, status: conditional, conditions: "Drizzle supports libSQL/Turso as a SQLite dialect target.", evidence_ids: ["ev-002"]}
  - target_id: "tech:prisma"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Prisma runs on @libsql/client per official Turso SDK documentation, so Prisma can target Turso and libSQL."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "For hosted databases use auth tokens over HTTPS and never commit them; embedded files need normal file permissions."
lock_in:
  level: low
  notes: "SQLite-compatible files and SQL keep data portable; replication is libSQL-specific."
evidence:
  - {id: ev-001, claim: "libSQL LICENSE.md on GitHub contains the short permissive MIT license text for the libSQL codebase.", source_url: "https://github.com/tursodatabase/libsql/blob/main/LICENSE.md", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Turso documentation describes libSQL embedded databases, replication, and Turso Cloud features.", source_url: "https://docs.turso.tech", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.24.32 confirmed via Official libSQL GitHub releases: 'libsql-server-v0.24.32' marked Latest, the newest entry in the repo's release train. (accessed 2026-12-12).", "source_url": "https://github.com/tursodatabase/libsql/releases", "source_tier": "tier1_official_primary", "version_scope": "0.24.32", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official tursodatabase/libsql releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/tursodatabase/libsql/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:turso: pricing.tiers (source: https://turso.tech/pricing).'
    source_url: https://turso.tech/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official Turso SDK documentation states Prisma runs on @libsql/client with production-ready support."
    source_url: "https://docs.turso.tech/sdk/introduction"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact Turso Cloud pricing and replication guarantees were not verified in this record."
spec:
  data_model: "relational"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["embedded", "self_hosted", "managed"]
  wire_protocol: "SQLite file format and libSQL HTTP protocol"
---

# Turso (libSQL)

## Overview
Turso is built on libSQL, an open-source evolution of SQLite with replication, vector search, and server modes. The same database can run embedded locally or as a cloud-replicated database accessed over HTTP.

## When to use
- You need an embedded SQLite-like database for a CLI, desktop, or edge app with later sync to a hosted replica.
- You want SQLite ergonomics with built-in replication primitives instead of hand-rolled file sync.

## When to avoid
- You need a client-server relational database with complex multi-writer transactions across regions.

## Installation and setup
```bash
npm install @turso/libsql
```

## Configuration and usage
```typescript
import { createClient } from "@turso/libsql";
const db = createClient({ url: "file:local.db" });
await db.execute("CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, body TEXT)");
```

## Limitations and trade-offs
- Replication and sync semantics are libSQL-specific; migrating back to plain SQLite files needs care.
- Cloud and embedded deployments behave differently under concurrent writers; test write patterns early.

## Security and trust
- For hosted databases use auth tokens over HTTPS and never commit them; embedded files need normal file permissions.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | libSQL MIT license | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact Turso Cloud pricing and replication guarantees were not verified in this record.
