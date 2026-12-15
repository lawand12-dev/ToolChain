---
schema_version: "2.0.0"
id: tech:velox
record_revision: 3
kind: library
name: "Velox"
aliases: []
summary: "C++ vectorized execution engine for analytical workloads providing reusable query operators, memory management, and expression evaluation."
primary_category: data-systems
subcategory: lakehouse-formats
tags: ["analytics", "performance", "open-source", "sql", "self-hosted"]
maintainer:
  name: "Velox contributors"
  type: community
  url: "https://velox-lib.io"
external_ids:
  github_repo: velox-foundation/velox
links:
  official_site: "https://velox-lib.io/"
  documentation: "https://velox-lib.io/docs/"
  repository: "https://github.com/velox-foundation/velox"
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Velox is Apache-2.0 open source; query engines embedding Velox are operated separately."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["C++"]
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
  latest_stable: "2026.12.04.00"
  lts: null
  tracked_majors: [{"major": "2026", "status": "current", "released_at": "2026-12-04"}]
fit:
  use_when:
    - {statement: "Analytical engines need a reusable vectorized execution library for scans, joins, aggregations, and expressions.", evidence_ids: ["ev-002"]}
    - {statement: "Presto and compatible engines want shared C++ execution kernels instead of reimplementing operators.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need an end-user SQL query service rather than an embeddable execution library for your own engine.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Velox kernels accelerate engines that embed them, at the cost of C++ integration and memory-management complexity.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: tech:presto, relation: works_with, status: conditional, conditions: "PrestoDB integrates Velox workers for native vectorized execution of supported queries.", evidence_ids: ["ev-002"]}
  - {target_id: tech:trino, relation: works_with, status: conditional, conditions: "Trino-family engines can embed Velox for native execution alongside its Java workers.", evidence_ids: ["ev-002"]}
  - {target_id: tech:iceberg, relation: works_with, status: conditional, conditions: "Velox-based engines read Apache Iceberg tables through connector file readers such as Parquet and ORC.", evidence_ids: ["ev-002"]}
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["persistent_storage"]
  trust_notes: "Velox runs in-process inside the host engine; apply the host engine authentication, authorization, and input validation."
lock_in:
  level: low
  notes: "Apache-2.0 C++ library with standard columnar vectors; engines own their planning and connector layers."
evidence:
  - {id: ev-001, claim: "Velox GitHub repository publishes Velox under the Apache License 2.0.", source_url: "https://github.com/velox-foundation/velox", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {id: ev-002, claim: "Official Velox documentation covers the execution engine, operators, memory pools, and type system.", source_url: "https://velox-lib.io/docs/", source_tier: tier1_official_primary, version_scope: current, observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2026.12.04.00 confirmed via Official Velox GitHub tags page: newest tag is v2026.12.04.00, above v2026.10.23.00 and earlier weekly tags. (accessed 2026-12-12).", "source_url": "https://github.com/velox-foundation/velox/tags", "source_tier": "tier1_official_primary", "version_scope": "2026.12.04.00", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable version not verified in this record; versions.latest_stable is intentionally null."
  - "Velox connector and function coverage per embedding engine was not verified in this record."
spec:
  package_ecosystem: "C++ library (CMake)"
  package_name: "velox"
  install_command: "git clone https://github.com/velox-foundation/velox.git && cd velox && make"
  module_formats: ["c++ library", "static library"]
---

# Velox

## Overview
Velox is a C++ execution engine library for analytical querying. It provides vectorized operators for scans, filters, joins, and aggregations over columnar batches, with shared memory management and an expression system that engines such as Presto embed for native execution.

## When to use
- Analytical engines need a reusable vectorized execution library for scans, joins, aggregations, and expressions.
- Presto and compatible engines want shared C++ execution kernels instead of reimplementing operators.

## When to avoid
- You need an end-user SQL query service rather than an embeddable execution library for your own engine.

## Installation and setup
```bash
git clone https://github.com/velox-foundation/velox.git && cd velox && make -j4
```

## Configuration and usage
```cpp
#include "velox/expr/Expr.h"
#include "velox/vector/VectorTypes.h"
auto expr = velox::expr::allOf({"a", "b"});
// Host engines evaluate Velox expressions over columnar VectorPtr batches.
```

## Limitations and trade-offs
- Velox kernels accelerate engines that embed them, at the cost of C++ integration and memory-management complexity.
- Velox is only the execution layer; parsing, planning, connectors, and clustering belong to the embedding engine.

## Security and trust
- Velox runs in-process inside the host engine; apply the host engine authentication, authorization, and input validation.
- Run Velox as trusted in-process code; apply the same input validation as any in-process library code.

## Version notes
- Exact latest stable version is not verified in this record (`versions.latest_stable: null`); pin versions from official release notes.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official product page | Official source | 2026-12-11 |
| `ev-002` | Official documentation | Official docs | 2026-12-11 |

**Unknowns:** Exact latest stable version not verified in this record; versions.latest_stable is intentionally null. Velox connector and function coverage per embedding engine was not verified in this record.
