---
schema_version: "2.0.0"
id: "tech:fastmcp"
record_revision: 2
kind: "framework"
name: "fastmcp"
aliases: []
summary: "The fast, Pythonic way to build MCP servers and clients."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "fastmcp", github_repo: "PrefectHQ/fastmcp"}
links:
  official_site: "https://gofastmcp.com"
  documentation: https://gofastmcp.com/docs/getting-started/welcome
  repository: "https://github.com/PrefectHQ/fastmcp"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.2.9 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.2.9", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-11-30"}, {major: "1", status: "unknown", released_at: "2025-04-11"}, {major: "2", status: "unknown", released_at: "2025-04-11"}, {major: "3", status: "unknown", released_at: "2026-02-18"}, {major: "4", status: "current", released_at: "2026-08-31"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: The fast, Pythonic way to build MCP servers and clients."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:fastapi
    relation: integrates_with
    conditions: "FastMCP documentation provides a FastAPI integration for combining FastMCP apps with FastAPI applications."
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "FastMCP is a Python framework for building MCP servers and clients."
    status: "verified"
    evidence_ids: ["ev-006", "ev-007"]
  - target_id: "tech:mcp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "FastMCP builds Model Context Protocol servers and clients in Python."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official PrefectHQ/fastmcp LICENSE file contains Apache License Version 2.0 terms for FastMCP.", source_url: "https://github.com/PrefectHQ/fastmcp/blob/main/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official FastMCP documentation presents FastMCP as the fast Pythonic way to build MCP servers and clients.", source_url: "https://gofastmcp.com/docs/getting-started/welcome", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official PrefectHQ/fastmcp repository contains the FastMCP framework source code."
    source_url: "https://github.com/PrefectHQ/fastmcp"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official FastMCP documentation includes a FastAPI integration page for combining FastMCP apps with FastAPI."
    source_url: "https://gofastmcp.com/docs/integrations/fastapi"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official FastMCP getting-started documentation explains creating MCP servers with FastMCP."
    source_url: "https://gofastmcp.com/docs/getting-started/welcome"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/PrefectHQ/fastmcp). README for PrefectHQ/fastmcp describes “The fast, Pythonic way to build MCP servers and clients.”; model/capabilities taken from README feature…'
    source_url: https://github.com/PrefectHQ/fastmcp
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official Python site presents the Python programming language used to build FastMCP."
    source_url: "https://www.python.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Jeremiah Lowin, Nate Nowack
  type: unknown
spec:
  domain: mcp_server_framework
  primary_languages:
    - Python
  rendering_or_execution_model: Fast Pythonic framework for building MCP servers and clients with decorator-style registration
  install_command: pip install fastmcp
  routing_model: null
  deployment_targets: []
  built_in_capabilities:
    - mcp_servers
    - mcp_clients
    - tools
    - resources
    - prompts
  starter_cli: null
---

# fastmcp

## Overview
The fast, Pythonic way to build MCP servers and clients.

## When to use
- You are working on a pypi project and need: The fast, Pythonic way to build MCP servers and clients.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install fastmcp
```

## Configuration and usage
See the upstream documentation at https://gofastmcp.com; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.2.9 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists fastmcp version 4.2.9 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/fastmcp/json | 2026-12-12 |
| `ev-002` | Demand evidence: 120,424,172 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/fastmcp | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
