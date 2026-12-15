---
schema_version: "2.0.0"
id: "tech:pytokens"
record_revision: 3
kind: "library"
name: "pytokens"
aliases: []
summary: "A Fast, spec compliant Python 3.14+ tokenizer that runs on older Pythons."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["open-source"]
external_ids: {pypi_package: "pytokens", github_repo: "tusharsadhwani/pytokens"}
links:
  official_site: null
  documentation: https://pypi.org/p/pytokens
  repository: "https://github.com/tusharsadhwani/pytokens"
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
  note: "Listed on the PyPI registry at version 0.4.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.4.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2024-12-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A Fast, spec compliant Python 3.14+ tokenizer that runs on older Pythons."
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
    evidence_ids: ["ev-006"]
  - target_id: "tech:tokenizers"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "pytokens tokenizes Python source code while tokenizers tokenizes text for machine-learning models."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:pip"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pytokens is installed as a Python package with pip."
    status: "verified"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tusharsadhwani/pytokens LICENSE file states MIT License terms for pytokens.", source_url: "https://raw.githubusercontent.com/tusharsadhwani/pytokens/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tusharsadhwani/pytokens release 0.4.1 confirms pytokens version 0.4.1.", source_url: "https://github.com/tusharsadhwani/pytokens/releases/tag/0.4.1", source_tier: "tier1_official_primary", version_scope: "0.4.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official tusharsadhwani/pytokens repository presents pytokens: a fast, spec-compliant Python 3.14+ tokenizer that runs on older Pythons.", source_url: "https://github.com/tusharsadhwani/pytokens", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tusharsadhwani/pytokens repository is the canonical source repository for pytokens."
    source_url: "https://github.com/tusharsadhwani/pytokens"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tusharsadhwani/pytokens releases page lists versioned pytokens releases."
    source_url: "https://github.com/tusharsadhwani/pytokens/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pytokens README describes pytokens as a fast, spec-compliant Python 3.14+ tokenizer that runs on older Pythons."
    source_url: "https://raw.githubusercontent.com/tusharsadhwani/pytokens/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pytokens"
  install_command: "pip install pytokens"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tusharsadhwani
  type: unknown
  url: https://github.com/tusharsadhwani
---

# pytokens

## Overview
A Fast, spec compliant Python 3.14+ tokenizer that runs on older Pythons.

## When to use
- You are working on a pypi project and need: A Fast, spec compliant Python 3.14+ tokenizer that runs on older Pythons.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pytokens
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
- Latest stable recorded at creation: 0.4.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pytokens version 0.4.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/pytokens/json | 2026-12-12 |
| `ev-002` | Demand evidence: 80,296,273 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pytokens | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
