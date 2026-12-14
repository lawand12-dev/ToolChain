---
schema_version: "2.0.0"
id: "resource:clickbench"
record_revision: 1
kind: "engineering_resource"
name: "ClickBench"
aliases: ["clickbench.clickhouse.com"]
summary: "Public analytical-database benchmark by the ClickHouse team running a fixed set of complex queries over generated datasets to compare OLAP engine performance."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "analytics", "sql", "evidence-first"]
maintainer:
  name: "ClickHouse team"
  type: "company"
  url: "https://clickbench.clickhouse.com"
external_ids:
  github_repo: "ClickHouse/ClickBench"
links:
  official_site: "https://clickbench.clickhouse.com"
  documentation: "https://github.com/ClickHouse/ClickBench/blob/main/README.md"
  repository: "https://github.com/ClickHouse/ClickBench"
license:
  spdx: CC-BY-NC-SA-4.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Public benchmark repository and datasets; exact licence expression for data and code was not verified for this record."
  status: "unknown"
platforms: ["linux", "macos"]
languages: ["SQL"]
software_status:
  state: "active"
  note: "OLAP-focused benchmark (43+ queries in recent descriptions) measuring cold/hot query runtimes across analytical databases."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You compare analytical/OLAP databases on identical complex queries and dataset distributions before shortlisting.", evidence_ids: ["ev-002"]}
    - {statement: "You validate a ClickHouse/OLAP upgrade's query performance against a reproducible public baseline.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your workload is OLTP/point-lookups or tiny datasets where this analytical benchmark does not represent production.", evidence_ids: ["ev-002"]}
    - {statement: "You need vendor-neutral procurement numbers without reading each system's run configuration carefully.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Reproducible cross-engine analytical timings from one query set, traded against configuration sensitivity and dataset-representativeness limits.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: tech:clickhouse
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
security:
  execution_model: "static_reference"
  permissions_required: ["filesystem_write", "database_load"]
  trust_notes: "Benchmark harnesses load large generated datasets and run engine-specific scripts; review run scripts and isolate test clusters from production data."
evidence:
  - {id: "ev-001", claim: "The official ClickHouse/ClickBench repository contains ClickBench queries, per-system configurations, and run scripts for analytical benchmarks.", source_url: "https://github.com/ClickHouse/ClickBench", source_tier: "tier1_official_primary", version_scope: "main", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official ClickBench site publishes benchmark results and methodology for analytical database systems.", source_url: "https://clickbench.clickhouse.com", source_tier: "tier1_official_primary", version_scope: "current results", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Repository LICENSE is Creative Commons Attribution-NonCommercial-ShareAlike 4.0, per official repo LICENSE file. (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/ClickHouse/ClickBench/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to resource:clickbench: license.spdx (source: https://raw.githubusercontent.com/ClickHouse/ClickBench/HEAD/LICENSE).'
    source_url: https://raw.githubusercontent.com/ClickHouse/ClickBench/HEAD/LICENSE
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:clickhouse for resource:clickbench: README presents ClickBench as the analytical-database benchmark built by ClickHouse (run against ClickHouse and other analytical DBs). (source:…'
    source_url: https://raw.githubusercontent.com/ClickHouse/ClickBench/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact licence expression for benchmark code and generated data was not verified for this record on 2026-12-11; confirm in the repository before redistributing data."
  - "Latest stable query-set version was not pinned to a numbered release for this record; results pages are the living reference."
spec:
  resource_subtype: "benchmark"
  format: "Query sets, dataset generators (SQL/TSV), and per-system run scripts in a Git repository"
  intended_audience: "Database engineers, ClickHouse/OLAP evaluators, performance engineers"
  standard_body: "ClickHouse team"
---

# ClickBench

## Overview

ClickBench is the ClickHouse team's public benchmark for analytical (OLAP) databases. It runs a fixed set of complex, exploratory queries over generated datasets (hits-style and larger variants) and records cold- and hot-cache runtimes per system, each with its own configuration scripts in the repository. Results are published side-by-side for engine comparison.

## When to use

- You compare analytical/OLAP databases on identical complex queries and dataset distributions before shortlisting.
- You validate a ClickHouse/OLAP upgrade's query performance against a reproducible public baseline.

## When to avoid

- Your workload is OLTP/point-lookups or tiny datasets where this analytical benchmark does not represent production.
- You need vendor-neutral procurement numbers without reading each system's run configuration carefully.

## Installation and setup

There is no package to install; clone the benchmark repository and follow the per-system instructions:

```bash
git clone https://github.com/ClickHouse/ClickBench.git
cd ClickBench/clickhouse
ls
```

## Configuration and usage

Per-system folders (for example `clickhouse/`) hold configuration and run scripts; a typical manual step is loading the generated dataset variant, then running that system's script.

```bash
# inside the chosen system folder, follow its README steps, e.g.:
# 1. create tables from create.sql
# 2. load the generated dataset (hundreds tables / hits variant)
# 3. run queries and record timings with the provided scripts
```

Read each system's README in the repo: table engines, indexes, and server settings are part of the measured configuration.

## Limitations and trade-offs

- Results are configuration-sensitive: tuned vs default settings swing rankings materially.
- Generated datasets are not your data distribution; validate with production-shaped queries before committing.
- Each engine needs its own setup scripts, so cross-engine reproduction is manual work.

## Security and trust

- Run benchmark scripts only against isolated test clusters; dataset loading and system scripts mutate the target system.
- Do not load production data into shared benchmark infrastructure to chase representativeness.

## Version notes

- No numbered latest_stable release is recorded; the repository `main` branch and the results site are the living reference.
- Licence expression was not pinned in this record; verify in the repository LICENSE/data notices before reuse.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official ClickBench repository | github.com | 2026-12-11 |
| `ev-002` | Official ClickBench results site | clickbench.clickhouse.com | 2026-12-11 |

**Unknowns:** Exact licence expression for benchmark code and generated data was not verified for this record on 2026-12-11; confirm in the repository before redistributing data. Latest stable query-set version was not pinned to a numbered release for this record; results pages are the living reference.
