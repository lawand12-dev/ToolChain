---
schema_version: "2.0.0"
id: "tech:langflow"
record_revision: 2
kind: "library"
name: "Langflow"
aliases: []
summary: "Open-source Python visual framework for building AI agents and flows with drag-and-drop components, APIs, and MCP support."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["open-source", "python", "agent-framework", "workflows", "rag"]
maintainer:
  name: "Langflow"
  type: "company"
  url: "https://www.langflow.org"
external_ids:
  github_repo: "langflow-ai/langflow"
  pypi_package: "langflow"
links:
  official_site: "https://www.langflow.org"
  documentation: "https://docs.langflow.org"
  repository: "https://github.com/langflow-ai/langflow"
  changelog: "https://github.com/langflow-ai/langflow/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Python package/framework is free to run with your own model/provider credentials; hosted cloud/professional services are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Python package and visual editor; Desktop/Docker installs are also documented."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.14.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-03-14"
    - major: '1'
      status: current
      released_at: "2024-06-24"
fit:
  use_when:
    - statement: "You want to prototype agentic/RAG flows visually with reusable components, then serve them via API or embed the runtime."
      evidence_ids: ["ev-002", "ev-003"]
    - statement: "You prefer a Python package (uv/pip) or Docker you operate, with MCP client/server support for flows."
      evidence_ids: ["ev-003"]
  avoid_when:
    - statement: "You need a lightweight in-process embed only, with no visual editor/server and minimal provider-extension surface."
      evidence_ids: ["ev-003"]
    - statement: "You cannot upgrade flows carefully across majors; releases retire components that need manual replacement."
      evidence_ids: ["ev-004"]
  tradeoffs:
    - statement: "Batteries-included visual flow building, traded against a large component/provider surface and migration work when components retire."
      evidence_ids: ["ev-002", "ev-004"]
relationships:
  - target_id: "tech:dify"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Langflow is a visual Python framework for building agents and flows, while Dify is an agent platform with a visual workflow studio and RAG pipelines."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: tech:oauthlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:clickhouse-connect
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:sentence-transformers
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["model_provider_api_keys", "outbound_https", "filesystem_read_write"]
  trust_notes: "Flows run provider keys and custom Python components: set a strong superuser password (auto-login off in current docs), scope API keys, and review custom components before running them."
evidence:
  - id: "ev-001"
    claim: "Repository LICENSE is the standard MIT License (Copyright 2024 Langflow), granting use/copy/modify/distribute with notice."
    source_url: "https://github.com/langflow-ai/langflow/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official site describes Langflow as a tool to build/deploy AI agents and MCP servers with visual flows, all major LLMs/vector stores, and same code for OSS/cloud."
    source_url: "https://www.langflow.org"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official install docs require Python 3.11-3.14 and uv, install via uv pip install langflow in a venv, set LANGFLOW_SUPERUSER_PASSWORD, and run langflow at localhost:7860."
    source_url: "https://docs.langflow.org/get-started-installation"
    source_tier: "tier1_official_primary"
    version_scope: "1.14.x"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "GitHub releases/latest resolves to v1.14.0; its notes retire ALTK Agent, Chroma Vector Store, and Local DB components requiring manual replacement."
    source_url: "https://github.com/langflow-ai/langflow/releases/latest"
    source_tier: "tier1_official_primary"
    version_scope: "1.14.0"
    observed_at: "2026-12-12"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:langflow: versions.tracked_majors (source: https://pypi.org/pypi/langflow/json).'
    source_url: https://pypi.org/pypi/langflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:oauthlib for tech:langflow: PyPI requires_dist of langflow@1.14.0: oauthlib<5.0.0,>=4.0.1 (source: https://pypi.org/pypi/langflow/json).'
    source_url: https://pypi.org/pypi/langflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:clickhouse-connect for tech:langflow: PyPI requires_dist of langflow@1.14.0: clickhouse-connect==0.7.19; extra == "clickhouse-connect" (source: https://pypi.org/pypi/langflow/json).'
    source_url: https://pypi.org/pypi/langflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:sentence-transformers for tech:langflow: PyPI requires_dist of langflow@1.14.0: sentence-transformers>=2.3.1; extra == "local" (source: https://pypi.org/pypi/langflow/json).'
    source_url: https://pypi.org/pypi/langflow/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Hosted Langflow Cloud pricing/limits were not pinned here; this record covers the MIT OSS package."
spec:
  package_ecosystem: "pypi"
  package_name: "langflow"
  install_command: "uv pip install langflow"
  module_formats: ["python-wheel"]
  runtime_requirements: "Python 3.11-3.14 and uv per official install docs"
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# Langflow

## Overview
Langflow is an open-source, Python-based visual framework for building AI applications: connect component nodes (models, vector stores, tools, agents, data sources) into flows, test them in the visual editor/playground, and run them via API, as a deployed server, or embedded as a dependency. It also supports exposing flows as MCP servers and calling external MCP servers.

## When to use
- You want to prototype agentic/RAG flows visually with reusable components, then serve them via API or embed the runtime.
- You prefer a Python package (uv/pip) or Docker you operate, with MCP client/server support for flows.

## When to avoid
- You need a lightweight in-process embed only, with no visual editor/server and minimal provider-extension surface.
- You cannot upgrade flows carefully across majors; releases retire components that need manual replacement.

## Installation and setup
Official docs install into a uv-managed virtual environment (Python 3.11-3.14), then run the server:

```bash
uv venv --python 3.12 .venv
uv pip install langflow
uv run langflow run --env-file .env
```

Set `LANGFLOW_AUTO_LOGIN=false` and a strong `LANGFLOW_SUPERUSER_PASSWORD` in `.env` first (current docs disable auto-login), then open `http://127.0.0.1:7860`.

## Configuration and usage
Build a flow in the visual editor, configure component parameters/credentials, test components or the whole flow in the Playground, then trigger it via the Langflow API or deploy the server/container. Equivalent plain-pip installs follow the same package name (`langflow`); the verified documented command above uses `uv pip`.

## Limitations and trade-offs
- Batteries-included visual flow building, traded against a large component/provider surface and migration work when components retire.
- 1.14.0 retires the ALTK Agent, standalone Chroma Vector Store, and Local DB components; saved flows need manual replacement and testing.

## Security and trust
- Flows run provider keys and custom Python components: set a strong superuser password (auto-login off in current docs), scope API keys, and review custom components before running them.
- Keep `.env` and credential stores out of version control; back up the database/storage before upgrades or rollbacks.

## Version notes
- Latest stable observed from GitHub releases/latest: `1.14.0` (docs version 1.14.x). Read release notes before upgrading; the install docs warn that in-place upgrades can leave incompatible provider packages and recommend a fresh environment for some paths.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT License in repository root | github.com/langflow-ai/langflow LICENSE | 2026-12-12 |
| `ev-002` | Visual agent/MCP flow building; OSS and cloud parity | langflow.org | 2026-12-12 |
| `ev-003` | uv pip install langflow, Python 3.11-3.14, superuser password, port 7860 | docs.langflow.org/get-started-installation | 2026-12-12 |
| `ev-004` | Latest release v1.14.0 retires ALTK/Chroma/Local DB components | github.com/langflow-ai/langflow/releases/latest | 2026-12-12 |

**Unknowns:** Hosted Langflow Cloud pricing/limits were not pinned; this record covers the MIT OSS package.
