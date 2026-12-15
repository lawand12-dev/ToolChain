---
schema_version: 2.0.0
id: skill:toolchain-catalog-research
record_revision: 3
kind: agent_skill
name: ToolChain Catalog Research Skill
aliases:
  - catalog-research
summary: Portable SKILL.md instruction pack teaching coding agents to query the ToolChain MCP server progressively while honoring evidence and unknowns.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
  - agent-skill
  - agentskills-io
  - mcp-client
  - evidence-first
  - read-only
  - open-source
maintainer:
  name: ToolChain Contributors
  type: community
  url: https://github.com/lawand12-dev/ToolChain
external_ids:
  github_repo: lawand12-dev/ToolChain
links:
  official_site: null
  documentation: https://github.com/lawand12-dev/ToolChain/blob/main/skills/catalog-research/SKILL.md
  repository: https://github.com/lawand12-dev/ToolChain
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source skill.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - cross-platform
languages:
  - Markdown
software_status:
  state: active
  replaced_by: null
  note: Conforms to agentskills.io progressive disclosure format.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 2.0.0
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: null
fit:
  use_when:
    - statement: Your coding agent connects to the ToolChain MCP server and needs concise rules for progressive, evidence-first lookup.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: No ToolChain MCP server or local catalog snapshot is available in the agent environment.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Consumes roughly 80-100 tokens at Level 1 discovery in the host system prompt even when inactive.
      evidence_ids:
        - ev-002
relationships:
  - target_id: mcp:upstash-context7
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Pairs ToolChain comparative discovery with Context7 versioned API syntax retrieval.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: resource:agentskills-spec
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: The skill follows agentskills.io progressive-disclosure specification for Level 1 and Level 2 loading.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: resource:mcp-specification
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: The skill teaches querying an MCP server that implements the Model Context Protocol specification.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: prompt_instructions
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - mcp_read_only_tools
  trust_notes: Pure Markdown instructions with zero executable scripts.
evidence:
  - id: ev-001
    claim: SKILL.md defines progressive 6-tool read-only retrieval rules without duplicating catalog records.
    source_url: https://github.com/lawand12-dev/ToolChain/blob/main/skills/catalog-research/SKILL.md
    source_tier: tier1_official_primary
    version_scope: 2.0.0
    observed_at: '2026-12-01'
  - id: ev-002
    claim: agentskills.io specification defines Level 1 name/description discovery (~100 tokens) and Level 2 body loading.
    source_url: https://agentskills.io/specification
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-01'
  - id: ev-003
    claim: Official ToolChain website presents the catalog and MCP server that this skill teaches users to query.
    source_url: https://toolchain.run
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: '2026-12-11'
unknowns:
  - Empirical trigger recall across smaller open-weight coding models has not yet been benchmarked.
spec:
  spec_standard: agentskills.io
  compatible_agents:
    - claude-code
    - codex
    - cursor
    - opencode
    - antigravity
  trigger_summary: Activates when the agent needs to discover, compare, or verify engineering tools with sourced evidence.
  has_executable_scripts: false
  install_command: npx skills add lawand12-dev/ToolChain --skill catalog-research
  allowed_tools:
    - list_taxonomy
    - search_resources
    - get_resource
    - compare_resources
    - get_compatibility
    - get_collection
  bundled_dirs: []
  content_hash_sha256: null
---

# ToolChain Catalog Research Skill

## Overview
Portable `SKILL.md` package instructing coding agents *when* and *how* to query the ToolChain MCP server progressively while honoring evidence provenance and explicit unknowns.

## When to use
- Pairing with the ToolChain MCP server so agents default to compact Layer 1 search and Layer 3 section reads instead of loading full documents.

## When to avoid
- Never duplicate catalog records inside this skill; skills teach workflows while the MCP server owns the data.

## Installation and setup
```bash
npx skills add lawand12-dev/ToolChain --skill catalog-research
```

## Configuration and usage
Level 1 loads only `name` and `description`. On activation, the <150-line body guides agents through `list_taxonomy` -> `search_resources` -> `compare_resources` / `get_compatibility` -> `get_resource(detail="section")`.

## Limitations and trade-offs
- Prompt skills are advisory; hard read-only guarantees live in the MCP server itself.

## Security and trust
- Contains zero executable scripts (`has_executable_scripts: false`).
- Pin skills with `skills-lock.json` SHA-256 content hashes when installing remotely.

## Version notes
- `2.0.0` aligns with the 6-tool ToolChain v2 MCP surface and 4 URI Resource Templates.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Local skill definition | ToolChain repo | 2026-12-01 |
| `ev-002` | Progressive disclosure spec | agentskills.io | 2026-12-01 |
| `ev-003` | Official site | Official site | 2026-12-11 |

**Unknowns:** Cross-host trigger precision on small local coding models needs benchmarking.
