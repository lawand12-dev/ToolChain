---
schema_version: "2.0.0"
id: "tech:python-telegram-bot"
record_revision: 3
kind: "library"
name: "python-telegram-bot"
aliases: []
summary: "We have made you a wrapper you can't refuse."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source"]
external_ids: {pypi_package: "python-telegram-bot", github_repo: "python-telegram-bot/python-telegram-bot"}
links:
  official_site: "https://docs.python-telegram-bot.org"
  documentation: https://python-telegram-bot.org
  repository: "https://github.com/python-telegram-bot/python-telegram-bot"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "LGPL-3.0-only", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "LGPL-3.0-only licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 22.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"22.8","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2015-07-08"},{"major":"2","status":"eol","released_at":"2015-07-20","snapshot_path":"knowledge/versions/tech-python-telegram-bot/2.md","migration_url":"https://pypi.org/pypi/python-telegram-bot/json"},{"major":"3","status":"eol","released_at":"2015-12-07","snapshot_path":"knowledge/versions/tech-python-telegram-bot/3.md","migration_url":"https://pypi.org/pypi/python-telegram-bot/json"},{"major":"4","status":"eol","released_at":"2016-04-26","snapshot_path":"knowledge/versions/tech-python-telegram-bot/4.md","migration_url":"https://pypi.org/pypi/python-telegram-bot/json"},{"major":"5","status":"eol","released_at":"2016-07-14","snapshot_path":"knowledge/versions/tech-python-telegram-bot/5.md","migration_url":"https://pypi.org/pypi/python-telegram-bot/json"},{"major":"6","status":"eol","released_at":"2017-05-19","snapshot_path":"knowledge/versions/tech-python-telegram-bot/6.md","migration_url":"https://pypi.org/pypi/python-telegram-bot/json"},{"major":"7","status":"eol","released_at":"2017-07-25","snapshot_path":"knowledge/versions/tech-python-telegram-bot/7.md","migration_url":"https://pypi.org/pypi/python-telegram-bot/json"},{"major":"8","status":"eol","released_at":"2017-09-01","snapshot_path":"knowledge/versions/tech-python-telegram-bot/8.md","migration_url":"https://pypi.org/pypi/python-telegram-bot/json"},{"major":"9","status":"eol","released_at":"2017-12-08","snapshot_path":"knowledge/versions/tech-python-telegram-bot/9.md","migration_url":"https://pypi.org/pypi/python-telegram-bot/json"},{"major":"10","status":"eol","released_at":"2018-03-02","snapshot_path":"knowledge/versions/tech-python-telegram-bot/10.md","migration_url":"https://pypi.org/pypi/python-telegram-bot/json"},{"major":"11","status":"eol","released_at":"2018-08-29","snapshot_path":"knowledge/versions/tech-python-telegram-bot/11.md","migration_url":"https://pypi.org/pypi/python-telegram-bot/json"},{"major":"12","status":"eol","released_at":"2019-08-29","snapshot_path":"knowledge/versions/tech-python-telegram-bot/12.md","migration_url":"https://pypi.org/pypi/python-telegram-bot/json"},{"major":"13","status":"eol","released_at":"2020-10-07","snapshot_path":"knowledge/versions/tech-python-telegram-bot/13.md","migration_url":"https://pypi.org/pypi/python-telegram-bot/json"},{"major":"20","status":"unknown","released_at":"2023-01-01"},{"major":"21","status":"unknown","released_at":"2024-03-06"},{"major":"22","status":"current","released_at":"2025-03-15"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: We have made you a wrapper you can't refuse."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept LGPL-3.0-only terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:httpcore
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:httpx
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:cachetools
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:cryptography
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:tornado
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-telegram-bot/python-telegram-bot release v22.8 confirms python-telegram-bot version 22.8.", source_url: "https://github.com/python-telegram-bot/python-telegram-bot/releases/tag/v22.8", source_tier: "tier1_official_primary", version_scope: "22.8", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-telegram-bot/python-telegram-bot repository hosts the python-telegram-bot project source and release history.", source_url: "https://github.com/python-telegram-bot/python-telegram-bot", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official python-telegram-bot/python-telegram-bot package manifest at tag v22.8 defines the python-telegram-bot package configuration.", source_url: "https://github.com/python-telegram-bot/python-telegram-bot/blob/v22.8/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "22.8", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python-telegram-bot/python-telegram-bot releases page publishes the 22.x release history used for tracked majors."
    source_url: "https://github.com/python-telegram-bot/python-telegram-bot/releases"
    source_tier: "tier1_official_primary"
    version_scope: "22.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official python-telegram-bot/python-telegram-bot repository is maintained under its python-telegram-bot owner on GitHub."
    source_url: "https://github.com/python-telegram-bot/python-telegram-bot"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official python-telegram-bot/python-telegram-bot pyproject.toml at tag v22.8 lists dependency httpcore."
    source_url: "https://github.com/python-telegram-bot/python-telegram-bot/blob/v22.8/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "22.8"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official python-telegram-bot/python-telegram-bot pyproject.toml at tag v22.8 lists dependency httpx."
    source_url: "https://github.com/python-telegram-bot/python-telegram-bot/blob/v22.8/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "22.8"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official python-telegram-bot/python-telegram-bot pyproject.toml at tag v22.8 lists dependency cachetools."
    source_url: "https://github.com/python-telegram-bot/python-telegram-bot/blob/v22.8/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "22.8"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official python-telegram-bot/python-telegram-bot pyproject.toml at tag v22.8 lists dependency cryptography."
    source_url: "https://github.com/python-telegram-bot/python-telegram-bot/blob/v22.8/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "22.8"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official python-telegram-bot/python-telegram-bot pyproject.toml at tag v22.8 lists dependency tornado."
    source_url: "https://github.com/python-telegram-bot/python-telegram-bot/blob/v22.8/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "22.8"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official python-telegram-bot/python-telegram-bot releases page publishes the 22.x release history used for tracked majors."
    source_url: "https://github.com/python-telegram-bot/python-telegram-bot/releases"
    source_tier: "tier1_official_primary"
    version_scope: "22.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "python-telegram-bot"
  install_command: "pip install python-telegram-bot"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-telegram-bot
  type: company
  url: https://github.com/python-telegram-bot
---

# python-telegram-bot

## Overview
We have made you a wrapper you can't refuse.

## When to use
- You are working on a pypi project and need: We have made you a wrapper you can't refuse.

## When to avoid
- Your license policy cannot accept LGPL-3.0-only terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install python-telegram-bot
```

## Configuration and usage
See the upstream documentation at https://docs.python-telegram-bot.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 22.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists python-telegram-bot version 22.8 under license LGPL-3.0-only (accessed 2026-12-12). | pypi.org/pypi/python-telegram-bot/json | 2026-12-12 |
| `ev-002` | Demand evidence: 6,848,372 PyPI downloads last month (pypistats.org); bot-framework territory surfaced via Context.dev web-search (python-telegram-bot PyPI/docs). | pypistats.org/packages/python-telegram-bot | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
