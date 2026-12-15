---
schema_version: "2.0.0"
id: tech:graphiti
record_revision: 2
kind: library
name: Graphiti
aliases: []
summary: "Open-source Python framework for building temporal knowledge graphs for AI agents, tracking facts with validity windows and provenance over ingested episodes."
primary_category: agent-ecosystem
subcategory: agent-memory-context
tags: [open-source, python, graph-database, memory, rag]
maintainer:
  name: Zep
  type: company
  url: https://www.getzep.com
external_ids:
  github_repo: getzep/graphiti
  pypi_package: graphiti-core
links:
  official_site: https://www.getzep.com
  documentation: https://help.getzep.com/graphiti
  repository: https://github.com/getzep/graphiti
  changelog: https://github.com/getzep/graphiti/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache-2.0 open-source framework; you supply and pay for the graph database, LLM, and embedder."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: [linux, macos, windows]
languages: [Python]
software_status:
  state: active
  replaced_by: null
  note: "Python library via pip install graphiti-core; requires a graph database backend and an LLM provider configured by the application."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 0.32.1
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-08-27"
fit:
  use_when:
  - statement: Your agents need facts that change over time tracked with validity windows, provenance to source episodes, and historical queries.
    evidence_ids: ["ev-002"]
  - statement: You will operate your own graph database and LLM/embedder and want to build temporal context graphs inside your application.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You want a managed memory service with ingestion, tenancy, and retrieval operated for you rather than a self-built framework.
    evidence_ids: ["ev-002"]
  - statement: You only need flat document chunks or a simple vector store with no temporal fact invalidation.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Temporal provenance and incremental updates, at the cost of operating the graph database, LLM extraction, and retrieval service yourself.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:mem0
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both add persistent memory to LLM applications; Graphiti builds temporal knowledge graphs you operate, Mem0 is an embeddable extracted-memory library.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: tech:zep
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Graphiti is the self-hosted graph construction framework inside Zep; Zep is the managed context layer serving graphs in production.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:neo4j"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Graphiti installation requirements list Neo4j 5.26 as a bring-your-own graph database option."
  status: "verified"
  evidence_ids: ["ev-004"]
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required: [llm_provider_api_keys, graph_database_credentials, outbound_https]
  trust_notes: "Episodes and extracted facts can contain personal data sent to your configured LLM; scope tenancy per application, support deletion, and do not expose the reference MCP/REST servers without adding auth."
evidence:
- id: ev-001
  claim: getzep/graphiti is licensed under Apache-2.0 per the repository LICENSE file.
  source_url: https://raw.githubusercontent.com/getzep/graphiti/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-002
  claim: Graphiti README describes a framework for building and querying temporal context graphs for AI agents, installed via pip install graphiti-core with your own graph DB, LLM, and embedder.
  source_url: https://github.com/getzep/graphiti/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-003
  claim: Official Graphiti documentation at help.getzep.com/graphiti provides guides and API documentation for the framework.
  source_url: https://help.getzep.com/graphiti
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-004"
  claim: "Official getzep/graphiti README lists installation requirements including Neo4j 5.26 and Bring your own: Neo4j, FalkorDB, Amazon Neptune, or Relate."
  source_url: "https://github.com/getzep/graphiti/blob/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Exact latest stable core version was not pinned; the latest GitHub release tag seen was mcp-v1.1.5, scoped to the MCP server, so latest_stable is null.
- Graph database, LLM, and embedder costs for a production deployment were not pinned here.
spec:
  package_ecosystem: pypi
  package_name: graphiti-core
  install_command: pip install graphiti-core
  module_formats: [python-wheel]
  runtime_requirements: "Python 3.11+; graph database backend (Neo4j, FalkorDB, Amazon Neptune, or Relate) and LLM/embedder provider"
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# Graphiti

## Overview
Graphiti is an open-source Python framework for building and querying temporal context graphs for AI agents. Applications ingest episodes (messages or structured data); Graphiti extracts entities and facts with validity windows, invalidates superseded facts instead of deleting them, and keeps provenance back to source episodes. Retrieval combines semantic, keyword, and graph traversal search.

You supply the graph database, LLM, and embedder, and build tenancy, access control, and operations around the library. Zep is the managed context layer built on Graphiti; this record pins the self-hosted framework.

## When to use
- Your agents need facts that change over time tracked with validity windows, provenance to source episodes, and historical queries.
- You will operate your own graph database and LLM/embedder and want to build temporal context graphs inside your application.

## When to avoid
- You want a managed memory service with ingestion, tenancy, and retrieval operated for you rather than a self-built framework.
- You only need flat document chunks or a simple vector store with no temporal fact invalidation.

## Installation and setup
Install the library from PyPI, then configure a graph driver and LLM/embedder per the official docs:

```bash
pip install graphiti-core
```

## Configuration and usage
Construct a driver for your graph database, then add episodes and search the resulting graph:

```python
from graphiti_core import Graphiti
from graphiti_core.driver.neo4j_driver import Neo4jDriver

graphiti = Graphiti(graph_driver=Neo4jDriver(uri="bolt://localhost:7687", user="neo4j", password="..."))
# await graphiti.add_episode(...) per official docs, then search edges/nodes
```

## Limitations and trade-offs
- Temporal provenance and incremental updates, at the cost of operating the graph database, LLM extraction, and retrieval service yourself.
- Extraction quality depends on structured-output-capable LLM providers; weak models can produce incorrect schemas or ingestion failures.

## Security and trust
- Episodes and extracted facts can contain personal data sent to your configured LLM; scope tenancy per application and support deletion.
- The reference MCP and REST servers ship without authentication or prompt-injection protection; do not expose them to untrusted networks.

## Version notes
Recorded with `latest_stable: null`: the latest GitHub release tag seen was `mcp-v1.1.5`, scoped to the MCP server rather than the core library, so no core version is pinned here. Check official releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | getzep/graphiti is licensed under Apache-2.0 per the repository LICENSE file. | https://raw.githubusercontent.com/getzep/graphiti/main/LICENSE | 2026-12-12 |
| `ev-002` | Graphiti README describes a framework for building and querying temporal context graphs for AI agents, installed via pip install graphiti-core with your own graph DB, LLM, and embedder. | https://github.com/getzep/graphiti/blob/main/README.md | 2026-12-12 |
| `ev-003` | Official Graphiti documentation at help.getzep.com/graphiti provides guides and API documentation for the framework. | https://help.getzep.com/graphiti | 2026-12-12 |

**Unknowns:** Exact latest stable core version was not pinned; the latest GitHub release tag seen was mcp-v1.1.5, scoped to the MCP server, so latest_stable is null. Graph database, LLM, and embedder costs for a production deployment were not pinned here.
