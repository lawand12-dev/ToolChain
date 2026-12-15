---
schema_version: "2.0.0"
id: tech:cockroachdb
record_revision: 2
kind: database_engine
name: "CockroachDB"
aliases: ["Cockroach"]
summary: "Distributed SQL database built for resilience and horizontal scale, exposing PostgreSQL-style SQL with serializable transactions across clusters."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "acid", "distributed-systems", "source-available", "self-hosted"]
maintainer:
  name: "Cockroach Labs"
  type: company
  url: "https://www.cockroachlabs.com"
external_ids:
  github_repo: cockroachdb/cockroach
links:
  official_site: "https://www.cockroachlabs.com"
  documentation: "https://www.cockroachlabs.com/docs/stable/"
  repository: "https://github.com/cockroachdb/cockroach"
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: "Source-available engine can be self-hosted; enterprise features and CockroachDB cloud offerings are commercially licensed (exact terms unverified)."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Standard
      price_usd_month: null
      summary: Usage-based pricing, billed per vCPU-hour ($0.092 per vCPU-hour shown; about $203/month based on 2 vCPUs and 100 GB). Shared infrastructure, usage-based storage, 99.99% availability SLA, AWS and GCP, and 1-hour P1 support response.
    - name: Mission Critical
      price_usd_month: null
      summary: Usage-based pricing, billed per vCPU-hour ($0.162 per vCPU-hour shown; about $1,528/month based on 12 vCPUs and 100 GB). Dedicated infrastructure, 99.999% availability SLA with multi-region, AWS/GCP/Azure, provisioned storage or usage-based
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["SQL", "Go"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "26.4.2"
  lts: null
  tracked_majors: [{"major": "26", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You need a globally distributed relational store that survives node and region failures while keeping SQL transactions.", evidence_ids: ["ev-002"]}
    - {statement: "Your application cannot tolerate a single primary database as a scaling or availability bottleneck.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a permissively licensed OSS database with no source-available or enterprise licensing constraints to review.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Multi-region strong consistency adds latency and operational cost versus a single-region primary database.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "PostgreSQL-style SQL for workloads needing multi-region resilience and horizontal scale.", evidence_ids: ["ev-002"]}
  - {target_id: tech:tidb, relation: alternative_to, status: conditional, conditions: "Both target distributed SQL; compare licensing and operational models before choosing.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:spanner", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "CockroachDB and Spanner are both globally distributed SQL databases designed for horizontal scale and strong consistency.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Run production clusters with authentication and certificates; the quick-start insecure mode is for local development only."
lock_in:
  level: medium
  notes: "PostgreSQL-compatible SQL eases migration; topology and licensing differ from single-node PostgreSQL."
evidence:
  - {id: ev-001, claim: "CockroachDB GitHub repository is the primary source for the distributed SQL database under source-available licensing.", source_url: "https://github.com/cockroachdb/cockroach", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official CockroachDB documentation describes distributed SQL, serializable transactions, and multi-region deployment.", source_url: "https://www.cockroachlabs.com/docs/stable/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 26.4.2 confirmed via Official CockroachDB v26.4 release page: 'The latest release of CockroachDB v26.4 is v26.4.2, released December 3, 2026'; releases overview calls v26.4 the latest regular GA. (accessed 2026-12-12).", "source_url": "https://docs.cockroachlabs.com/docs/releases/v26.4", "source_tier": "tier1_official_primary", "version_scope": "26.4.2", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official cockroachdb/cockroach LICENSE file is the CockroachDB Software License text."
    source_url: "https://raw.githubusercontent.com/cockroachdb/cockroach/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:cockroachdb: pricing.tiers (source: https://www.cockroachlabs.com/pricing/).'
    source_url: https://www.cockroachlabs.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact licensing terms for community versus enterprise features were not verified in this record."
spec:
  data_model: "relational"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed", "distributed"]
  wire_protocol: "postgresql (compatible)"
---

# CockroachDB

## Overview
CockroachDB is a distributed SQL database that replicates data across nodes and regions while presenting a relational model. It targets applications that need strong consistency and availability without giving up SQL.

## When to use
- You need a globally distributed relational store that survives node and region failures while keeping SQL transactions.
- Your application cannot tolerate a single primary database as a scaling or availability bottleneck.

## When to avoid
- You want a permissively licensed OSS database with no source-available or enterprise licensing constraints to review.

## Installation and setup
```bash
docker run --name cockroachdb -p 26257:26257 -p 8080:8080 -d cockroachdb/cockroach start-single-node --insecure
```

## Configuration and usage
```sql
CREATE DATABASE app;
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE
 );
```

## Limitations and trade-offs
- Multi-region strong consistency adds latency and operational cost versus a single-region primary database.
- Schema changes and topology design for a distributed cluster differ from single-node PostgreSQL operations.

## Security and trust
- Run production clusters with authentication and certificates; the quick-start insecure mode is for local development only.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GitHub repository | Official source | 2026-12-11 |
| `ev-002` | Official docs | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact licensing terms for community versus enterprise features were not verified in this record.
