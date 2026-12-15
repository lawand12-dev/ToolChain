---
schema_version: "2.0.0"
id: "tech:more-itertools"
record_revision: 3
kind: "library"
name: "more-itertools"
aliases: []
summary: "More routines for operating on iterables, beyond itertools."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "more-itertools", github_repo: "more-itertools/more-itertools"}
links:
  official_site: "https://more-itertools.readthedocs.io/en/stable/"
  documentation: https://more-itertools.rtfd.io
  repository: "https://github.com/more-itertools/more-itertools"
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
  note: "Listed on the PyPI registry at version 11.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"11.2.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2012-04-26"},{"major":"2","status":"eol","released_at":"2012-07-26","snapshot_path":"knowledge/versions/tech-more-itertools/2.md","migration_url":"https://pypi.org/pypi/more-itertools/json"},{"major":"3","status":"eol","released_at":"2017-04-02","snapshot_path":"knowledge/versions/tech-more-itertools/3.md","migration_url":"https://pypi.org/pypi/more-itertools/json"},{"major":"4","status":"eol","released_at":"2017-12-02","snapshot_path":"knowledge/versions/tech-more-itertools/4.md","migration_url":"https://pypi.org/pypi/more-itertools/json"},{"major":"5","status":"eol","released_at":"2018-12-27","snapshot_path":"knowledge/versions/tech-more-itertools/5.md","migration_url":"https://pypi.org/pypi/more-itertools/json"},{"major":"6","status":"eol","released_at":"2019-02-12","snapshot_path":"knowledge/versions/tech-more-itertools/6.md","migration_url":"https://pypi.org/pypi/more-itertools/json"},{"major":"7","status":"eol","released_at":"2019-03-28","snapshot_path":"knowledge/versions/tech-more-itertools/7.md","migration_url":"https://pypi.org/pypi/more-itertools/json"},{"major":"8","status":"eol","released_at":"2019-11-29","snapshot_path":"knowledge/versions/tech-more-itertools/8.md","migration_url":"https://pypi.org/pypi/more-itertools/json"},{"major":"9","status":"eol","released_at":"2022-10-18","snapshot_path":"knowledge/versions/tech-more-itertools/9.md","migration_url":"https://pypi.org/pypi/more-itertools/json"},{"major":"10","status":"unknown","released_at":"2023-07-24"},{"major":"11","status":"current","released_at":"2026-04-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: More routines for operating on iterables, beyond itertools."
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
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:toolz"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "more-itertools and toolz both provide Python functional utilities for iterables; more-itertools focuses on itertools recipes and routines."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:pandas"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "more-itertools recipes operate on Python iterables, the input model that pandas Series and DataFrame constructors also accept."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official more-itertools/more-itertools release v11.2.1 confirms latest stable version 11.2.1.", source_url: "https://github.com/more-itertools/more-itertools/releases/tag/v11.2.1", source_tier: "tier1_official_primary", version_scope: "11.2.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official more-itertools/more-itertools LICENSE states MIT terms (permission granted free of charge).", source_url: "https://raw.githubusercontent.com/more-itertools/more-itertools/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD lists project name more-itertools with license MIT and requires-python >=3.11.", source_url: "https://raw.githubusercontent.com/more-itertools/more-itertools/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official more-itertools/more-itertools repository contains the more-itertools source code."
    source_url: "https://github.com/more-itertools/more-itertools"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official more-itertools/more-itertools releases page publishes the 11.x release history."
    source_url: "https://github.com/more-itertools/more-itertools/releases"
    source_tier: "tier1_official_primary"
    version_scope: "11.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official documentation for more-itertools is published at https://more-itertools.readthedocs.io/en/stable/."
    source_url: "https://more-itertools.readthedocs.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official README.rst says more-itertools collects building blocks, recipes, and routines for working with Python iterables."
    source_url: "https://raw.githubusercontent.com/more-itertools/more-itertools/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "more-itertools"
  install_command: "pip install more-itertools"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: more-itertools
  type: company
  url: https://github.com/more-itertools
---

# more-itertools

## Overview
More routines for operating on iterables, beyond itertools.

## When to use
- You are working on a pypi project and need: More routines for operating on iterables, beyond itertools.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install more-itertools
```

## Configuration and usage
See the upstream documentation at https://more-itertools.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 11.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists more-itertools version 11.2.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/more-itertools/json | 2026-12-12 |
| `ev-002` | Demand evidence: 283,874,994 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/more-itertools | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
