---
schema_version: "2.0.0"
id: "tech:redis-insight"
record_revision: 2
kind: "developer_tool"
name: "RedisInsight"
aliases: ["redis insight gui"]
summary: "Free GUI and CLI tool from Redis for exploring, visualising, and debugging Redis data structures, slow logs, and cluster deployments across local and cloud setups."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["caching", "nosql", "desktop", "cross-platform", "local-first"]
maintainer:
  name: "Redis"
  type: "company"
  url: "https://redis.io"
external_ids:
  github_repo: "redis/RedisInsight"
links:
  official_site: "https://redis.io/insight/"
  documentation: "https://redis.io/docs/latest/insight/"
  repository: "https://github.com/redis/RedisInsight"
license:
  spdx: SSPL-1.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free GUI and CLI tool from Redis; exact licence terms were not pinned as one SPDX record here."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  note: "Redis's official GUI/CLI companion for Redis Open Source and Enterprise deployments; actively developed by Redis."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.10.2"
  tracked_majors:
    - major: '2'
      status: unknown
      released_at: "2022-03-23"
    - major: '3'
      status: current
      released_at: "2025-12-04"
fit:
  use_when:
    - {statement: "You debug Redis data — keys, slow logs, memory usage — and want a visual browser with charts.", evidence_ids: ["ev-002"]}
    - {statement: "You administer Redis clusters and want workbench queries and pipeline views alongside the key browser.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You query many different database engines; RedisInsight speaks Redis only, so pair it with DBeaver for the rest.", evidence_ids: ["ev-002"]}
    - {statement: "You need a pure CLI workflow; redis-cli covers scripted operations better than a GUI-first tool.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The richest official Redis inspection GUI (key browser, slow log, workbench), traded against Redis-only scope and vendor licence terms not pinned as one SPDX record.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:redis", relation: "works_with", conditions: "RedisInsight connects to Redis Open Source and Redis Enterprise deployments to browse keys, run commands, and inspect slow logs.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:dbeaver", relation: "alternative_to", conditions: "Both are database GUIs; RedisInsight is Redis-specific with data-structure views, DBeaver is a universal JDBC/ODBC client.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:dbgate"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "RedisInsight and DbGate are both database GUI clients; RedisInsight is Redis-specific while DbGate is a general multi-database client."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "RedisInsight stores connection details and sends commands with your Redis credentials; connect to production with read-only users where possible and guard saved connections like secrets."
evidence:
  - {id: "ev-001", claim: "Redis's official Insight page presents RedisInsight as a free GUI and CLI tool to debug and visualise Redis across setups.", source_url: "https://redis.io/insight/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Redis documentation for RedisInsight covers connecting to Redis deployments, browsing data, and using the workbench and slow log.", source_url: "https://redis.io/docs/latest/insight/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official redis/RedisInsight release 3.10.2 confirms version 3.10.2 in this record.", source_url: "https://github.com/redis/RedisInsight/releases/tag/3.10.2", source_tier: "tier1_official_primary", version_scope: "3.10.2", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official page says Redis Insight is '100% free' and 'Try it for free–forever'; no license name in highlights. (accessed 2026-12-12).", "source_url": "https://redis.io/insight/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official redis/RedisInsight releases page publishes the RedisInsight release history used for tracked majors."
    source_url: "https://github.com/redis/RedisInsight/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official redis/RedisInsight LICENSE file contains the Server Side Public License version 1 text."
    source_url: "https://raw.githubusercontent.com/redis/RedisInsight/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official DbGate site presents DbGate as a cross-platform database management client."
    source_url: "https://www.dbgate.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check redis.io/insight before citing one."
  - "No single SPDX identifier is recorded here; RedisInsight licence terms are set by Redis and should be checked before redistribution."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "docker"]
  primary_workflows: ["redis_key_browsing", "slow_log_analysis", "workbench_queries", "cluster_inspection"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# RedisInsight

## Overview
RedisInsight is Redis's official graphical companion: a desktop (and web/CLI) tool for browsing keys and data structures, running commands in a workbench, visualising memory and throughput, and inspecting slow logs across Redis Open Source, cluster, and Enterprise deployments. It speaks only Redis — for that protocol it goes far deeper than a generic SQL client, and it is the tool Redis support and documentation assume when debugging data problems.

## When to use
- You debug Redis data — keys, slow logs, memory usage — and want a visual browser with charts.
- You administer Redis clusters and want workbench queries and pipeline views alongside the key browser.

## When to avoid
- You query many different database engines; RedisInsight speaks Redis only, so pair it with DBeaver for the rest.
- You need a pure CLI workflow; redis-cli covers scripted operations better than a GUI-first tool.

## Installation and setup
Install RedisInsight with the package manager for your platform:
```bash
brew install --cask redis-insight
# or download the installer for your OS from redis.io/insight
```

## Configuration and usage
Connections and preferences are stored locally by the app; default production connections to read-only users and verify data with redis-cli:
```bash
redis-cli -h localhost ping   # verify the same target from the CLI before trusting GUI state
# in RedisInsight: add connection, then open Browser / Slow Log views
```

## Limitations and trade-offs
- Redis-only by design: multi-engine teams still need DBeaver or a SQL client alongside it.
- GUI-first state (saved connections, workbench history) is per-machine; teams document connection settings separately.
- Licence terms are vendor-set and not pinned as a single SPDX identifier in this record; check before embedding or redistributing.

## Security and trust
- Saved Redis connections may include passwords and TLS material; protect the OS account and prefer SSH tunnels or ACL-scoped users.
- Workbench commands execute with your Redis privileges; confirm keyspace and environment before running write commands.

## Version notes
- Exact latest stable release was not pinned for this record; check redis.io/insight downloads for the current release.
- No single SPDX identifier is recorded for RedisInsight in this record; check Redis's current licence terms before redistributing it.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | RedisInsight repository and licence | redis.io | 2026-12-11 |
| `ev-002` | Official RedisInsight documentation | redis.io | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check redis.io/insight before citing one. No single SPDX identifier is recorded here; RedisInsight licence terms are set by Redis and should be checked before redistribution.
