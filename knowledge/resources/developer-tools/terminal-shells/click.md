---
schema_version: "2.0.0"
id: "tech:click"
record_revision: 2
kind: "library"
name: "Click"
aliases: []
summary: "Composable command-line interface toolkit for building Python CLIs with minimal boilerplate."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: [open-source]
external_ids: {pypi_package: "click", github_repo: "pallets/click"}
links:
  official_site: "https://click.palletsprojects.com/"
  documentation: null
  repository: "https://github.com/pallets/click"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 8.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"8.5.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-04-28"},{"major":"1","status":"eol","released_at":"2014-05-21","snapshot_path":"knowledge/versions/tech-click/1.md","migration_url":"https://pypi.org/pypi/click/json"},{"major":"2","status":"eol","released_at":"2014-06-06","snapshot_path":"knowledge/versions/tech-click/2.md","migration_url":"https://pypi.org/pypi/click/json"},{"major":"3","status":"eol","released_at":"2014-08-12","snapshot_path":"knowledge/versions/tech-click/3.md","migration_url":"https://pypi.org/pypi/click/json"},{"major":"4","status":"eol","released_at":"2015-03-31","snapshot_path":"knowledge/versions/tech-click/4.md","migration_url":"https://pypi.org/pypi/click/json"},{"major":"5","status":"eol","released_at":"2015-08-16","snapshot_path":"knowledge/versions/tech-click/5.md","migration_url":"https://pypi.org/pypi/click/json"},{"major":"6","status":"eol","released_at":"2015-11-24","snapshot_path":"knowledge/versions/tech-click/6.md","migration_url":"https://pypi.org/pypi/click/json"},{"major":"7","status":"unknown","released_at":"2018-09-25"},{"major":"8","status":"current","released_at":"2021-05-11"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Composable command-line interface toolkit for building Python CLIs with minimal boilerplate."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:typer", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Click is a composable Python CLI creation kit, and Typer is the alternative Python CLI builder that reuses Click under the hood.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists click version 8.5.1 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/click/json", "source_tier": "tier2_registry_advisory", "version_scope": "8.5.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~1.10B PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "alternative_to tie to tech:typer documented: Click is a composable Python CLI creation kit, and Typer is the alternative Python CLI builder that reuses Click under the hood.", "source_url": "https://click.palletsprojects.com/en/stable/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms click module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/click/json","source_tier":"tier2_registry_advisory","version_scope":"8.5.1","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:click: versions.tracked_majors (source: https://pypi.org/pypi/click/json).'
    source_url: https://pypi.org/pypi/click/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:click: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pallets/click).'
    source_url: https://github.com/pallets/click
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/click/json). pypi releases: major 0 last published 2014-05-11; major 5 first published 2015-08-16; zero publishes since || pypi releases: major 1 last…'
    source_url: https://pypi.org/pypi/click/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "click"
  install_command: "pip install click"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pallets
  type: company
  url: https://github.com/pallets
---

# Click

## Overview
Composable command-line interface toolkit for building Python CLIs with minimal boilerplate.

## When to use
- You are working on a pypi project and need: Composable command-line interface toolkit for building Python CLIs with minimal boilerplate.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install click
```

## Configuration and usage
See the upstream documentation at https://click.palletsprojects.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 8.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists click version 8.5.1 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/click/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~1.10B PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
