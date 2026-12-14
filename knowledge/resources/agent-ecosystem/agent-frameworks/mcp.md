---
schema_version: "2.0.0"
id: "tech:mcp"
record_revision: 1
kind: "framework"
name: "mcp"
aliases: []
summary: The MCP Python SDK is the official Python SDK for the Model Context Protocol.
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "mcp", github_repo: "modelcontextprotocol/python-sdk"}
links:
  official_site: "https://py.sdk.modelcontextprotocol.io/"
  documentation: null
  repository: "https://github.com/modelcontextprotocol/python-sdk"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.3.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-11-20"}, {major: "1", status: "unknown", released_at: "2024-11-25"}, {major: "2", status: "current", released_at: "2026-07-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Model Context Protocol SDK."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:anyio
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pyjwt
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:python-multipart
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:sse-starlette
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists mcp version 2.3.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/mcp/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.3.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 375,049,598 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/mcp", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:mcp: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/mcp/json).'
    source_url: https://pypi.org/pypi/mcp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:mcp: PyPI requires_dist of mcp@2.3.0: anyio>=4.10; python_version >= "3.14" (source: https://pypi.org/pypi/mcp/json).'
    source_url: https://pypi.org/pypi/mcp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:mcp: PyPI requires_dist of mcp@2.3.0: jsonschema>=4.20.0 (source: https://pypi.org/pypi/mcp/json).'
    source_url: https://pypi.org/pypi/mcp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:mcp: PyPI requires_dist of mcp@2.3.0: pydantic>=2.12.0 (source: https://pypi.org/pypi/mcp/json).'
    source_url: https://pypi.org/pypi/mcp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pyjwt for tech:mcp: PyPI requires_dist of mcp@2.3.0: pyjwt[crypto]>=2.10.1 (source: https://pypi.org/pypi/mcp/json).'
    source_url: https://pypi.org/pypi/mcp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:python-multipart for tech:mcp: PyPI requires_dist of mcp@2.3.0: python-multipart>=0.0.9 (source: https://pypi.org/pypi/mcp/json).'
    source_url: https://pypi.org/pypi/mcp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:sse-starlette for tech:mcp: PyPI requires_dist of mcp@2.3.0: sse-starlette>=3.0.0 (source: https://pypi.org/pypi/mcp/json).'
    source_url: https://pypi.org/pypi/mcp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:mcp: PyPI requires_dist of mcp@2.3.0: uvicorn>=0.31.1; sys_platform != "emscripten" (source: https://pypi.org/pypi/mcp/json).'
    source_url: https://pypi.org/pypi/mcp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:python-dotenv for tech:mcp: PyPI requires_dist of mcp@2.3.0: python-dotenv>=1.0.0; extra == "cli" (source: https://pypi.org/pypi/mcp/json).'
    source_url: https://pypi.org/pypi/mcp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:typer for tech:mcp: PyPI requires_dist of mcp@2.3.0: typer>=0.16.0; extra == "cli" (source: https://pypi.org/pypi/mcp/json).'
    source_url: https://pypi.org/pypi/mcp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:mcp: PyPI requires_dist of mcp@2.3.0: rich>=13.9.4; extra == "rich" (source: https://pypi.org/pypi/mcp/json).'
    source_url: https://pypi.org/pypi/mcp/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/modelcontextprotocol/python-sdk). README for modelcontextprotocol/python-sdk describes “Model Context Protocol SDK.”; model/capabilities taken from README feature…'
    source_url: https://github.com/modelcontextprotocol/python-sdk
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-015
    claim: 'Staging draft evidence: summary enriched from official page (source: https://py.sdk.modelcontextprotocol.io/). Official Python SDK site metadata: ''The official Python SDK for the Model Context Protocol''.'
    source_url: https://py.sdk.modelcontextprotocol.io/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Model Context Protocol a Series of LF Projects, LLC.
  type: unknown
spec:
  domain: mcp_sdk
  primary_languages:
    - Python
  rendering_or_execution_model: Official Python SDK for Model Context Protocol servers and clients
  install_command: pip install mcp
  routing_model: null
  deployment_targets: []
  built_in_capabilities:
    - mcp_servers
    - mcp_clients
    - transports
  starter_cli: null
---

# mcp

## Overview
Model Context Protocol SDK.

## When to use
- You are working on a pypi project and need: Model Context Protocol SDK.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install mcp
```

## Configuration and usage
See the upstream documentation at https://py.sdk.modelcontextprotocol.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists mcp version 2.3.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/mcp/json | 2026-12-12 |
| `ev-002` | Demand evidence: 375,049,598 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/mcp | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
