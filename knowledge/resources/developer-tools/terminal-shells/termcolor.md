---
schema_version: "2.0.0"
id: "tech:termcolor"
record_revision: 2
kind: "library"
name: "termcolor"
aliases: []
summary: "ANSI color formatting for output in terminal."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "termcolor", github_repo: "termcolor/termcolor"}
links:
  official_site: null
  documentation: https://pypi.org/project/termcolor/
  repository: "https://github.com/termcolor/termcolor"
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
  note: "Listed on the PyPI registry at version 3.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.4.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2008-06-09"},{"major":"1","status":"eol","released_at":"2011-01-13","snapshot_path":"knowledge/versions/tech-termcolor/1.md","migration_url":"https://pypi.org/pypi/termcolor/json"},{"major":"2","status":"unknown","released_at":"2022-09-11"},{"major":"3","status":"current","released_at":"2025-03-31"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: ANSI color formatting for output in terminal."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists termcolor version 3.4.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/termcolor/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.4.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 79,554,942 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/termcolor", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms termcolor module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/termcolor/json","source_tier":"tier2_registry_advisory","version_scope":"3.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:termcolor: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/termcolor/json).'
    source_url: https://pypi.org/pypi/termcolor/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:termcolor: links.documentation (source: https://github.com/termcolor/termcolor).'
    source_url: https://github.com/termcolor/termcolor
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/termcolor/json). pypi releases: major 0 last published 2010-09-07; major 2 first published 2022-09-11; zero publishes since || pypi releases: major 1…'
    source_url: https://pypi.org/pypi/termcolor/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:termcolor: PyPI heading ''# termcolor'' + badge ''[Supported Python versions](https://pypi.org/project/termcolor)'' + ''python3 -m pip install --upgrade termcolor'' (source:…'
    source_url: https://pypi.org/project/termcolor/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "termcolor"
  install_command: "pip install termcolor"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Hugo van Kemenade
  type: unknown
---

# termcolor

## Overview
ANSI color formatting for output in terminal.

## When to use
- You are working on a pypi project and need: ANSI color formatting for output in terminal.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install termcolor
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
- Latest stable recorded at creation: 3.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists termcolor version 3.4.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/termcolor/json | 2026-12-12 |
| `ev-002` | Demand evidence: 79,554,942 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/termcolor | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
