---
schema_version: "2.0.0"
id: "tech:nextcord"
record_revision: 3
kind: "library"
name: "nextcord"
aliases: []
summary: "A Python wrapper for the Discord API forked from discord.py."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["open-source"]
external_ids: {pypi_package: "nextcord", github_repo: "nextcord/nextcord"}
links:
  official_site: "https://docs.nextcord.dev/"
  documentation: "https://github.com/nextcord/nextcord/blob/HEAD/README.rst"
  repository: "https://github.com/nextcord/nextcord"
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
  note: "Listed on the PyPI registry at version 3.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.2.0","lts":null,"tracked_majors":[{"major":"2","status":"eol","released_at":"2022-06-28"},{"major":"3","status":"current","released_at":"2024-12-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A Python wrapper for the Discord API forked from discord.py."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:brotli
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pynacl
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official nextcord/nextcord LICENSE file states MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/nextcord/nextcord/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official nextcord/nextcord repository is the project repository presenting the nextcord source.", source_url: "https://github.com/nextcord/nextcord", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official nextcord/nextcord release v3.2.0 publishes version 3.2.0 of the project.", source_url: "https://github.com/nextcord/nextcord/releases/tag/v3.2.0", source_tier: "tier1_official_primary", version_scope: "3.2.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official nextcord/nextcord releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/nextcord/nextcord/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official nextcord/nextcord pyproject.toml manifest at HEAD lists Brotli in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/nextcord/nextcord/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official nextcord/nextcord pyproject.toml manifest at HEAD lists PyNaCl in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/nextcord/nextcord/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official nextcord/nextcord pyproject.toml manifest at HEAD lists aiohttp in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/nextcord/nextcord/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official nextcord/nextcord pyproject.toml manifest at HEAD lists orjson in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/nextcord/nextcord/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official nextcord/nextcord releases page lists versioned releases of the nextcord project."
    source_url: "https://github.com/nextcord/nextcord/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "nextcord"
  install_command: "pip install nextcord"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Nextcord Developers
  type: unknown
---

# nextcord

## Overview
A Python wrapper for the Discord API forked from discord.py.

## When to use
- You are working on a pypi project and need: A Python wrapper for the Discord API forked from discord.py.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install nextcord
```

## Configuration and usage
See the upstream documentation at https://docs.nextcord.dev/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists nextcord version 3.2.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/nextcord/json | 2026-12-12 |
| `ev-002` | Demand evidence: 27,925 PyPI downloads last month (pypistats.org); bot-framework territory surfaced via Context.dev web-search (python-telegram-bot PyPI/docs). | pypistats.org/packages/nextcord | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
