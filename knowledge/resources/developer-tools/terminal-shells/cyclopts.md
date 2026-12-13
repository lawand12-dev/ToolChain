---
schema_version: "2.0.0"
id: "tech:cyclopts"
record_revision: 2
kind: "library"
name: "cyclopts"
aliases: []
summary: "Intuitive, easy CLIs based on type hints."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "cyclopts", github_repo: "BrianPugh/cyclopts"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/BrianPugh/cyclopts"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 5.7.5 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.7.5", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-11-03"}, {major: "1", status: "unknown", released_at: "2023-12-05"}, {major: "2", status: "unknown", released_at: "2024-01-15"}, {major: "3", status: "unknown", released_at: "2024-11-09"}, {major: "4", status: "unknown", released_at: "2025-10-20"}, {major: "5", status: "current", released_at: "2026-09-23"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Intuitive, easy CLIs based on type hints."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists cyclopts version 5.7.5 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/cyclopts/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.7.5", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 132,012,348 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/cyclopts", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms cyclopts module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/cyclopts/json","source_tier":"tier2_registry_advisory","version_scope":"5.7.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cyclopts: maintainer.name, maintainer.type (source: https://pypi.org/pypi/cyclopts/json).'
    source_url: https://pypi.org/pypi/cyclopts/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cyclopts"
  install_command: "pip install cyclopts"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Brian Pugh
  type: unknown
---

# cyclopts

## Overview
Intuitive, easy CLIs based on type hints.

## When to use
- You are working on a pypi project and need: Intuitive, easy CLIs based on type hints.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cyclopts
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
- Latest stable recorded at creation: 5.7.5 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cyclopts version 5.7.5 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/cyclopts/json | 2026-12-12 |
| `ev-002` | Demand evidence: 132,012,348 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/cyclopts | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
