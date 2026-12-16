---
schema_version: 2.0.0
id: mcp:time
record_revision: 3
kind: mcp_server
name: Time MCP Server
aliases:
  - mcp-server-time
summary: Reference MCP server giving agents current time and timezone conversion without relying on model-internal clocks.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
  - mcp
  - open-source
  - reference
  - local-first
maintainer:
  name: Model Context Protocol (LF Projects)
  type: foundation
  url: https://modelcontextprotocol.io
external_ids:
  github_repo: modelcontextprotocol/servers
  pypi_package: mcp-server-time
links:
  official_site: https://modelcontextprotocol.io
  documentation: https://github.com/modelcontextprotocol/servers/blob/main/src/time/README.md
  repository: https://github.com/modelcontextprotocol/servers/tree/main/src/time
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
  note: Reference server in modelcontextprotocol/servers; stateless stdio time utilities.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 2026.12.5
  recommended_version: 2026.12.5
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: '2024-11-29'
    - major: '2025'
      status: unknown
      released_at: '2025-07-01'
    - major: '2026'
      status: current
      released_at: '2026-01-27'
fit:
  use_when:
    - statement: Your agent must schedule, convert timezones, or reason about current dates reliably.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: Your client already injects current time into context; this server adds nothing.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Correctness depends on the host system clock and tz database, not the model.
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
    conditions: The README requires MCP Python SDK 2.x (mcp>=2.3,<3), so a Python runtime is required.
    status: verified
    evidence_ids:
      - ev-004
  - target_id: tech:uv
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Installation via uvx runs mcp-server-time directly with no separate install step.
    status: verified
    evidence_ids:
      - ev-005
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Stateless and side-effect free; main risk is acting on a wrong host clock.
evidence:
  - id: ev-001
    claim: README documents current time and timezone conversion tools over stdio via uvx or pip.
    source_url: https://github.com/modelcontextprotocol/servers/blob/main/src/time/README.md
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
    source_url: https://pypi.org/project/mcp-server-time/
    source_tier: tier2_registry_advisory
    version_scope: 2026.12.5
    observed_at: '2026-12-12'
  - id: ev-004
    claim: Official MCP time server README states it requires MCP Python SDK 2.x (mcp>=2.3,<3).
    source_url: https://github.com/modelcontextprotocol/servers/blob/main/src/time/README.md
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-005
    claim: Official MCP time server README installation section says using uv is recommended and uvx runs mcp-server-time directly.
    source_url: https://github.com/modelcontextprotocol/servers/blob/main/src/time/README.md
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
    network: none
    external_mutations: false
  install_command: uvx mcp-server-time
  remote_url: null
  env_vars: []
---

# Time MCP Server

## Overview
The Time MCP Server (`modelcontextprotocol/servers/src/time`) exposes two utility tools: get the current time (optionally for a named timezone) and convert times between timezones, using the host system clock and tz database.

## When to use
- Scheduling, deadline, and timezone-conversion reasoning in agents.
- Any tool-using workflow that must not guess the current date from training data.

## When to avoid
- Clients that already provide authoritative current-time context.
- Workflows needing alarms/timers; this server is stateless.

## Installation and setup
Run with uvx over stdio:

```json
{
  "mcpServers": {
    "time": {
      "command": "uvx",
      "args": ["mcp-server-time"]
    }
  }
}
```

## Configuration and usage
Optionally pass `--local-timezone` arguments per the README. No credentials or network access are involved.

## Limitations and trade-offs
- Accuracy is exactly the host clock's accuracy.
- No scheduling or notification capability.

## Security and trust
- Side-effect free; still verify host time sync (NTP) for deadline-critical use.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents current time and timezone conversion tools over stdio via uvx or pip. | github.com/modelcontextprotocol/servers/blob/main/src/time/README.md | 2026-12-11 |
| `ev-002` | Monorepo LICENSE states new code is Apache-2.0 during an MIT-to-Apache transition. | raw.githubusercontent.com/modelcontextprotocol/servers/main/LICENSE | 2026-12-11 |

**Unknowns:** Monorepo license transition means older contributions may remain MIT; per-file headers can differ.
