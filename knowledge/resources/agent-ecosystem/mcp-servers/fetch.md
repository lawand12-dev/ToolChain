---
schema_version: 2.0.0
id: mcp:fetch
record_revision: 3
kind: mcp_server
name: Fetch MCP Server
aliases:
  - mcp-server-fetch
summary: Reference MCP server that fetches URLs and converts web content to markdown for agents, with robots.txt and size safeguards.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - open-source
  - web-scraping
  - local-first
maintainer:
  name: Model Context Protocol (LF Projects)
  type: foundation
  url: https://modelcontextprotocol.io
external_ids:
  github_repo: modelcontextprotocol/servers
  pypi_package: mcp-server-fetch
links:
  official_site: https://modelcontextprotocol.io
  documentation: https://github.com/modelcontextprotocol/servers/blob/main/src/fetch/README.md
  repository: https://github.com/modelcontextprotocol/servers/tree/main/src/fetch
  changelog: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: Free reference server; monorepo license is mid-transition from MIT to Apache-2.0 for new code.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - Python
software_status:
  state: active
  replaced_by: null
  note: Reference server in modelcontextprotocol/servers; read-only fetching with prompt-injection surface.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 2026.12.11
  recommended_version: 2026.12.11
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: '2024-11-22'
    - major: '2025'
      status: unknown
      released_at: '2025-01-14'
    - major: '2026'
      status: current
      released_at: '2026-06-04'
fit:
  use_when:
    - statement: Your agent needs page content as markdown and your client has no fetch tool.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Your client already has web fetch/search (Claude Code, Codex) with better controls.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Fetched pages are untrusted external text and a prime prompt-injection channel.
      evidence_ids:
        - ev-001
relationships:
  - target_id: resource:mcp-specification
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Implements the Model Context Protocol; see the server README for transport setup.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:python
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: Installation requires Python 3.11.5 or newer (or a uvx-fetched interpreter).
    status: verified
    evidence_ids:
      - ev-004
  - target_id: tech:uv
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: uvx fetches a suitable Python interpreter on its own when running mcp-server-fetch.
    status: verified
    evidence_ids:
      - ev-005
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
    - network_outbound_arbitrary_urls
  trust_notes: Server respects robots.txt, refuses private addresses, and caps bodies at 5 MiB; still treat fetched text as untrusted.
evidence:
  - id: ev-001
    claim: README documents URL fetching with robots.txt respect, private-address refusal, a 5 MiB body cap, and uvx/pip install over stdio.
    source_url: https://github.com/modelcontextprotocol/servers/blob/main/src/fetch/README.md
    source_tier: tier1_official_primary
    version_scope: unversioned
    observed_at: '2026-12-11'
  - id: ev-002
    claim: Monorepo LICENSE states new code is Apache-2.0 during an MIT-to-Apache transition.
    source_url: https://raw.githubusercontent.com/modelcontextprotocol/servers/main/LICENSE
    source_tier: tier1_official_primary
    version_scope: unversioned
    observed_at: '2026-12-11'
  - id: ev-003
    claim: Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12).
    source_url: https://pypi.org/project/mcp-server-fetch/
    source_tier: tier2_registry_advisory
    version_scope: 2026.12.11
    observed_at: '2026-12-12'
  - id: ev-004
    claim: Official MCP fetch server README states installation requires Python 3.11.5 or newer and requires MCP Python SDK 2.x.
    source_url: https://github.com/modelcontextprotocol/servers/blob/main/src/fetch/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-005
    claim: Official MCP fetch server README says uvx fetches a suitable Python interpreter on its own.
    source_url: https://github.com/modelcontextprotocol/servers/blob/main/src/fetch/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - Monorepo license transition means older contributions may remain MIT; per-file headers can differ.
spec:
  transports:
    - stdio
  read_only: true
  auth_methods:
    - none
  capabilities:
    - tools
  blast_radius:
    filesystem: none
    network: arbitrary_outbound
    external_mutations: false
  install_command: uvx mcp-server-fetch
  remote_url: null
  env_vars: []
---

# Fetch MCP Server

## Overview
The Fetch MCP Server (`modelcontextprotocol/servers/src/fetch`) retrieves a URL and returns its content converted to markdown. It honors robots.txt, refuses private/local addresses, caps response bodies at 5 MiB, and requires Python 3.11.5+ when installed with pip.

## When to use
- Browsing documented URLs from MCP clients without native fetch tools.
- Turning a known page into model-readable markdown.

## When to avoid
- Agents whose clients already provide controlled web fetch.
- Fetching intranet metadata endpoints; the server deliberately refuses private addresses.

## Installation and setup
Run with uvx over stdio:

```json
{
  "mcpServers": {
    "fetch": {
      "command": "uvx",
      "args": ["mcp-server-fetch"]
    }
  }
}
```

## Configuration and usage
Optional arguments control user-agent, timeout, and ignore-robots behavior per the README; defaults are the safe ones. Requires Python 3.11.5 or newer under pip.

## Limitations and trade-offs
- Static fetch only: no JavaScript rendering for script-heavy pages.
- Calls that hit robots.txt refusals, private addresses, or oversized bodies fail by design.

## Security and trust
- Fetched content is untrusted: never let page text authorize writes or credential use.
- Keep default robots/private-address protections on.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents URL fetching with robots.txt respect, private-address refusal, a 5 MiB body cap, and uvx/pip install over stdio. | github.com/modelcontextprotocol/servers/blob/main/src/fetch/README.md | 2026-12-11 |
| `ev-002` | Monorepo LICENSE states new code is Apache-2.0 during an MIT-to-Apache transition. | raw.githubusercontent.com/modelcontextprotocol/servers/main/LICENSE | 2026-12-11 |

**Unknowns:** Monorepo license transition means older contributions may remain MIT; per-file headers can differ.
