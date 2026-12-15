---
schema_version: "2.0.0"
id: "tech:lark"
record_revision: 3
kind: "library"
name: "lark"
aliases: []
summary: Lark is a parsing toolkit for Python, built with a focus on ergonomics, performance and modularity, capable of parsing all context-free languages.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "lark", github_repo: "lark-parser/lark"}
links:
  official_site: null
  documentation: "https://github.com/lark-parser/lark/blob/HEAD/README.md"
  repository: "https://github.com/lark-parser/lark"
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
  note: "Listed on the PyPI registry at version 1.3.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.3.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2020-10-13"}, {major: "1", status: "current", released_at: "2021-11-15"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: a modern parsing library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:regex
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:antlr4-python3-runtime"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both build parsers from grammars, while Lark is a Python parsing toolkit and ANTLR generates parsers in several target languages."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:pyparsing"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both parse text in Python, while Lark works with context-free grammars and pyparsing uses a combinator API."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official lark LICENSE file contains MIT-style permission terms for Lark, and its pyproject.toml records MIT license metadata.", source_url: "https://raw.githubusercontent.com/lark-parser/lark/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.3.1", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Lark README describes Lark as a parsing toolkit for Python that can parse context-free languages.", source_url: "https://github.com/lark-parser/lark/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official lark pyproject.toml defines the lark package with MIT license metadata.", source_url: "https://raw.githubusercontent.com/lark-parser/lark/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official lark-parser/lark releases page publishes the project versioned release history."
    source_url: "https://github.com/lark-parser/lark/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official lark-parser/lark repository publishes the Lark source code."
    source_url: "https://github.com/lark-parser/lark"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official lark pyproject.toml declares a regex extra depending on the regex package."
    source_url: "https://raw.githubusercontent.com/lark-parser/lark/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/lark-parser/lark). README: ''Lark is a parsing toolkit for Python, built with a focus on ergonomics, performance and modularity. Lark can parse all context-free languages.'''
    source_url: https://github.com/lark-parser/lark
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: "ev-008"
    claim: "Official ANTLR website presents ANTLR as a parser generator for reading, processing and translating text."
    source_url: "https://www.antlr.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pyparsing/pyparsing repository publishes the pyparsing Python parsing library source code."
    source_url: "https://github.com/pyparsing/pyparsing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "lark"
  install_command: "pip install lark"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: lark-parser
  type: company
  url: https://github.com/lark-parser
---

# lark

## Overview
a modern parsing library.

## When to use
- You are working on a pypi project and need: a modern parsing library.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install lark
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
- Latest stable recorded at creation: 1.3.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists lark version 1.3.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/lark/json | 2026-12-12 |
| `ev-002` | Demand evidence: 100,843,650 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/lark | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
