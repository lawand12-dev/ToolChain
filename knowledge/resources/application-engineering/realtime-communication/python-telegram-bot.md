---
schema_version: "2.0.0"
id: "tech:python-telegram-bot"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "22.8", lts: null, tracked_majors: []}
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
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists python-telegram-bot version 22.8 under license LGPL-3.0-only (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/python-telegram-bot/json", "source_tier": "tier2_registry_advisory", "version_scope": "22.8", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,848,372 PyPI downloads last month (pypistats.org); bot-framework territory surfaced via Context.dev web-search (python-telegram-bot PyPI/docs).", "source_url": "https://pypistats.org/packages/python-telegram-bot", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms python-telegram-bot module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/python-telegram-bot/json","source_tier":"tier2_registry_advisory","version_scope":"22.8","observed_at":"2026-12-12"}
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "python-telegram-bot"
  install_command: "pip install python-telegram-bot"
  module_formats: ["wheel", "sdist"]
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
