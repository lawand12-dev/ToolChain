---
schema_version: 2.0.0
id: tech:mem0
record_revision: 4
kind: library
name: Mem0
aliases:
  - mem0ai
summary: Open-source Python memory library for LLM applications that extracts, stores, and retrieves user and agent memories so agents personalize across sessions.
primary_category: agent-ecosystem
subcategory: agent-memory-context
tags:
  - open-source
  - python
  - rag
  - vector-search
  - llm-sdk
  - y-combinator
maintainer:
  name: Mem0
  type: company
  url: https://mem0.ai
external_ids:
  github_repo: mem0ai/mem0
  pypi_package: mem0ai
links:
  official_site: https://mem0.ai
  documentation: https://docs.mem0.ai
  repository: https://github.com/mem0ai/mem0
  changelog: https://github.com/mem0ai/mem0/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source library is free to run with your own model, embedding, and vector-store providers; any hosted Mem0 offering is separate.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - Python
software_status:
  state: active
  replaced_by: null
  note: Python library record via the mem0ai PyPI package (pip install mem0ai); exact latest version was not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 2.2.1
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: '2024-05-18'
    - major: '1'
      status: unknown
      released_at: '2025-10-16'
    - major: '2'
      status: current
      released_at: '2026-04-16'
fit:
  use_when:
    - statement: Your LLM application needs to extract and recall user or agent memories across sessions without building a memory pipeline from scratch.
      evidence_ids:
        - ev-002
    - statement: You want an embeddable Python memory library with pluggable LLM, embedding, and vector-store providers.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: You only need stateless single-turn LLM calls with no cross-session recall.
      evidence_ids:
        - ev-002
    - statement: You need a fully managed temporal knowledge-graph memory service rather than a library you operate providers for yourself.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: Embedding memory extraction in-process is flexible, at the cost of operating and configuring its LLM, embedding, and vector-store providers yourself.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:letta
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both give agents persistent memory; Mem0 is an embeddable memory library, Letta is a stateful agent framework and server managing memory tiers.
    status: conditional
    evidence_ids:
      - ev-002
  - target_id: mcp:memory
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both persist agent memory; Mem0 builds extracted semantic memories with search, the Memory MCP server stores an explicit knowledge graph over stdio.
    status: conditional
    evidence_ids:
      - ev-002
  - target_id: tech:zep
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both add a memory layer to LLM applications across sessions; Mem0 is an embeddable library while Zep is a hosted memory-graph service.
    status: conditional
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
    - llm_provider_api_keys
    - embedding_and_vector_store_credentials
    - outbound_https
  trust_notes: Memories can contain personal data extracted from conversations; scope storage per user, support deletion, and review what the library sends to configured providers.
evidence:
  - id: ev-001
    claim: mem0ai/mem0 is licensed under Apache-2.0 and provides the Mem0 memory library for LLM applications.
    source_url: https://github.com/mem0ai/mem0/blob/main/LICENSE
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Official Mem0 documentation describes adding a memory layer to LLM applications to store and retrieve memories across sessions.
    source_url: https://docs.mem0.ai
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Official Mem0 Python SDK release v2.2.1 published 2026-09-25 on the mem0ai/mem0 GitHub releases page.
    source_url: https://github.com/mem0ai/mem0/releases/tag/v2.2.1
    source_tier: tier1_official_primary
    version_scope: 2.2.1
    observed_at: '2026-12-13'
  - id: ev-004
    claim: Official Y Combinator directory page lists this company in the Summer 2024 batch (Active).
    source_url: https://www.ycombinator.com/companies/mem0
    source_tier: tier4_community_unverified
    version_scope: null
    observed_at: '2026-12-12'
unknowns:
  - Hosted Mem0 pricing, limits, and provider defaults were not pinned here.
spec:
  package_ecosystem: pypi
  package_name: mem0ai
  install_command: pip install mem0ai
  module_formats:
    - python-wheel
  runtime_requirements: null
  tree_shakeable: null
  typescript_types: null
  zero_dependencies: false
---

# Mem0

## Overview
Mem0 is an open-source memory library for LLM applications. Applications add conversations or facts to Mem0, which extracts durable memories, stores them with embeddings in a configured vector store, and retrieves relevant memories later so agents can personalize behaviour across sessions.

This record pins the Python library distributed as `mem0ai` on PyPI (`pip install mem0ai`). Any hosted Mem0 platform is a separate operating choice from embedding the library in your own application.

## When to use
- Your LLM application needs to extract and recall user or agent memories across sessions without building a memory pipeline from scratch.
- You want an embeddable Python memory library with pluggable LLM, embedding, and vector-store providers.

## When to avoid
- You only need stateless single-turn LLM calls with no cross-session recall.
- You need a fully managed temporal knowledge-graph memory service rather than a library you operate providers for yourself.

## Installation and setup
Install the library from PyPI into your Python environment, then configure your LLM, embedding, and vector-store providers per the official docs:

```bash
pip install mem0ai
```

## Configuration and usage
Initialize the memory client with your provider credentials from environment config, add messages or facts for a user, and search memories before answering:

```python
# configure providers via environment, then add/search memories per docs.mem0.ai
```

## Limitations and trade-offs
- The library does not remove provider operations: model and embedding costs, vector-store hosting, and memory quality monitoring stay with your team.
- Extracted memories can be wrong or stale; applications need correction and deletion paths for user data.

## Security and trust
- Memories can contain personal data extracted from conversations; scope storage per user, support deletion, and review what the library sends to configured providers.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | mem0ai/mem0 is licensed under Apache-2.0 and provides the Mem0 memory | Official primary source | 2026-12-11 |
| `ev-002` | Official Mem0 documentation describes adding a memory layer to LLM app | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
