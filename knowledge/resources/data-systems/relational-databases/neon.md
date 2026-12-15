---
schema_version: "2.0.0"
id: tech:neon
record_revision: 2
kind: database_engine
name: "Neon"
aliases: ["Neon Postgres"]
summary: "Serverless hosted PostgreSQL platform separating storage and compute, with autoscaling, database branching, and instant restore for modern applications."
primary_category: data-systems
subcategory: relational-databases
tags: ["postgresql", "sql", "serverless", "managed-saas", "acid"]
maintainer:
  name: "Neon"
  type: company
  url: "https://neon.tech"
external_ids:
  github_repo: neondatabase/neon
links:
  official_site: "https://neon.tech"
  documentation: "https://neon.tech/docs"
  repository: "https://github.com/neondatabase/neon"
license:
  spdx: "Apache-2.0"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: usage_based
  summary: "Hosted Neon platform is a commercial service; current pricing tiers and limits were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free plan for prototypes, side projects, and small teams
    - name: Launch
      price_usd_month: null
      summary: Usage-based pricing for startups and growing teams
    - name: Scale
      price_usd_month: null
      summary: Usage-based pricing for production-grade workloads and larger companies
platforms: ["cloud"]
languages: ["SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You want managed PostgreSQL with autoscaling and branching without operating database servers yourself.", evidence_ids: ["ev-002"]}
    - {statement: "You need ephemeral or preview databases branched from production data for development and testing.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You must self-host the database on infrastructure you control or data-residency rules forbid the hosted platform.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Hosted platform and storage engine components have different openness; review data residency and export paths before adopting.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: works_with, status: conditional, conditions: "Neon exposes standard PostgreSQL wire compatibility through its hosted endpoints.", evidence_ids: ["ev-002"]}
  - {target_id: tech:drizzle-orm, relation: works_with, status: conditional, conditions: "PostgreSQL drivers and ORMs connect to Neon through standard PostgreSQL connections.", evidence_ids: ["ev-002"]}
  - {target_id: tech:supabase, relation: alternative_to, status: conditional, conditions: "Both provide managed PostgreSQL-compatible database platforms; Neon separates storage and compute while Supabase bundles Postgres with auth and APIs.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Treat the connection string as a secret; restrict roles per environment and enforce TLS verification."
lock_in:
  level: medium
  notes: "Standard PostgreSQL wire compatibility aids exit; branching and storage are Neon-specific."
evidence:
  - {id: ev-001, claim: "Neon GitHub repository describes Neon as an open-source serverless Postgres platform separating storage and compute.", source_url: "https://github.com/neondatabase/neon", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Neon documentation describes managed serverless PostgreSQL, autoscaling, branching, and connection pooling.", source_url: "https://neon.tech/docs", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official LICENSE file in the neondatabase/neon repository states the Apache License 2.0 terms.","source_url":"https://raw.githubusercontent.com/neondatabase/neon/main/LICENSE","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:neon: pricing.tiers (source: https://neon.tech/pricing).'
    source_url: https://neon.tech/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://neon.com/docs/changelog/2026-12-11). Neon changelog dated ''Dec 11, 2026'' with feature entries (Functions templates, Tables editor, post-quantum TLS…'
    source_url: https://neon.com/docs/changelog/2026-12-11
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Hosted pricing tiers, limits, and self-hosting support for the full platform were not verified in this record."
spec:
  data_model: "relational"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["managed"]
  wire_protocol: "postgresql"
---

# Neon

## Overview
Neon is a hosted serverless PostgreSQL platform that separates compute from storage. It provides autoscaling compute, database branching, and point-in-time restore on top of PostgreSQL-compatible SQL.

## When to use
- You want managed PostgreSQL with autoscaling and branching without operating database servers yourself.
- You need ephemeral or preview databases branched from production data for development and testing.

## When to avoid
- You must self-host the database on infrastructure you control or data-residency rules forbid the hosted platform.

## Installation and setup
```bash
# Create a project in the Neon console and copy its connection string:
psql "$NEON_DATABASE_URL" -c "SELECT version();"
```

## Configuration and usage
```sql
CREATE TABLE notes (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  body TEXT NOT NULL
 );
```

## Limitations and trade-offs
- Hosted platform and storage engine components have different openness; review data residency and export paths before adopting.
- Branching and autoscaling differ from plain PostgreSQL; test connection pooling under serverless fan-out.

## Security and trust
- Treat the connection string as a secret; restrict roles per environment and enforce TLS verification.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.
- Hosted service; engine versions are vendor-controlled.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Hosted pricing tiers, limits, and self-hosting support for the full platform were not verified in this record.
