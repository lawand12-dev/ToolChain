---
schema_version: "2.0.0"
id: "tech:psutil"
record_revision: 2
kind: "library"
name: "psutil"
aliases: []
summary: "Cross-platform lib for process and system monitoring."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["python"]
external_ids: {pypi_package: "psutil", github_repo: "giampaolo/psutil"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/giampaolo/psutil"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo About/Resources states BSD-3-Clause license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 7.2.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "7.2.2", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-02-06"}, {major: "1", status: "unknown", released_at: "2013-09-28"}, {major: "2", status: "unknown", released_at: "2014-03-10"}, {major: "3", status: "unknown", released_at: "2015-06-13"}, {major: "4", status: "unknown", released_at: "2016-02-17"}, {major: "5", status: "unknown", released_at: "2016-11-06"}, {major: "6", status: "unknown", released_at: "2024-06-18"}, {major: "7", status: "current", released_at: "2025-02-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Cross-platform lib for process and system monitoring."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists psutil version 7.2.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/psutil/json", "source_tier": "tier2_registry_advisory", "version_scope": "7.2.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 423,581,468 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/psutil", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies BSD-3-Clause terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/giampaolo/psutil/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo About/Resources states BSD-3-Clause license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/giampaolo/psutil", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms psutil module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/psutil/json","source_tier":"tier2_registry_advisory","version_scope":"7.2.2","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:psutil: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/psutil/json).'
    source_url: https://pypi.org/pypi/psutil/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "psutil"
  install_command: "pip install psutil"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Giampaolo Rodola
  type: unknown
---

# psutil

## Overview
Cross-platform lib for process and system monitoring.

## When to use
- You are working on a pypi project and need: Cross-platform lib for process and system monitoring.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install psutil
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
- Latest stable recorded at creation: 7.2.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists psutil version 7.2.2 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/psutil/json | 2026-12-12 |
| `ev-002` | Demand evidence: 423,581,468 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/psutil | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
