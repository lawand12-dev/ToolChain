---
schema_version: "2.0.0"
id: "tech:sql"
record_revision: 1
kind: "language"
name: "SQL"
aliases: []
summary: "Declarative standard query language for relational data, used to define schemas, query and join tables, and control transactions across database engines."
primary_category: "foundations"
subcategory: "languages"
tags: ["sql", "open-standard", "reference"]
maintainer: {"name": "ISO/IEC JTC 1", "type": "foundation", "url": "https://www.iso.org"}
links:
  official_site: "https://www.iso.org"
  documentation: "https://www.iso.org/standard/63555.html"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": null, "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"paid","summary":"SQL standard (ISO/IEC 9075 series) is sold by ISO via iso.org in PDF/paper formats; database engines implementing SQL are separate records with their own pricing.","status":"unknown","evidence_ids":["ev-002","ev-003"],"tiers":[{"name":"ISO/IEC 9075 series","price_usd_month":null,"summary":"Purchase via Add to cart on the official ISO standard page (PDF/Paper); usable CHF amount not captured in fetched content, so null rather than invented."}]}
platforms: ["linux", "macos", "windows", "cloud", "cross-platform"]
languages: ["SQL"]
software_status:
  state: "active"
  replaced_by: null
  note: "Implemented by engines such as PostgreSQL, MySQL, SQLite, SQL Server, and Oracle, each with dialect extensions."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-11", "review_interval_days": 180}
versions: {"scheme": "unversioned", "latest_stable": null, "lts": null, "tracked_majors": []}
fit:
  use_when:
    - statement: "You define relational schemas, run set-based queries/joins/aggregations, or enforce transactions and integrity in a database."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You model documents/graphs natively or need whole-application logic in the query layer; an engine/library fits better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Vendor-neutral declarative power and ACID tooling versus dialect fragmentation and SQL injection risk if composed unsafely."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:postgresql", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "PostgreSQL implements the SQL standard with extensions and is a reference target for portable standard SQL.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:sqlite", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "SQLite implements a widely deployed SQL dialect for embedded relational storage with the same core query model.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:mysql", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "MySQL implements SQL with its own dialect extensions while sharing the standard relational query core.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound", "database_access_statement"], "trust_notes": "Always parameterize queries; concatenated SQL is injection-prone. Run least-privilege database users and audit dialect extensions."}
evidence:
  - {"id": "ev-001", "claim": "SQL is published as the ISO/IEC 9075 standard series; the standard text itself is not distributed under an SPDX open-source license.", "source_url": "https://www.iso.org/standard/63555.html", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The ISO catalogue describes the SQL standard (ISO/IEC 9075) that defines database language facilities for relational data management.", "source_url": "https://www.iso.org/standard/63555.html", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to paid from official pricing page (source: https://www.iso.org/standard/76583.html). Official ISO page for ISO/IEC 9075-1:2023 (current edition of Part 1; the record-linked 63555.html is the withdrawn 2016 edition)…","source_url":"https://www.iso.org/standard/76583.html","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "SQL has no single SPDX license because it is an ISO/IEC standard; the exact current edition/part in use must be checked per engine."
  - "Dialect conformance varies by engine (PostgreSQL, MySQL, SQLite, commercial engines); verify extensions against your target engine."
spec:
  paradigms: ["declarative", "relational"]
  typing_discipline: "implementation-defined type systems per engine/dialect; standard defines column types"
  memory_model: "engine-managed storage, buffering, and transactions; no host memory model"
  execution_modes: ["interpreted_by_engine", "compiled_query_plans"]
  standard_body: "ISO/IEC 9075"
  package_ecosystems: []
  interop_targets: ["PostgreSQL", "MySQL", "SQLite", "SQL Server", "Oracle Database"]
  edition_or_spec: "ISO/IEC 9075 (SQL standard series, current edition)"
---

# SQL

## Overview
SQL is the declarative language defined by the ISO/IEC 9075 standard for relational databases: you state the data and predicates you want (tables, joins, filters, aggregates, window functions) and the engine chooses access plans. It covers schema definition (DDL), queries/manipulation (DML), transactions, constraints, and views. Every major engine (PostgreSQL, MySQL, SQLite, SQL Server, Oracle) implements SQL with dialect extensions, so portable standard SQL is the common subset.

## When to use
- You define relational schemas, run set-based queries/joins/aggregations, or enforce transactions and integrity in a database.
- Schema design, reporting/analytics queries, joins and aggregations, and transactional updates with integrity constraints.

## When to avoid
- You model documents/graphs natively or need whole-application logic in the query layer; an engine/library fits better.
- Document or graph-shaped data models, or embedding application logic in stored procedures where engine portability matters.

## Installation and setup
SQL runs inside a database engine; install one locally (for example PostgreSQL or SQLite) and connect with its client:
```bash
# SQLite (preinstalled on most systems):
sqlite3 --version
# PostgreSQL: use its installer / package manager, then `psql --version`
```

## Configuration and usage
Core relational operations in standard SQL:
```sql
SELECT c.name, COUNT(o.id) AS orders
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.id
GROUP BY c.name
ORDER BY orders DESC;
```

## Limitations and trade-offs
- Dialects diverge (types, functions, procedural extensions), so 'standard SQL' is a subset — test against the target engine.
- String-concatenated queries invite SQL injection; and schema/query design mistakes surface as slow plans, not compile errors.
- Vendor-neutral declarative power and ACID tooling versus dialect fragmentation and SQL injection risk if composed unsafely.

## Security and trust
- Use parameterized/prepared statements everywhere user input reaches SQL; never concatenate values into query text.
- Connect with least-privilege roles, separate read/write credentials, and audit extensions/procedures your engine loads.

## Version notes
- The SQL standard advances by edition (foundation/part revisions); engine releases follow their own trains — no single latest_stable (see unknowns).
- Record the target engine and dialect features in migrations; upgrade engines deliberately and re-check query plans.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SQL is published as the ISO/IEC 9075 standard series; the standard text itself is not distributed under an SPDX open-source license. | ISO/IEC 9075 SQL standard (no SPDX license) | 2026-12-11 |
| `ev-002` | The ISO catalogue describes the SQL standard (ISO/IEC 9075) that defines database language facilities for relational data management. | ISO catalogue entry for the SQL standard | 2026-12-11 |

**Unknowns:** SQL has no single SPDX license because it is an ISO/IEC standard; the exact current edition/part in use must be checked per engine. Dialect conformance varies by engine (PostgreSQL, MySQL, SQLite, commercial engines); verify extensions against your target engine.
