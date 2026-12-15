---
schema_version: "2.0.0"
id: tech:mssql
record_revision: 2
kind: database_engine
name: "Microsoft SQL Server"
aliases: []
summary: "Microsoft relational database engine providing T-SQL, ACID transactions, and enterprise OLTP features on Windows, Linux, and containers."
primary_category: data-systems
subcategory: relational-databases
tags: ["sql", "acid", "self-hosted", "managed-saas"]
maintainer:
  name: "Microsoft"
  type: company
  url: "https://www.microsoft.com"
links:
  official_site: "https://www.microsoft.com/en-us/sql-server"
  documentation: "https://learn.microsoft.com/en-us/sql/sql-server/"
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: enterprise
  summary: "Microsoft SQL Server is proprietary commercial software; edition pricing and licensing terms were not verified in this record."
  status: unknown
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Enterprise
      price_usd_month: null
      summary: $15,123 open no-level estimated retail price; 2 core pack; volume licensing and hosting.
    - name: Standard - per core
      price_usd_month: null
      summary: $3,945 open no-level estimated retail price; 2 core pack; volume licensing and hosting.
    - name: Standard - server
      price_usd_month: null
      summary: $989 open no-level estimated retail price; server licensing; CALs required for each accessing user or device; volume licensing and hosting.
    - name: Standard - CAL
      price_usd_month: null
      summary: $230 open no-level estimated retail price; CAL licensing; volume licensing and hosting.
    - name: Developer
      price_usd_month: 0
      summary: Free download; per-user licensing.
    - name: Web
      price_usd_month: null
      summary: Pricing available from hosting partner; hosting only; licensing model not applicable.
    - name: Express
      price_usd_month: 0
      summary: Free download; licensing model not applicable.
    - name: Standard per core
      price_usd_month: 73
      summary: Azure Arc-enabled SQL Server 2022 pay-as-you-go; $73 per core per month, or $0.100 per core per hour.
    - name: Enterprise per core
      price_usd_month: 274
      summary: Azure Arc-enabled SQL Server 2022 pay-as-you-go; $274 per core per month, or $0.375 per core per hour.
    - name: SQL Server Enterprise
      price_usd_month: null
      summary: $5,434/year; 2 core pack; volume licensing.
    - name: SQL Server Standard
      price_usd_month: null
      summary: $1,418/year; 2 core pack; volume licensing.
platforms: ["linux", "windows", "cloud"]
languages: ["SQL", "T-SQL"]
software_status:
  state: active
  replaced_by: null
  note: null
verification:
  status: partially_verified
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: '2025'
  lts: null
  tracked_majors:
    - major: "2025"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "Enterprise OLTP applications needing T-SQL stored procedures, transactional integrity, and Microsoft tooling on Windows or Linux containers.", evidence_ids: ["ev-002"]}
    - {statement: "Existing SQL Server estates that need supported upgrades, Always On availability, or Azure hosting paths.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a permissively licensed engine you can embed and redistribute without per-core or server licensing.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "T-SQL dialect, SQL Server Agent, and licensing editions ease Microsoft-stack work, at the cost of portability to PostgreSQL or MySQL dialects.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:postgresql, relation: alternative_to, status: conditional, conditions: "Both are ACID relational SQL databases; SQL Server centers on T-SQL and Microsoft editions while PostgreSQL is the open-source upstream engine.", evidence_ids: ["ev-002"]}
  - {target_id: tech:mysql, relation: alternative_to, status: conditional, conditions: "Both serve OLTP SQL workloads; SQL Server uses T-SQL and enterprise programmability while MySQL uses its own dialect and editions.", evidence_ids: ["ev-002"]}
  - {target_id: tech:oracle, relation: alternative_to, status: conditional, conditions: "Both are enterprise relational databases; SQL Server centers on T-SQL and Microsoft tooling while Oracle Database uses PL/SQL and Oracle's platform stack.", evidence_ids: ["ev-002"]}
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Run SQL Server with least-privilege logins, TLS, and separated administrative roles; restrict the database port to application tiers."
lock_in:
  level: medium
  notes: "Standard SQL eases some migration, but T-SQL, stored procedures, and edition-specific features create exit cost."
evidence:
  - {id: ev-001, claim: "Microsoft publishes SQL Server as its enterprise relational database platform for transactional applications.", source_url: https://www.microsoft.com/en-us/sql-server, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official SQL Server documentation covers T-SQL, installation on Windows and Linux, high availability, and administration.", source_url: https://learn.microsoft.com/en-us/sql/sql-server/, source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - id: "ev-003"
    claim: "The official Microsoft SQL Server page presents SQL Server editions under Microsoft commercial licensing terms."
    source_url: "https://www.microsoft.com/en-us/sql-server"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:mssql: pricing.tiers (source: https://www.microsoft.com/en-us/sql-server/sql-server-2022-pricing).'
    source_url: https://www.microsoft.com/en-us/sql-server/sql-server-2022-pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Exact SQL Server edition boundaries, core licensing terms, and supported release versions were not verified in this record."
spec:
  data_model: "relational"
  query_languages: ["SQL", "T-SQL"]
  acid_support: true
  deployment_modes: ["self_hosted", "managed"]
---

# Microsoft SQL Server

## Overview
Microsoft SQL Server is a closed-source relational database engine built around T-SQL, stored procedures, and ACID transactions. It runs on Windows and Linux, in containers, and in Azure hosting paths, with editions spanning Developer through Enterprise.

## When to use
- Enterprise OLTP applications needing T-SQL stored procedures, transactional integrity, and Microsoft tooling on Windows or Linux containers.
- Existing SQL Server estates that need supported upgrades, Always On availability, or Azure hosting paths.

## When to avoid
- You need a permissively licensed engine you can embed and redistribute without per-core or server licensing.

## Installation and setup
```bash
# Pull the official SQL Server container image (set a strong password, then accept the EULA):
docker run -d --name sqlserver -e ACCEPT_EULA=Y -e MSSQL_SA_PASSWORD='YourStrong!Passw0rd' -p 1433:1433 mcr.microsoft.com/mssql/server:latest
```

## Configuration and usage
```sql
CREATE TABLE orders (id INT PRIMARY KEY, amount DECIMAL(18,2) NOT NULL);
INSERT INTO orders VALUES (1, 19.99);
SELECT * FROM orders WHERE amount > 10;
```

## Limitations and trade-offs
- T-SQL dialect, SQL Server Agent, and licensing editions ease Microsoft-stack work, at the cost of portability to PostgreSQL or MySQL dialects.
- Edition feature gates mean capabilities such as compression and online index operations differ by licence tier; capacity planning is commercial as well as technical.

## Security and trust
- Run SQL Server with least-privilege logins, TLS, and separated administrative roles; restrict the database port to application tiers.
- Restrict network exposure, enforce authentication and TLS, and apply least-privilege credentials.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Exact SQL Server edition boundaries, core licensing terms, and supported release versions were not verified in this record.
