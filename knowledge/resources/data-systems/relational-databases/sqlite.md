---
schema_version: "2.0.0"
id: "tech:sqlite"
record_revision: 4
kind: "database_engine"
name: "SQLite"
aliases: ["sqlite3"]
summary: "Self-contained, serverless, public-domain embedded ACID SQL database engine with built-in FTS5 full-text search and single-file storage."
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source", "sql", "acid", "embedded", "local-first", "sqlite"]
maintainer:
  name: "SQLite Consortium / Hwaci"
  type: "company"
  url: "https://www.sqlite.org"
external_ids:
  wikidata_qid: "Q319417"
links:
  official_site: "https://www.sqlite.org"
  documentation: "https://www.sqlite.org/docs.html"
  repository: "https://www.sqlite.org/src"
  changelog: "https://www.sqlite.org/releaselog/3_54_1.html"
  security_advisories: "https://www.sqlite.org/cves.html"
license:
  spdx: "blessing"
  status: "verified"
  evidence_ids: ["ev-002"]
pricing:
  model: "open_source_free"
  summary: "Public-domain source code free for any commercial or non-commercial use; paid encryption/support extensions optional."
  status: "verified"
  evidence_ids: ["ev-002"]
platforms: ["linux", "macos", "windows", "ios", "android", "browser", "wasm", "cross-platform"]
languages: ["SQL", "C"]
software_status:
  state: "active"
  replaced_by: null
  note: "Long-term backward file format stability guaranteed through 2050."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.54.1"
  lts: "3.x (file format stable)"
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: "2026-10-16"
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need zero-ops embedded local storage, offline snapshots, CLI/desktop apps, mobile apps, or single-node read-heavy web services."
      evidence_ids: ["ev-001"]
    - statement: "You want fast built-in FTS5 full-text search in a portable single file (such as ToolChain's catalog.sqlite)."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You require high-concurrency multi-node concurrent writes across separate application servers (prefer PostgreSQL)."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Single-writer locking (even with WAL mode) simplifies local deployments but caps concurrent multi-host write throughput."
      evidence_ids: ["ev-001"]
relationships:
  - target_id: "tech:postgresql"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "SQLite excels for embedded/single-file; PostgreSQL excels for multi-writer networked backends."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:drizzle-orm"
    relation: "works_with"
    source_version_range: ">=3.35"
    target_version_range: ">=0.30"
    conditions: "Supports node:sqlite, better-sqlite3, bun:sqlite, and libSQL drivers."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Python standard library sqlite3 module embeds SQLite for local databases."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write"]
  trust_notes: "Never pass untrusted SQL strings or arbitrary corrupted database files from untrusted sources without defense-in-depth limits."
lock_in:
  level: "low"
  self_hostable: true
  self_host_complexity: "single_binary"
  local_dev_parity: "full"
ecosystem_health:
  maintainer_bus_factor: "small_team"
  governance_model: "company_oss"
  release_cadence: "quarterly"
capabilities:
  - slug: "fts5-search"
    name: "Built-in FTS5 full-text search"
    docs_url: "https://www.sqlite.org/fts5.html"
    summary: "Fast BM25-ranked full-text search compiled directly into a single portable file."
    evidence_id: "ev-001"
  - slug: "wal-concurrency"
    name: "Single-file ACID storage with WAL mode"
    docs_url: "https://www.sqlite.org/wal.html"
    summary: "Concurrent readers alongside a writer with zero external server daemon."
    evidence_id: "ev-001"
evidence:
  - id: "ev-001"
    claim: "SQLite 3.54.1 released 2026-10-16; official docs confirm embedded ACID SQL and FTS5."
    source_url: "https://www.sqlite.org/releaselog/3_54_1.html"
    source_tier: "tier1_official_primary"
    version_scope: "3.54.1"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "SQLite source code is dedicated to the public domain (SPDX blessing)."
    source_url: "https://www.sqlite.org/copyright.html"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official SQLite guidance describes appropriate uses for the embedded file-format database versus client-server databases."
    source_url: "https://www.sqlite.org/whentouse.html"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official SQLite documentation hub for the SQL language used to create, query, and modify SQLite databases."
    source_url: "https://www.sqlite.org/lang.html"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
unknowns:
  - "Replication tooling (Litestream, Turso/libSQL) is maintained outside core SQLite."
spec:
  data_model: "relational"
  query_languages: ["SQL"]
  acid_support: true
  deployment_modes: ["embedded"]
  indexing_engines: ["B-tree", "FTS5", "R-Tree"]
  replication_modes: ["external_wal_shipping"]
  wire_protocol: null
  extension_ecosystem: "loadable C extensions (FTS5, JSON1, sqlite-vec)"
  backup_pitr: false
---

# SQLite

## Overview
SQLite is an in-process, public-domain ACID SQL database library that reads and writes directly to a single cross-platform file, requiring zero separate server daemon or network configuration.

## When to use
- Local-first apps, CLIs, mobile/desktop storage, compiled read-only knowledge snapshots (such as ToolChain), and single-node read-heavy web services.

## When to avoid
- Horizontally scaled web tiers needing simultaneous writes from dozens of stateless containers.

## Installation and setup
```bash
# Built into Node.js: `node:sqlite` exists from 22.5 behind `--experimental-sqlite` and is unflagged from 22.13 and Python (sqlite3)
sqlite3 catalog.sqlite "SELECT sqlite_version();"
```

## Configuration and usage
```sql
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;
```

## Limitations and trade-offs
- Only one writer transaction commits at a time; enable WAL mode for concurrent readers alongside a writer.

## Security and trust
- Enforce parameterized queries everywhere and keep SQLite updated against parser/heap advisories (`sqlite.org/cves.html`).

## Version notes
- `3.54.1` released 2026-10-16; file format stability is guaranteed long-term.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `3.54.1` & core features | sqlite.org/releaselog | 2026-12-01 |
| `ev-002` | Public domain dedication | sqlite.org/copyright.html | 2026-12-01 |
| `ev-003` | When to use SQLite guidance | sqlite.org whentouse | 2026-12-11 |
| `ev-004` | SQLite SQL language hub | sqlite.org lang | 2026-12-11 |

**Unknowns:** Multi-node replication depends on third-party tools outside core SQLite.
