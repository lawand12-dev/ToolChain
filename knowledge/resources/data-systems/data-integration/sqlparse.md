---
schema_version: "2.0.0"
id: "tech:sqlparse"
record_revision: 3
kind: "library"
name: "sqlparse"
aliases: []
summary: sqlparse is a non-validating SQL parser for Python that splits scripts into statements, formats them, and walks their token tree, accepting any input without validating it.
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "sqlparse", github_repo: "andialbrecht/sqlparse"}
links:
  official_site: "https://sqlparse.readthedocs.io/"
  documentation: "https://sqlparse.readthedocs.io/en/latest/"
  repository: "https://github.com/andialbrecht/sqlparse"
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
  note: "Listed on the PyPI registry at version 0.6.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.6.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2012-04-20"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A non-validating SQL parser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:sqlglot"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "sqlparse and sqlglot both parse SQL in Python; sqlparse is non-validating and formats token trees while sqlglot parses to ASTs for transpilation."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:sqlalchemy"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "sqlparse can format and split SQL statements produced for use with SQLAlchemy or executed against databases."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official andialbrecht/sqlparse LICENSE file states BSD license terms.", source_url: "https://raw.githubusercontent.com/andialbrecht/sqlparse/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official andialbrecht/sqlparse release 0.6.1 confirms version 0.6.1.", source_url: "https://github.com/andialbrecht/sqlparse/releases/tag/0.6.1", source_tier: "tier1_official_primary", version_scope: "0.6.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official sqlparse pyproject.toml manifest at HEAD names the project sqlparse and describes a non-validating SQL parser.", source_url: "https://raw.githubusercontent.com/andialbrecht/sqlparse/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official andialbrecht/sqlparse releases page publishes the 0.x release history."
    source_url: "https://github.com/andialbrecht/sqlparse/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official andialbrecht/sqlparse repository hosts the source code for sqlparse."
    source_url: "https://github.com/andialbrecht/sqlparse"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sqlparse README describes a non-validating SQL parser for Python."
    source_url: "https://raw.githubusercontent.com/andialbrecht/sqlparse/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://sqlparse.readthedocs.io/). Official docs: ''A non-validating SQL parser for Python. Split scripts into statements, format them, and walk their token tree.'' and ''It accepts any input…'
    source_url: https://sqlparse.readthedocs.io/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "sqlparse"
  install_command: "pip install sqlparse"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: andialbrecht
  type: unknown
  url: https://github.com/andialbrecht
---

# sqlparse

## Overview
A non-validating SQL parser.

## When to use
- You are working on a pypi project and need: A non-validating SQL parser.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install sqlparse
```

## Configuration and usage
See the upstream documentation at https://sqlparse.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.6.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists sqlparse version 0.6.1 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/sqlparse/json | 2026-12-12 |
| `ev-002` | Demand evidence: 130,826,363 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/sqlparse | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
