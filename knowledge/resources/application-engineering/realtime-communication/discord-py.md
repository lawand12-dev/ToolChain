---
schema_version: "2.0.0"
id: "tech:discord-py"
record_revision: 2
kind: "library"
name: "discord.py"
aliases: []
summary: discord.py is a modern, easy to use, feature-rich, and async ready API wrapper for Discord written in Python.
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source"]
external_ids: {pypi_package: "discord.py", github_repo: "Rapptz/discord.py"}
links:
  official_site: "https://discordpy.readthedocs.io/en/latest/"
  documentation: null
  repository: "https://github.com/Rapptz/discord.py"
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
  note: "Listed on the PyPI registry at version 2.7.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.7.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-08-23"},{"major":"1","status":"eol","released_at":"2019-04-08","snapshot_path":"knowledge/versions/tech-discord-py/1.md","migration_url":"https://pypi.org/pypi/discord.py/json"},{"major":"2","status":"current","released_at":"2022-08-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A Python wrapper for the Discord API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pynacl
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:brotli
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:zstandard
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest-mock
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists discord.py version 2.7.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/discord.py/json", "source_tier": "tier2_registry_advisory", "version_scope": "2.7.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,430,400 PyPI downloads last month (pypistats.org); bot-framework territory surfaced via Context.dev web-search (python-telegram-bot PyPI/docs).", "source_url": "https://pypistats.org/packages/discord-py", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms discord.py module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/discord.py/json","source_tier":"tier2_registry_advisory","version_scope":"2.7.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:discord-py: maintainer.name, maintainer.type (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:discord-py: PyPI requires_dist of discord.py@2.7.1: aiohttp<4,>=3.7.4 (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pynacl for tech:discord-py: PyPI requires_dist of discord.py@2.7.1: PyNaCl<1.6,>=1.5.0; extra == "voice" (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:discord-py: PyPI requires_dist of discord.py@2.7.1: sphinx==4.4.0; extra == "docs" (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:discord-py: PyPI requires_dist of discord.py@2.7.1: orjson>=3.5.4; extra == "speed" (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:brotli for tech:discord-py: PyPI requires_dist of discord.py@2.7.1: Brotli; extra == "speed" (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:zstandard for tech:discord-py: PyPI requires_dist of discord.py@2.7.1: zstandard>=0.23.0; python_version <= "3.13" and extra == "speed" (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:coverage for tech:discord-py: PyPI requires_dist of discord.py@2.7.1: coverage[toml]; extra == "test" (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:discord-py: PyPI requires_dist of discord.py@2.7.1: pytest; extra == "test" (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pytest-asyncio for tech:discord-py: PyPI requires_dist of discord.py@2.7.1: pytest-asyncio; extra == "test" (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:discord-py: PyPI requires_dist of discord.py@2.7.1: pytest-cov; extra == "test" (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pytest-mock for tech:discord-py: PyPI requires_dist of discord.py@2.7.1: pytest-mock; extra == "test" (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:discord-py: PyPI requires_dist of discord.py@2.7.1: ruff==0.12; extra == "dev" (source: https://pypi.org/pypi/discord.py/json).'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/discord.py/json). pypi releases: major 0 last published 2017-10-01; major 1 first published 2019-04-08; zero publishes since || pypi releases: major 1…'
    source_url: https://pypi.org/pypi/discord.py/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-018
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Rapptz/discord.py). README.rst: ''A modern, easy to use, feature-rich, and async ready API wrapper for Discord written in Python.'''
    source_url: https://github.com/Rapptz/discord.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "discord.py"
  install_command: "pip install discord.py"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Rapptz
  type: unknown
---

# discord.py

## Overview
A Python wrapper for the Discord API.

## When to use
- You are working on a pypi project and need: A Python wrapper for the Discord API.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install discord.py
```

## Configuration and usage
See the upstream documentation at https://discordpy.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.7.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists discord.py version 2.7.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/discord.py/json | 2026-12-12 |
| `ev-002` | Demand evidence: 6,430,400 PyPI downloads last month (pypistats.org); bot-framework territory surfaced via Context.dev web-search (python-telegram-bot PyPI/docs). | pypistats.org/packages/discord-py | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
