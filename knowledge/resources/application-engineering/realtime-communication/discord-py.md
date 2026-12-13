---
schema_version: "2.0.0"
id: "tech:discord-py"
record_revision: 2
kind: "library"
name: "discord.py"
aliases: []
summary: "A Python wrapper for the Discord API."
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
versions: {scheme: "semver", latest_stable: "2.7.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2015-08-23"}, {major: "1", status: "unknown", released_at: "2019-04-08"}, {major: "2", status: "current", released_at: "2022-08-18"}]}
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
relationships: []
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
