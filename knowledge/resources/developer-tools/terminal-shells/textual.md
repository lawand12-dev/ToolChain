---
schema_version: "2.0.0"
id: "tech:textual"
record_revision: 1
kind: "framework"
name: "Textual"
aliases: []
summary: "TUI framework for building rich terminal user interfaces in Python."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: [open-source]
external_ids: {pypi_package: "textual", github_repo: "Textualize/textual"}
links:
  official_site: "https://textual.textualize.io/"
  documentation: null
  repository: "https://github.com/Textualize/textual"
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
  note: "Listed on the PyPI registry at version 8.2.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "8.2.8", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2021-06-03"}, {major: "1", status: "unknown", released_at: "2024-12-12"}, {major: "2", status: "unknown", released_at: "2025-02-16"}, {major: "3", status: "unknown", released_at: "2025-03-27"}, {major: "4", status: "unknown", released_at: "2025-07-12"}, {major: "5", status: "unknown", released_at: "2025-07-25"}, {major: "6", status: "unknown", released_at: "2025-08-31"}, {major: "7", status: "unknown", released_at: "2026-01-03"}, {major: "8", status: "current", released_at: "2026-02-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: TUI framework for building rich terminal user interfaces in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:markdown-it-py
    relation: requires
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: tech:mdit-py-plugins
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:platformdirs
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:pygments
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:rich
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists textual version 8.2.8 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/textual/json", "source_tier": "tier2_registry_advisory", "version_scope": "8.2.8", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 59,357,772 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/textual", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:textual: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/textual/json).'
    source_url: https://pypi.org/pypi/textual/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:markdown-it-py for tech:textual: PyPI requires_dist of textual@8.2.8: markdown-it-py[linkify]>=2.1.0 (source: https://pypi.org/pypi/textual/json).'
    source_url: https://pypi.org/pypi/textual/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:mdit-py-plugins for tech:textual: PyPI requires_dist of textual@8.2.8: mdit-py-plugins (source: https://pypi.org/pypi/textual/json).'
    source_url: https://pypi.org/pypi/textual/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:platformdirs for tech:textual: PyPI requires_dist of textual@8.2.8: platformdirs<5,>=3.6.0 (source: https://pypi.org/pypi/textual/json).'
    source_url: https://pypi.org/pypi/textual/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pygments for tech:textual: PyPI requires_dist of textual@8.2.8: pygments<3.0.0,>=2.19.2 (source: https://pypi.org/pypi/textual/json).'
    source_url: https://pypi.org/pypi/textual/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:textual: PyPI requires_dist of textual@8.2.8: rich>=14.2.0 (source: https://pypi.org/pypi/textual/json).'
    source_url: https://pypi.org/pypi/textual/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/Textualize/textual). README for Textualize/textual describes “TUI framework for building rich terminal user interfaces in Python.”; model/capabilities taken from R…'
    source_url: https://github.com/Textualize/textual
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Will McGugan
  type: unknown
spec:
  domain: tui_framework
  primary_languages:
    - Python
  rendering_or_execution_model: Python framework for building rich terminal user interfaces with widgets, runnable in terminal and web
  install_command: pip install textual
  routing_model: null
  deployment_targets:
    - terminal
    - web
  built_in_capabilities:
    - terminal_ui
    - widgets
    - web_ui
  starter_cli: null
---

# Textual

## Overview
TUI framework for building rich terminal user interfaces in Python.

## When to use
- You are working on a pypi project and need: TUI framework for building rich terminal user interfaces in Python.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install textual
```

## Configuration and usage
See the upstream documentation at https://textual.textualize.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 8.2.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists textual version 8.2.8 under license MIT (accessed 2026-12-12). | pypi.org/pypi/textual/json | 2026-12-12 |
| `ev-002` | Demand evidence: 59,357,772 PyPI downloads last month (pypistats.org). | pypistats.org/packages/textual | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
