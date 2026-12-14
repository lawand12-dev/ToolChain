---
schema_version: "2.0.0"
id: "tech:botbuilder-core"
record_revision: 1
kind: "framework"
name: "botbuilder-core"
aliases: []
summary: The Microsoft Bot Framework Python SDK enables developers to model conversation and build sophisticated bot applications as part of a comprehensive framework for enterprise-grade conversational AI.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "botbuilder-core", github_repo: "Microsoft/botbuilder-python"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/Microsoft/botbuilder-python"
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
  note: "Listed on the PyPI registry at version 4.17.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.17.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2023-12-11"},{"major":"4","status":"current","released_at":"2019-12-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Microsoft Bot Framework Bot Builder."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists botbuilder-core version 4.17.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/botbuilder-core/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.17.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,709,380 PyPI downloads last month (pypistats.org); bot-framework territory surfaced via Context.dev web-search (python-telegram-bot PyPI/docs).", "source_url": "https://pypistats.org/packages/botbuilder-core", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:botbuilder-core: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/botbuilder-core/json).'
    source_url: https://pypi.org/pypi/botbuilder-core/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/Microsoft/botbuilder-python). README for Microsoft/botbuilder-python describes “Microsoft Bot Framework Bot Builder.”; model/capabilities taken from README feature…'
    source_url: https://github.com/Microsoft/botbuilder-python
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-005
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://github.com/microsoft/botbuilder-python). GitHub repo archived (archived_at absent)'
    source_url: https://github.com/microsoft/botbuilder-python
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:python for tech:botbuilder-core: README heading ''BotBuilder-Core SDK for Python'' + Requirements: ''* `Python >= 3.7.0`_'' (source:…'
    source_url: https://github.com/microsoft/botbuilder-python/blob/master/libraries/botbuilder-core/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Microsoft/botbuilder-python). README: ''This repository contains code for the Python version of the Microsoft Bot Framework SDK, which is part of the Microsoft Bot Framew…'
    source_url: https://github.com/Microsoft/botbuilder-python
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Microsoft
  type: unknown
spec:
  domain: conversational_bot_framework
  primary_languages:
    - Python
  rendering_or_execution_model: Microsoft Bot Framework BotBuilder SDK for building channel-connected conversational bots in Python
  install_command: pip install botbuilder-core
  routing_model: null
  deployment_targets: []
  built_in_capabilities:
    - bot_framework
    - channel_messaging
    - dialogs
  starter_cli: null
---

# botbuilder-core

## Overview
Microsoft Bot Framework Bot Builder.

## When to use
- You are working on a pypi project and need: Microsoft Bot Framework Bot Builder.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install botbuilder-core
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.17.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists botbuilder-core version 4.17.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/botbuilder-core/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,709,380 PyPI downloads last month (pypistats.org); bot-framework territory surfaced via Context.dev web-search (python-telegram-bot PyPI/docs). | pypistats.org/packages/botbuilder-core | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
