---
schema_version: 2.0.0
id: mcp:mcp-grafana
record_revision: 2
kind: mcp_server
name: Grafana MCP Server
aliases:
- mcp-grafana
summary: Grafana's MCP server exposing dashboards, panels, datasources, alerting, and search/logs/traces tools against a Grafana instance.
primary_category: agent-ecosystem
subcategory: mcp-servers
tags:
- mcp
- open-source
- observability
- api-first
maintainer:
  name: Grafana
  type: company
  url: https://grafana.com
external_ids:
  github_repo: grafana/mcp-grafana
links:
  official_site: null
  documentation: https://github.com/grafana/mcp-grafana/blob/main/README.md
  repository: https://github.com/grafana/mcp-grafana
  changelog: https://github.com/grafana/mcp-grafana/releases
  security_advisories: https://github.com/grafana/mcp-grafana/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 server code; Grafana Cloud/instance usage follows your Grafana plan.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
- cloud
languages:
- Go
software_status:
  state: active
  replaced_by: null
  note: Official Grafana server; runs locally via uvx/binary/Docker/Helm against GRAFANA_URL.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: "2.7.0"
  recommended_version: "2.7.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your agent needs dashboard, panel-query, alert, or logs/traces access in Grafana.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You only need rendered dashboard images; query tools are overkill.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: Tool surface tracks your Grafana version and token scopes; X-Ray tools are opt-in.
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
- target_id: "tech:grafana"
  relation: "integrates_with"
  source_version_range: null
  target_version_range: null
  conditions: "The server connects MCP clients to a Grafana instance configured with GRAFANA_URL and exposes dashboard tools."
  status: "verified"
  evidence_ids: ["ev-001"]
- target_id: "tech:loki"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "The server exposes Loki logging query tools alongside Grafana dashboard tools."
  status: "verified"
  evidence_ids: ["ev-001"]
security:
  execution_model: mixed
  osv_ecosystem: Go
  openssf_scorecard: null
  permissions_required:
  - grafana_service_account_token_env
  - network_outbound_grafana_api
  trust_notes: Use a scoped Grafana service-account token; dashboard write tools can alter production observability assets.
evidence:
- id: ev-001
  claim: README documents uvx, Docker, binary, and Helm installs, GRAFANA_URL and token env vars, and dashboard/logging tools.
  source_url: https://github.com/grafana/mcp-grafana/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata shows Apache-2.0 license for grafana/mcp-grafana.
  source_url: https://github.com/grafana/mcp-grafana
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Version and install guidance confirmed from official registry/repository source (accessed 2026-12-12)."
  source_url: https://github.com/grafana/mcp-grafana/releases/tag/v2.7.0
  source_tier: tier1_official_primary
  version_scope: "2.7.0"
  observed_at: '2026-12-12'
unknowns:
- Per-tool enablement flags and Grafana-version compatibility were not recorded exhaustively; see the README usage section.
spec:
  transports:
  - stdio
  read_only: false
  auth_methods:
  - env_credentials
  capabilities:
  - tools
  blast_radius:
    filesystem: none
    network: allowlisted_api
    external_mutations: true
  install_command: uvx mcp-grafana
  remote_url: null
  env_vars:
  - name: GRAFANA_URL
    required: true
    secret: false
    purpose: Base URL of your Grafana instance (cloud or self-hosted).
  - name: GRAFANA_SERVICE_ACCOUNT_TOKEN
    required: false
    secret: true
    purpose: Scoped Grafana service-account token for API access.
---

# Grafana MCP Server

## Overview
Grafana MCP Server (`grafana/mcp-grafana`) exposes Grafana as MCP tools: dashboards and panels (including panel query execution), datasources, folders, alert rules, and search/logs/traces (Loki, Tempo, with X-Ray opt-in). It runs locally via `uvx mcp-grafana`, a binary, Docker, or Helm, authenticating with `GRAFANA_URL` plus a service-account token.

## When to use
- Incident workflows where an agent queries panels, Loki logs, or Tempo traces directly.
- Dashboard inventory and alert-rule review through tools.

## When to avoid
- Public unauthenticated Grafana exposure with a powerful token attached to an agent.
- Hosts without Python/uv tooling for the uvx path (use binary/Docker instead).

## Installation and setup
Standard uvx stdio configuration:

```json
{
  "mcpServers": {
    "grafana": {
      "command": "uvx",
      "args": ["mcp-grafana"],
      "env": {
        "GRAFANA_URL": "https://your-instance.grafana.net",
        "GRAFANA_SERVICE_ACCOUNT_TOKEN": "${GRAFANA_SERVICE_ACCOUNT_TOKEN}"
      }
    }
  }
}
```

## Configuration and usage
Enable only the tool groups you need with the server's flags (X-Ray tools are disabled by default). For Grafana Cloud use your instance URL; self-managed uses your host URL.

## Limitations and trade-offs
- Available tools depend on Grafana edition/version and datasource plugins installed.
- Panel-query execution can be expensive against large datasources.

## Security and trust
- Mint a dedicated, least-privilege service-account token and rotate it.
- Treat dashboard/log contents returned to the agent as sensitive operational data.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README documents uvx, Docker, binary, and Helm installs, GRAFANA_URL and token env vars, and dashboard/logging tools. | github.com/grafana/mcp-grafana/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows Apache-2.0 license for grafana/mcp-grafana. | github.com/grafana/mcp-grafana | 2026-12-11 |

**Unknowns:** Per-tool enablement flags and Grafana-version compatibility were not recorded exhaustively; see the README usage section.
