---
schema_version: "2.0.0"
id: "tech:websocket-client"
record_revision: 3
kind: "library"
name: "websocket-client"
aliases: []
summary: "WebSocket client for Python with low level API options."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["python"]
external_ids: {pypi_package: "websocket-client", github_repo: "websocket-client/websocket-client"}
links:
  official_site: "https://websocket-client.readthedocs.io/"
  documentation: "https://websocket-client.readthedocs.io/en/latest/"
  repository: "https://github.com/websocket-client/websocket-client"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Official repository is listed under the Apache-2.0 license, per official repo page."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.9.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.9.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2011-01-04"}, {major: "1", status: "current", released_at: "2021-05-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: WebSocket client for Python with low level API options."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:websockets"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "websocket-client and websockets both implement WebSocket clients in Python; websocket-client offers low-level APIs while websockets provides asyncio client and server implementations."
    status: "conditional"
    evidence_ids: ["ev-007"]
  - target_id: "tech:ws"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "websocket-client and ws both provide WebSocket client APIs, implemented in Python and Node.js respectively."
    status: "conditional"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official websocket-client LICENSE file states Apache-2.0 license terms.", source_url: "https://raw.githubusercontent.com/websocket-client/websocket-client/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official websocket-client/websocket-client release v1.9.2 confirms version 1.9.2.", source_url: "https://github.com/websocket-client/websocket-client/releases/tag/v1.9.2", source_tier: "tier1_official_primary", version_scope: "1.9.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official websocket-client LICENSE file text identifies Apache License Version 2.0 terms.", source_url: "https://raw.githubusercontent.com/websocket-client/websocket-client/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository is listed under the Apache-2.0 license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/websocket-client/websocket-client", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official websocket-client/websocket-client repository hosts the source code for websocket-client.", source_url: "https://github.com/websocket-client/websocket-client", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official websocket-client/websocket-client releases page publishes the 1.x release history."
    source_url: "https://github.com/websocket-client/websocket-client/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official websocket-client README describes a WebSocket client for Python providing low-level APIs."
    source_url: "https://raw.githubusercontent.com/websocket-client/websocket-client/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "websocket-client"
  install_command: "pip install websocket-client"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: engn33r
  type: unknown
---

# websocket-client

## Overview
WebSocket client for Python with low level API options.

## When to use
- You are working on a pypi project and need: WebSocket client for Python with low level API options.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install websocket-client
```

## Configuration and usage
See the upstream documentation at https://websocket-client.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.9.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists websocket-client version 1.9.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/websocket-client/json | 2026-12-12 |
| `ev-002` | Demand evidence: 177,170,801 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/websocket-client | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
