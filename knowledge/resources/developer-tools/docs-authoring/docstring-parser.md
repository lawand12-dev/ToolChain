---
schema_version: "2.0.0"
id: "tech:docstring-parser"
record_revision: 3
kind: "library"
name: "docstring-parser"
aliases: []
summary: "Parse Python docstrings in reST, Google and Numpydoc format."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "docstring-parser", github_repo: "rr-/docstring_parser"}
links:
  official_site: null
  documentation: "https://github.com/rr-/docstring_parser/blob/HEAD/README.md"
  repository: "https://github.com/rr-/docstring_parser"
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
  note: "Listed on the PyPI registry at version 0.18.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.18.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2018-04-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Parse Python docstrings in reST, Google and Numpydoc format."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "docstring-parser is a Python library for parsing Python docstrings."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:sphinx"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Docstrings parsed by docstring-parser can feed documentation workflows built with Sphinx."
    status: "conditional"
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official docstring_parser LICENSE.md file states MIT License terms for docstring_parser.", source_url: "https://raw.githubusercontent.com/rr-/docstring_parser/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "0.18.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official docstring_parser README states the library parses Python docstrings in ReST, Google, NumPy and Epydoc styles.", source_url: "https://github.com/rr-/docstring_parser/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official docstring_parser pyproject.toml defines the docstring_parser package with MIT license metadata.", source_url: "https://raw.githubusercontent.com/rr-/docstring_parser/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official rr-/docstring_parser releases page publishes the project versioned release history."
    source_url: "https://github.com/rr-/docstring_parser/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official rr-/docstring_parser repository publishes the docstring_parser source code."
    source_url: "https://github.com/rr-/docstring_parser"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official docstring_parser pyproject.toml declares pytest among its dependencies."
    source_url: "https://raw.githubusercontent.com/rr-/docstring_parser/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Python website is the home of the Python programming language."
    source_url: "https://www.python.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Sphinx website presents Sphinx as a tool for creating documentation from projects."
    source_url: "https://www.sphinx-doc.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "docstring-parser"
  install_command: "pip install docstring-parser"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: rr-
  type: unknown
  url: https://github.com/rr-
---

# docstring-parser

## Overview
Parse Python docstrings in reST, Google and Numpydoc format.

## When to use
- You are working on a pypi project and need: Parse Python docstrings in reST, Google and Numpydoc format.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install docstring-parser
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
- Latest stable recorded at creation: 0.18.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists docstring-parser version 0.18.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/docstring-parser/json | 2026-12-12 |
| `ev-002` | Demand evidence: 349,527,884 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/docstring-parser | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
