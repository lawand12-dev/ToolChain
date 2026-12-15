---
schema_version: "2.0.0"
id: "tech:mongodb-compass"
record_revision: 2
kind: "developer_tool"
name: "MongoDB Compass"
aliases: ["mongodb compass gui"]
summary: "Free GUI tool from MongoDB for exploring document collections, running mongosh queries, visualising data schemas, and managing indexes on MongoDB deployments."
primary_category: "developer-tools"
subcategory: "database-dev-tools"
tags: ["nosql", "desktop", "cross-platform", "local-first"]
maintainer:
  name: "MongoDB"
  type: "company"
  url: "https://www.mongodb.com"
external_ids:
  github_repo: "mongodb-js/compass"
links:
  official_site: "https://www.mongodb.com/products/tools/compass"
  documentation: "https://www.mongodb.com/docs/compass/current/"
  repository: "https://github.com/mongodb-js/compass"
license:
  spdx: SSPL-1.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free GUI tool from MongoDB; exact licence terms were not pinned as one SPDX record here."
  status: "unknown"
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  note: "MongoDB's official GUI, shipped alongside mongosh and the MongoDB shell ecosystem; actively developed by MongoDB."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.53.4"
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2022-07-25"
fit:
  use_when:
    - {statement: "You browse MongoDB collections visually and want schema analysis, document views, and query-building help.", evidence_ids: ["ev-002"]}
    - {statement: "You validate aggregation pipelines and index usage in a GUI before codifying them in application code.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You query many database engines in one tool; Compass is MongoDB-only, so use DBeaver for heterogeneous SQL/NoSQL work.", evidence_ids: ["ev-002"]}
    - {statement: "You need scriptable operations only; mongosh covers automation without the GUI's learning surface.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The canonical visual MongoDB browser with schema and aggregation tooling, traded against single-engine scope and vendor terms not pinned as one SPDX record.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:mongodb", relation: "works_with", conditions: "Compass connects to MongoDB deployments to browse collections, run queries and aggregations, and manage indexes.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:dbeaver", relation: "alternative_to", conditions: "Both are database GUIs; Compass is MongoDB's document-native tool, DBeaver is a universal JDBC/ODBC client for many engines.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Compass UI is built with React components from its compass-components package."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Compass stores connection strings that may embed credentials; use SCRAM/TLS connections, least-privilege users for browsing, and guard exported connection strings."
evidence:
  - {id: "ev-001", claim: "MongoDB's official Compass page presents Compass as the visual GUI for exploring MongoDB data, for builders and business users alike.", source_url: "https://www.mongodb.com/products/tools/compass", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "MongoDB Compass documentation covers connecting, browsing collections, query and aggregation builders, and schema views.", source_url: "https://www.mongodb.com/docs/compass/current/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official mongodb-js/compass release v1.53.4 confirms latest stable version 1.53.4.", source_url: "https://github.com/mongodb-js/compass/releases/tag/v1.53.4", source_tier: "tier1_official_primary", version_scope: "1.53.4", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: MongoDB Compass is described as the free GUI tool for data exploration with Download Free on official MongoDB page. (accessed 2026-12-12).", "source_url": "https://www.mongodb.com/products/tools/compass", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official mongodb-js/compass releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/mongodb-js/compass/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official mongodb-js/compass LICENSE file contains the Server Side Public License (SSPL) text."
    source_url: "https://raw.githubusercontent.com/mongodb-js/compass/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official mongodb-js/compass README lists @mongodb-js/compass-components as the React Components used in Compass."
    source_url: "https://raw.githubusercontent.com/mongodb-js/compass/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check mongodb.com downloads before citing one."
  - "No single SPDX identifier is recorded here; Compass terms are set by MongoDB and should be checked before redistribution."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "apt", "dnf"]
  primary_workflows: ["document_browsing", "query_and_aggregation_building", "schema_analysis", "index_management"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# MongoDB Compass

## Overview
MongoDB Compass is MongoDB's official GUI: connect to a deployment, browse databases and collections as documents, build queries and aggregation pipelines with visual help, inspect inferred schemas, and manage indexes. It is the visual counterpart to mongosh for developers and operators who think in documents and schemas rather than tables. It speaks only MongoDB; heterogeneous shops pair it with a universal client such as DBeaver.

## When to use
- You browse MongoDB collections visually and want schema analysis, document views, and query-building help.
- You validate aggregation pipelines and index usage in a GUI before codifying them in application code.

## When to avoid
- You query many database engines in one tool; Compass is MongoDB-only, so use DBeaver for heterogeneous SQL/NoSQL work.
- You need scriptable operations only; mongosh covers automation without the GUI's learning surface.

## Installation and setup
Install MongoDB Compass with the package manager for your platform:
```bash
brew install --cask mongodb-compass
# or download the Compass installer for your OS from mongodb.com
```

## Configuration and usage
Connections are saved locally (connection strings may embed credentials); verify the same deployment with mongosh before editing data:
```bash
mongosh --eval 'db.runCommand({ping:1})' mongodb://localhost:27017
# in Compass: open the deployment, browse collections, use the Aggregations tab to prototype pipelines
```

## Limitations and trade-offs
- MongoDB-only scope: every other engine needs a different tool, so heterogeneous teams maintain two GUIs.
- Visual query builders help prototyping, but production pipelines still belong in tested application code.
- Licence terms are vendor-set and not pinned as a single SPDX identifier in this record.

## Security and trust
- Connection strings saved by Compass can contain passwords; treat the app's stored connections and exports as secrets.
- Compass executes queries and aggregations with your MongoDB user's privileges; browse production with read-only roles first.

## Version notes
- Exact latest stable release was not pinned for this record; check mongodb.com/products/tools/compass downloads for the current release.
- No single SPDX identifier is recorded for Compass in this record; check MongoDB's current licence terms before redistributing it.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MongoDB Compass repository and licence | mongodb.com | 2026-12-11 |
| `ev-002` | Official MongoDB Compass documentation | mongodb.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check mongodb.com downloads before citing one. No single SPDX identifier is recorded here; Compass terms are set by MongoDB and should be checked before redistribution.
