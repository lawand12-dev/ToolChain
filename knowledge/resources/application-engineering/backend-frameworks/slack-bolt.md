---
schema_version: "2.0.0"
id: "tech:slack-bolt"
record_revision: 1
kind: "framework"
name: "slack-bolt"
aliases: []
summary: Bolt for Python is a Python framework to build Slack apps with the latest Slack platform features.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "slack-bolt", github_repo: "slackapi/bolt-python"}
links:
  official_site: "https://docs.slack.dev/tools/bolt-python/"
  documentation: null
  repository: "https://github.com/slackapi/bolt-python"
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
  note: "Listed on the PyPI registry at version 1.31.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.31.1", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2020-11-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: The Bolt Framework for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:slack-sdk
    relation: requires
    status: verified
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists slack-bolt version 1.31.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/slack-bolt/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.31.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 20,867,758 PyPI downloads last month (pypistats.org); bot-framework territory surfaced via Context.dev web-search (python-telegram-bot PyPI/docs).", "source_url": "https://pypistats.org/packages/slack-bolt", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:slack-bolt: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/slack-bolt/json).'
    source_url: https://pypi.org/pypi/slack-bolt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:slack-sdk for tech:slack-bolt: PyPI requires_dist of slack-bolt@1.31.1: slack_sdk<4,>=3.38.0 (source: https://pypi.org/pypi/slack-bolt/json).'
    source_url: https://pypi.org/pypi/slack-bolt/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/slackapi/bolt-python). README for slackapi/bolt-python describes “The Bolt Framework for Python.”; model/capabilities taken from README feature descriptions and in…'
    source_url: https://github.com/slackapi/bolt-python
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-006
    claim: 'Staging draft evidence: summary enriched from official page (source: https://docs.slack.dev/tools/bolt-python/). Official Slack docs metadata: ''Bolt for Python is a Python framework to build Slack apps with the latest Slack platform features.'''
    source_url: https://docs.slack.dev/tools/bolt-python/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Slack Technologies, LLC
  type: unknown
spec:
  domain: slack_bot_framework
  primary_languages:
    - Python
  rendering_or_execution_model: Bolt framework for building Slack apps with listeners for events, commands, shortcuts and actions in Python
  install_command: pip install slack-bolt
  routing_model: event_listener_routing
  deployment_targets: []
  built_in_capabilities:
    - slack_events
    - commands
    - interactive_components
  starter_cli: null
---

# slack-bolt

## Overview
The Bolt Framework for Python.

## When to use
- You are working on a pypi project and need: The Bolt Framework for Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install slack-bolt
```

## Configuration and usage
See the upstream documentation at https://docs.slack.dev/tools/bolt-python/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.31.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists slack-bolt version 1.31.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/slack-bolt/json | 2026-12-12 |
| `ev-002` | Demand evidence: 20,867,758 PyPI downloads last month (pypistats.org); bot-framework territory surfaced via Context.dev web-search (python-telegram-bot PyPI/docs). | pypistats.org/packages/slack-bolt | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
