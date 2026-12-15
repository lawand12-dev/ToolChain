---
schema_version: "2.0.0"
id: "tech:billiard"
record_revision: 3
kind: "library"
name: "billiard"
aliases: []
summary: "Python multiprocessing fork with improvements and bugfixes."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "billiard", github_repo: "celery/billiard"}
links:
  official_site: null
  documentation: "https://billiard.readthedocs.io/en/latest/"
  repository: "https://github.com/celery/billiard"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.3.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2009-11-16"},{"major":"2","status":"eol","released_at":"2012-04-20","snapshot_path":"knowledge/versions/tech-billiard/2.md","migration_url":"https://pypi.org/pypi/billiard/json"},{"major":"3","status":"eol","released_at":"2013-10-14","snapshot_path":"knowledge/versions/tech-billiard/3.md","migration_url":"https://pypi.org/pypi/billiard/json"},{"major":"4","status":"current","released_at":"2022-04-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python multiprocessing fork with improvements and bugfixes."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:celery
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:multiprocess"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "billiard and multiprocess are both forks extending Python multiprocessing."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "billiard runs on Python as a multiprocessing fork."
    status: "verified"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE.txt file in celery/billiard states BSD license terms for billiard.", source_url: "https://raw.githubusercontent.com/celery/billiard/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: "4.3.2", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in celery/billiard describes billiard as a fork of Python's multiprocessing module with improvements and bugfixes.", source_url: "https://raw.githubusercontent.com/celery/billiard/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official setup.py in celery/billiard at HEAD lists the billiard package setup.", source_url: "https://raw.githubusercontent.com/celery/billiard/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: "4.3.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official celery/billiard repository is the project home of billiard."
    source_url: "https://github.com/celery/billiard"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official celery/billiard releases page publishes the version release history for billiard."
    source_url: "https://github.com/celery/billiard/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official README.rst in celery/billiard states that Billiard is used in and is a dependency for Celery."
    source_url: "https://raw.githubusercontent.com/celery/billiard/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official multiprocess documentation is the project home of the multiprocess library."
    source_url: "https://multiprocess.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Python site is the project home of Python."
    source_url: "https://www.python.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "billiard"
  install_command: "pip install billiard"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: R Oudkerk / Python Software Foundation
  type: unknown
---

# billiard

## Overview
Python multiprocessing fork with improvements and bugfixes.

## When to use
- You are working on a pypi project and need: Python multiprocessing fork with improvements and bugfixes.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install billiard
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
- Latest stable recorded at creation: 4.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists billiard version 4.3.2 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/billiard/json | 2026-12-12 |
| `ev-002` | Demand evidence: 58,072,457 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/billiard | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
