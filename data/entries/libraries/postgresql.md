---
schema_version: 1.0.0
id: lib-postgresql
kind: library
name: PostgreSQL
aliases:
  - postgres
  - pg
summary: 'Advanced open source relational database with SQL, JSONB, and extensibility.'
categories:
  - relational-database
  - open-source
  - self-hostable
  - cli-first
primary_category: relational-database
links:
  official_site: 'https://www.postgresql.org'
  documentation: 'https://www.postgresql.org/docs/'
  repository: 'https://github.com/postgres/postgres'
  package: null
  setup: 'https://www.postgresql.org/download/'
  pricing: null
  license: 'https://www.postgresql.org/about/licence/'
  advisories: 'https://www.postgresql.org/security/'
  changelog: 'https://www.postgresql.org/support/versioning/'
evidence:
  - id: ev-pg-001
    claim: PostgreSQL is an open source object-relational database system.
    source_url: 'https://www.postgresql.org/about/'
    source_type: official_documentation
    scope:
      versions:
        - '15'
        - '16'
        - '17'
      platforms:
        - linux
        - macos
        - windows
        - bsd
      notes: Official about page describes PostgreSQL as open source object-relational.
    observed_at: '2026-11-30'
    verification: verified_from_official_source
    confidence: high
  - id: ev-pg-002
    claim: PostgreSQL license is present in the upstream repository.
    source_url: 'https://www.postgresql.org/about/licence/'
    source_type: official_repository
    scope:
      notes: License file in the offstream repository.
    observed_at: '2026-11-30'
    verification: verified_from_official_repository
    confidence: high
license:
  spdx: PostgreSQL
  status: verified
  evidence_ids:
    - ev-pg-002
pricing:
  summary: null
  model: open_source
  source_url: null
  checked_at: null
  evidence_ids: []
  status: unknown
lifecycle:
  status: active
  checked_at: '2026-11-30'
profile:
  languages:
    - SQL
    - PL/pgSQL
    - C
    - Python
    - Perl
    - Tcl
  runtime: []
  platforms:
    - linux
    - macos
    - windows
    - bsd
  capabilities:
    - statement: 'Supports ACID transactions, foreign keys, joins, views, triggers, and stored procedures.'
      evidence_ids:
        - ev-pg-001
    - statement: Supports JSONB for semi-structured data with GIN indexing.
      evidence_ids: []
  use_when:
    - statement: 'You need a robust, ACID-compliant relational database.'
      evidence_ids:
        - ev-pg-001
    - statement: You need JSONB with indexing for semi-structured data.
      evidence_ids: []
  avoid_when:
    - statement: You need a NoSQL document store with flexible schema.
      evidence_ids: []
  unknowns:
    - Performance in multi-tenant SaaS architectures at extreme scale.
  compatibility:
    - target_id: devtool-supabase
      relation: works_with
      version_constraint: '>=15'
      status: verified
      evidence_ids: []
  transports: []
  package:
    ecosystem: ''
    name: ''
    version: ''
  permissions: []
  setup_links:
    - 'https://www.postgresql.org/download/'
api:
  rest_endpoint: null
  realtime_endpoint: null
  graphql_endpoint: null
  authentication:
    - password
    - md5
    - scram-sha-256
    - trust
    - peer
  sdk_languages: []
  cli_commands:
    - psql
    - pg_dump
    - pg_restore
    - createdb
    - dropdb
  rate_limits:
    free_tier:
      requests_per_second: null
      concurrent_connections: null
    paid_tier: null
  regions: []
  compliance: []
  sla:
    uptime: null
    support_response: null
  lock_in:
    database_portable: true
    auth_portable: null
    storage_portable: null
---

# PostgreSQL

## One-line summary
Advanced open source relational database with SQL, JSONB, and extensibility.

## What it is
PostgreSQL is a powerful, open source object-relational database system with over 30 years of active development. It is known for reliability, feature robustness, and performance. PostgreSQL supports both SQL (relational) and JSON (non-relational) querying, making it suitable for a wide range of applications.

## Core capabilities

### Relational model
- ACID-compliant transactions
- Foreign keys, joins, views, triggers, stored procedures
- Multi-version concurrency control (MVCC)

### JSON support
- JSONB data type with GIN and GiST indexing
- JSON path queries and functions

### Extensibility
- Custom data types, operators, and functions
- Extensions: PostGIS, pgvector, pg_cron, and more
- Foreign data wrappers for connecting to other data sources

## When it fits (use_when)

| Scenario | Fit signal |
|----------|-----------|
| Need ACID-compliant relational database | Excellent |
| Need JSONB with indexing for semi-structured data | Excellent |
| Need geospatial queries (PostGIS) | Excellent |
| Need full-text search built-in | Good |
| Need simple key-value store | Good (but Redis may be better) |

## When to avoid (avoid_when)

| Scenario | Reason |
|----------|--------|
| Need NoSQL document store | PostgreSQL is relational-first; JSON support is secondary |
| Need in-memory sub-millisecond latency | Use Redis instead |
| Need managed zero-ops | Use a managed PostgreSQL service or serverless option |

## Compatibility

### Works with

| Target | Version constraint | Conditions | Evidence |
|--------|-------------------|------------|----------|
| Supabase | >=15 | Native PostgreSQL engine | — |

## Pricing

| Factor | Detail |
|--------|--------|
| Cost | Free |
| License | PostgreSQL License (MIT-like) |
| Paid features | None (open source) |
| Commercial support | Available from third-party vendors (EnterpriseDB, etc.) |

## Setup

### Installation

```bash
# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib

# macOS
brew install postgresql

# Docker
docker run --name postgres -e POSTGRES_PASSWORD=mysecretpassword -d postgres:16
```

### First connection

```bash
psql -U postgres
```

## Known limitations
- Vertical scaling focus (single node primary)
- Write-heavy workloads may need read replicas or sharding
- No built-in sharding (use extensions or application-level sharding)

## Unknowns
These are explicitly not known, not assumed:
- Performance characteristics in multi-tenant SaaS at extreme scale

## Evidence and sources

| Claim | Evidence ID | Source | Verification |
|-------|------------|--------|--------------|
| Open source object-relational database | ev-pg-001 | Official documentation | Verified from official source |

## Related tools

| Tool | Relation | Notes |
|------|----------|-------|
| MySQL | alternative_to | Another open source relational database |
| MongoDB | alternative_to | Document-oriented NoSQL alternative |
| Redis | alternative_to | In-memory key-value store |
| Supabase | works_with | Built on PostgreSQL |

## Version history

| Version | Date | Changes |
|---------|------|---------|
| 17 | 2024 | Latest major release |
| 16 | 2023 | Previous major release |
| 15 | 2022 | Previous major release |

## Maintenance

- Last release: Check official website
- Release cadence: Annual major releases
- Issue response: Community maintainers
- Security policy: PostgreSQL security team
