---
schema_version: "2.0.0"
id: "tech:httpx-sse"
record_revision: 3
kind: "library"
name: "httpx-sse"
aliases: []
summary: "Consume Server-Sent Event (SSE) messages with HTTPX."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["python"]
external_ids: {pypi_package: "httpx-sse", github_repo: "florimondmanca/httpx-sse"}
links:
  official_site: null
  documentation: "https://github.com/florimondmanca/httpx-sse/blob/HEAD/README.md"
  repository: "https://github.com/florimondmanca/httpx-sse"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo License section states MIT; About/Resources states MIT license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.4.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.4.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2023-02-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Consume Server-Sent Event (SSE) messages with HTTPX."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:httpx
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "httpx-sse is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-009"]
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "httpx-sse can consume Server-Sent Event streams served by streaming APIs such as FastAPI."
    status: "conditional"
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official florimondmanca/httpx-sse release 0.4.3 publishes httpx-sse version 0.4.3.", source_url: "https://github.com/florimondmanca/httpx-sse/releases/tag/0.4.3", source_tier: "tier1_official_primary", version_scope: "0.4.3", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official florimondmanca/httpx-sse README describes httpx-sse and its usage.", source_url: "https://raw.githubusercontent.com/florimondmanca/httpx-sse/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official florimondmanca/httpx-sse LICENSE states MIT license terms for httpx-sse.", source_url: "https://raw.githubusercontent.com/florimondmanca/httpx-sse/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo License section states MIT; About/Resources states MIT license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/florimondmanca/httpx-sse", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official florimondmanca/httpx-sse pyproject.toml declares the httpx-sse package metadata.", source_url: "https://raw.githubusercontent.com/florimondmanca/httpx-sse/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official florimondmanca/httpx-sse releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/florimondmanca/httpx-sse/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official florimondmanca/httpx-sse repository contains the httpx-sse source code."
    source_url: "https://github.com/florimondmanca/httpx-sse"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official httpx-sse pyproject.toml declares a dependency on httpx and describes consuming SSE messages with HTTPX."
    source_url: "https://raw.githubusercontent.com/florimondmanca/httpx-sse/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Python documentation describes the Python programming language."
    source_url: "https://docs.python.org/3/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official FastAPI documentation describes FastAPI as a Python framework for building APIs."
    source_url: "https://fastapi.tiangolo.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "httpx-sse"
  install_command: "pip install httpx-sse"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: florimondmanca
  type: unknown
  url: https://github.com/florimondmanca
---

# httpx-sse

## Overview
Consume Server-Sent Event (SSE) messages with HTTPX.

## When to use
- You are working on a pypi project and need: Consume Server-Sent Event (SSE) messages with HTTPX.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install httpx-sse
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.4.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists httpx-sse version 0.4.3 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/httpx-sse/json | 2026-12-12 |
| `ev-002` | Demand evidence: 235,264,964 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/httpx-sse | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
