---
schema_version: "2.0.0"
id: "tech:websockets"
record_revision: 3
kind: "library"
name: "websockets"
aliases: []
summary: "Implementation of the WebSocket protocol (RFC 6455/7692) for Python clients and servers."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: [open-source]
external_ids: {pypi_package: "websockets", github_repo: "python-websockets/websockets"}
links:
  official_site: "https://websockets.readthedocs.io/"
  documentation: "https://websockets.readthedocs.io/en/latest/"
  repository: "https://github.com/python-websockets/websockets"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 17.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"17.4","lts":null,"tracked_majors":[{"major":"0","status":"unknown","released_at":null},{"major":"1","status":"eol","released_at":"2013-11-14","snapshot_path":"knowledge/versions/tech-websockets/1.md","migration_url":"https://pypi.org/pypi/websockets/json"},{"major":"2","status":"eol","released_at":"2014-03-17","snapshot_path":"knowledge/versions/tech-websockets/2.md","migration_url":"https://pypi.org/pypi/websockets/json"},{"major":"3","status":"eol","released_at":"2015-12-25","snapshot_path":"knowledge/versions/tech-websockets/3.md","migration_url":"https://pypi.org/pypi/websockets/json"},{"major":"4","status":"eol","released_at":"2017-11-02","snapshot_path":"knowledge/versions/tech-websockets/4.md","migration_url":"https://pypi.org/pypi/websockets/json"},{"major":"5","status":"eol","released_at":"2018-05-22","snapshot_path":"knowledge/versions/tech-websockets/5.md","migration_url":"https://pypi.org/pypi/websockets/json"},{"major":"6","status":"eol","released_at":"2018-07-16","snapshot_path":"knowledge/versions/tech-websockets/6.md","migration_url":"https://pypi.org/pypi/websockets/json"},{"major":"7","status":"eol","released_at":"2018-11-01","snapshot_path":"knowledge/versions/tech-websockets/7.md","migration_url":"https://pypi.org/pypi/websockets/json"},{"major":"8","status":"eol","released_at":"2019-07-07","snapshot_path":"knowledge/versions/tech-websockets/8.md","migration_url":"https://pypi.org/pypi/websockets/json"},{"major":"9","status":"eol","released_at":"2021-05-01","snapshot_path":"knowledge/versions/tech-websockets/9.md","migration_url":"https://pypi.org/pypi/websockets/json"},{"major":"10","status":"eol","released_at":"2021-09-09","snapshot_path":"knowledge/versions/tech-websockets/10.md","migration_url":"https://pypi.org/pypi/websockets/json"},{"major":"11","status":"eol","released_at":"2023-04-02","snapshot_path":"knowledge/versions/tech-websockets/11.md","migration_url":"https://pypi.org/pypi/websockets/json"},{"major":"12","status":"eol","released_at":"2023-10-21","snapshot_path":"knowledge/versions/tech-websockets/12.md","migration_url":"https://pypi.org/pypi/websockets/json"},{"major":"13","status":"unknown","released_at":"2024-08-20"},{"major":"14","status":"unknown","released_at":"2024-11-09"},{"major":"15","status":"unknown","released_at":"2025-02-16"},{"major":"16","status":"unknown","released_at":"2026-01-10"},{"major":"17","status":"current","released_at":"2026-07-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Implementation of the WebSocket protocol (RFC 6455/7692) for Python clients and servers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:aiohttp"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both provide async Python HTTP and WebSocket support; aiohttp is a full async HTTP framework while websockets focuses on the WebSocket protocol."
    status: "conditional"
    evidence_ids: ["ev-003"]
  - target_id: "tech:wsproto"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both implement the WebSocket protocol in Python; wsproto is sans-IO while websockets provides asyncio client and server APIs."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official websockets LICENSE file contains BSD redistribution terms, copyright Aymeric Augustin and contributors.", source_url: "https://github.com/python-websockets/websockets/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README.rst presents websockets as a library for building WebSocket servers and clients in Python.", source_url: "https://github.com/python-websockets/websockets/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml describes websockets as an implementation of the WebSocket Protocol (RFC 6455 and 7692), licensed BSD-3-Clause.", source_url: "https://github.com/python-websockets/websockets/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official websockets 17.4 documentation is published in the latest docs."
    source_url: "https://websockets.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: "17.4"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pyproject.toml lists Aymeric Augustin as author of websockets."
    source_url: "https://github.com/python-websockets/websockets/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official python-websockets/websockets GitHub release 17.4 exists for websockets."
    source_url: "https://github.com/python-websockets/websockets/releases/tag/17.4"
    source_tier: "tier1_official_primary"
    version_scope: "17.4"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml requires Python >=3.11 for websockets."
    source_url: "https://github.com/python-websockets/websockets/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "websockets"
  install_command: "pip install websockets"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-websockets
  type: company
  url: https://github.com/python-websockets
---

# websockets

## Overview
Implementation of the WebSocket protocol (RFC 6455/7692) for Python clients and servers.

## When to use
- You are working on a pypi project and need: Implementation of the WebSocket protocol (RFC 6455/7692) for Python clients and servers.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install websockets
```

## Configuration and usage
See the upstream documentation at https://websockets.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 17.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists websockets version 17.4 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/websockets/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~551M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
