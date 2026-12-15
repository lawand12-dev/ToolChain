---
schema_version: "2.0.0"
id: "tech:pytelegrambotapi"
record_revision: 3
kind: "library"
name: "pyTelegramBotAPI"
aliases: []
summary: pyTelegramBotAPI provides TeleBot, a synchronous and asynchronous implementation of the Telegram Bot API.
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source"]
external_ids: {pypi_package: "pyTelegramBotAPI", github_repo: "eternnoir/pyTelegramBotAPI"}
links:
  official_site: "https://pytba.readthedocs.org"
  documentation: "https://github.com/eternnoir/pyTelegramBotAPI/blob/HEAD/README.md"
  repository: "https://github.com/eternnoir/pyTelegramBotAPI"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GNU General Public License v2 (GPLv2)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "GNU General Public License v2 (GPLv2) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.38.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.38.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-06-26"},{"major":"1","status":"eol","released_at":"2015-10-26","snapshot_path":"knowledge/versions/tech-pytelegrambotapi/1.md","migration_url":"https://pypi.org/pypi/pyTelegramBotAPI/json"},{"major":"2","status":"eol","released_at":"2016-04-18","snapshot_path":"knowledge/versions/tech-pytelegrambotapi/2.md","migration_url":"https://pypi.org/pypi/pyTelegramBotAPI/json"},{"major":"3","status":"unknown","released_at":"2017-05-25"},{"major":"4","status":"current","released_at":"2021-08-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python Telegram bot API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept GNU General Public License v2 (GPLv2) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:aiohttp
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:requests
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:fastapi
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:ujson
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:pillow
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:psutil
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:uvicorn
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:watchdog
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-013"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official eternnoir/pyTelegramBotAPI LICENSE file presents the license terms for pyTelegramBotAPI.", source_url: "https://github.com/eternnoir/pyTelegramBotAPI/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official eternnoir/pyTelegramBotAPI README describes pyTelegramBotAPI and its usage.", source_url: "https://github.com/eternnoir/pyTelegramBotAPI/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official eternnoir/pyTelegramBotAPI release 4.38.0 confirms version 4.38.0 of pyTelegramBotAPI.", source_url: "https://github.com/eternnoir/pyTelegramBotAPI/releases/tag/4.38.0", source_tier: "tier1_official_primary", version_scope: "4.38.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official eternnoir/pyTelegramBotAPI releases page publishes the 4.x release history for pyTelegramBotAPI."
    source_url: "https://github.com/eternnoir/pyTelegramBotAPI/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official eternnoir/pyTelegramBotAPI repository presents the source code and project information for pyTelegramBotAPI."
    source_url: "https://github.com/eternnoir/pyTelegramBotAPI"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official eternnoir/pyTelegramBotAPI pyproject.toml manifest lists aiohttp as a dependency, supporting the requires relationship with tech:aiohttp."
    source_url: "https://github.com/eternnoir/pyTelegramBotAPI/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official eternnoir/pyTelegramBotAPI pyproject.toml manifest lists requests as a dependency, supporting the requires relationship with tech:requests."
    source_url: "https://github.com/eternnoir/pyTelegramBotAPI/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official eternnoir/pyTelegramBotAPI pyproject.toml manifest lists fastapi as a dependency, supporting the integrates_with relationship with tech:fastapi."
    source_url: "https://github.com/eternnoir/pyTelegramBotAPI/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official eternnoir/pyTelegramBotAPI pyproject.toml manifest lists ujson as a dependency, supporting the integrates_with relationship with tech:ujson."
    source_url: "https://github.com/eternnoir/pyTelegramBotAPI/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official eternnoir/pyTelegramBotAPI pyproject.toml manifest lists pillow as a dependency, supporting the integrates_with relationship with tech:pillow."
    source_url: "https://github.com/eternnoir/pyTelegramBotAPI/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official eternnoir/pyTelegramBotAPI pyproject.toml manifest lists psutil as a dependency, supporting the integrates_with relationship with tech:psutil."
    source_url: "https://github.com/eternnoir/pyTelegramBotAPI/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official eternnoir/pyTelegramBotAPI pyproject.toml manifest lists uvicorn as a dependency, supporting the integrates_with relationship with tech:uvicorn."
    source_url: "https://github.com/eternnoir/pyTelegramBotAPI/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official eternnoir/pyTelegramBotAPI pyproject.toml manifest lists watchdog as a dependency, supporting the integrates_with relationship with tech:watchdog."
    source_url: "https://github.com/eternnoir/pyTelegramBotAPI/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official eternnoir/pyTelegramBotAPI releases page lists versioned pyTelegramBotAPI releases across its history."
    source_url: "https://github.com/eternnoir/pyTelegramBotAPI/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-015
    claim: 'Staging draft evidence: summary enriched from official page (source: https://pytba.readthedocs.org). Official docs: ''TeleBot is synchronous and asynchronous implementation of Telegram Bot API.'''
    source_url: https://pytba.readthedocs.org
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyTelegramBotAPI"
  install_command: "pip install pyTelegramBotAPI"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: eternnoir
  type: unknown
  url: https://github.com/eternnoir
---

# pyTelegramBotAPI

## Overview
Python Telegram bot API.

## When to use
- You are working on a pypi project and need: Python Telegram bot API.

## When to avoid
- Your license policy cannot accept GNU General Public License v2 (GPLv2) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyTelegramBotAPI
```

## Configuration and usage
See the upstream documentation at https://pytba.readthedocs.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.38.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyTelegramBotAPI version 4.38.0 under license GNU General Public License v2 (GPLv2) (accessed 2026-12-12). | pypi.org/pypi/pyTelegramBotAPI/json | 2026-12-12 |
| `ev-002` | Demand evidence: 774,370 PyPI downloads last month (pypistats.org); bot-framework territory surfaced via Context.dev web-search (python-telegram-bot PyPI/docs). | pypistats.org/packages/pytelegrambotapi | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
