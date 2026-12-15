---
schema_version: "2.0.0"
id: "tech:aiogram"
record_revision: 2
kind: "framework"
name: "aiogram"
aliases: []
summary: "Modern and fully asynchronous framework for Telegram Bot API."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source"]
external_ids: {pypi_package: "aiogram", github_repo: "aiogram/aiogram"}
links:
  official_site: "https://docs.aiogram.dev/"
  documentation: https://aiogram.dev
  repository: "https://github.com/aiogram/aiogram"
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
  note: "Listed on the PyPI registry at version 3.34.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.34.0", lts: null, tracked_majors: [{"major": "3", "status": "current", "released_at": "2023-09-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Modern and fully asynchronous framework for Telegram Bot API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:aiofiles
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:uvloop
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:motor
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pymongo
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official aiogram/aiogram LICENSE at v3.34.0 states MIT license terms.", source_url: "https://github.com/aiogram/aiogram/blob/v3.34.0/LICENSE", source_tier: "tier1_official_primary", version_scope: "3.34.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official aiogram/aiogram releases page publishes versioned releases and release activity for aiogram.", source_url: "https://github.com/aiogram/aiogram/releases", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official aiogram/aiogram releases page publishes the 3.x release history used for tracked majors.", source_url: "https://github.com/aiogram/aiogram/releases", source_tier: "tier1_official_primary", version_scope: "3.x", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official aiogram/aiogram repository contains the aiogram source code and project documentation."
    source_url: "https://github.com/aiogram/aiogram"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official aiogram/aiogram pyproject.toml at v3.34.0 declares aiofiles as a dependency of aiogram@3.34.0."
    source_url: "https://github.com/aiogram/aiogram/blob/v3.34.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official aiogram/aiogram pyproject.toml at v3.34.0 declares aiohttp as a dependency of aiogram@3.34.0."
    source_url: "https://github.com/aiogram/aiogram/blob/v3.34.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official aiogram/aiogram pyproject.toml at v3.34.0 declares pydantic as a dependency of aiogram@3.34.0."
    source_url: "https://github.com/aiogram/aiogram/blob/v3.34.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official aiogram/aiogram pyproject.toml at v3.34.0 declares pygments as a dependency of aiogram@3.34.0."
    source_url: "https://github.com/aiogram/aiogram/blob/v3.34.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official aiogram/aiogram pyproject.toml at v3.34.0 declares sphinx as a dependency of aiogram@3.34.0."
    source_url: "https://github.com/aiogram/aiogram/blob/v3.34.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official aiogram/aiogram pyproject.toml at v3.34.0 declares uvloop as a dependency of aiogram@3.34.0."
    source_url: "https://github.com/aiogram/aiogram/blob/v3.34.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official aiogram/aiogram pyproject.toml at v3.34.0 declares motor as a dependency of aiogram@3.34.0."
    source_url: "https://github.com/aiogram/aiogram/blob/v3.34.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official aiogram/aiogram pyproject.toml at v3.34.0 declares pymongo as a dependency of aiogram@3.34.0."
    source_url: "https://github.com/aiogram/aiogram/blob/v3.34.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official aiogram/aiogram pyproject.toml at v3.34.0 declares cryptography as a dependency of aiogram@3.34.0."
    source_url: "https://github.com/aiogram/aiogram/blob/v3.34.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official aiogram/aiogram pyproject.toml at v3.34.0 declares pytest as a dependency of aiogram@3.34.0."
    source_url: "https://github.com/aiogram/aiogram/blob/v3.34.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-015
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/aiogram/aiogram). README for aiogram/aiogram describes “Modern and fully asynchronous framework for Telegram Bot API.”; model/capabilities taken from README featur…'
    source_url: https://github.com/aiogram/aiogram
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: aiogram
  type: company
  url: https://github.com/aiogram
spec:
  domain: telegram_bot_framework
  primary_languages:
    - Python
  rendering_or_execution_model: Fully asynchronous Telegram Bot API framework using asyncio with dispatcher/router and middleware
  install_command: pip install aiogram
  routing_model: dispatcher_and_router_filters
  deployment_targets: []
  built_in_capabilities:
    - telegram_bot_api
    - async_support
    - middleware
    - routing
  starter_cli: null
---

# aiogram

## Overview
Modern and fully asynchronous framework for Telegram Bot API.

## When to use
- You are working on a pypi project and need: Modern and fully asynchronous framework for Telegram Bot API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install aiogram
```

## Configuration and usage
See the upstream documentation at https://docs.aiogram.dev/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.34.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists aiogram version 3.34.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/aiogram/json | 2026-12-12 |
| `ev-002` | Demand evidence: 3,235,121 PyPI downloads last month (pypistats.org); bot-framework territory surfaced via Context.dev web-search (python-telegram-bot PyPI/docs). | pypistats.org/packages/aiogram | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
