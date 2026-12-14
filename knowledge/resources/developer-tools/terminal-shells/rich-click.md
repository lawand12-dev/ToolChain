---
schema_version: "2.0.0"
id: "tech:rich-click"
record_revision: 2
kind: "library"
name: "rich-click"
aliases: []
summary: "Format click help output nicely with rich."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["python"]
external_ids: {pypi_package: "rich-click", github_repo: "ewels/rich-click"}
links:
  official_site: null
  documentation: https://ewels.github.io/rich-click/
  repository: "https://github.com/ewels/rich-click"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "License section: project is licensed under the MIT license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.9.9 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.9.9", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2022-02-09"}, {major: "1", status: "current", released_at: "2022-02-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Format click help output nicely with rich."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:click
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:colorama
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:rich
    relation: requires
    status: verified
    evidence_ids: ["ev-010"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists rich-click version 1.9.9 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/rich-click/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.9.9", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 14,481,452 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com).", "source_url": "https://pypistats.org/packages/rich-click", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies MIT terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/ewels/rich-click/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: License section: project is licensed under the MIT license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/ewels/rich-click", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms rich-click module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/rich-click/json","source_tier":"tier2_registry_advisory","version_scope":"1.9.9","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:rich-click: versions.tracked_majors (source: https://pypi.org/pypi/rich-click/json).'
    source_url: https://pypi.org/pypi/rich-click/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:rich-click: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/ewels/rich-click).'
    source_url: https://github.com/ewels/rich-click
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:click for tech:rich-click: PyPI requires_dist of rich-click@1.9.9: click>=8 (source: https://pypi.org/pypi/rich-click/json).'
    source_url: https://pypi.org/pypi/rich-click/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:rich-click: PyPI requires_dist of rich-click@1.9.9: colorama (source: https://pypi.org/pypi/rich-click/json).'
    source_url: https://pypi.org/pypi/rich-click/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:rich-click: PyPI requires_dist of rich-click@1.9.9: rich>=12 (source: https://pypi.org/pypi/rich-click/json).'
    source_url: https://pypi.org/pypi/rich-click/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "rich-click"
  install_command: "pip install rich-click"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: ewels
  type: unknown
  url: https://github.com/ewels
---

# rich-click

## Overview
Format click help output nicely with rich.

## When to use
- You are working on a pypi project and need: Format click help output nicely with rich.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install rich-click
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.9.9 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists rich-click version 1.9.9 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/rich-click/json | 2026-12-12 |
| `ev-002` | Demand evidence: 14,481,452 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/rich-click | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
