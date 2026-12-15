---
schema_version: "2.0.0"
id: "tech:pycryptodome"
record_revision: 3
kind: "library"
name: "pycryptodome"
aliases: []
summary: "Self-contained cryptographic library for Python, classical and post-quantum."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source"]
external_ids: {pypi_package: "pycryptodome", github_repo: "Legrandin/pycryptodome"}
links:
  official_site: "https://www.pycryptodome.org"
  documentation: "https://github.com/Legrandin/pycryptodome/blob/HEAD/README.rst"
  repository: "https://github.com/Legrandin/pycryptodome"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-2-Clause AND Unlicense AND MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-2-Clause AND Unlicense AND MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.7.0", lts: null, tracked_majors: [{major: "3", status: "unknown", released_at: "2014-06-24"}, {major: "4", status: "current", released_at: "2026-10-14"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Self-contained cryptographic library for Python, classical and post-quantum."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-2-Clause AND Unlicense AND MIT terms, or you forbid adopting packages without independent security review."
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
    conditions: "PyCryptodome is a self-contained cryptographic library for Python."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:cryptography"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "PyCryptodome and cryptography both provide Python cryptographic libraries, with different API designs."
    status: "conditional"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Legrandin/pycryptodome LICENSE.rst file is the license text for pycryptodome (BSD-2-Clause AND Unlicense AND MIT).", source_url: "https://github.com/Legrandin/pycryptodome/blob/HEAD/LICENSE.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Legrandin/pycryptodome release v4.7.0 confirms version 4.7.0 of pycryptodome.", source_url: "https://github.com/Legrandin/pycryptodome/releases/tag/v4.7.0", source_tier: "tier1_official_primary", version_scope: "4.7.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD declares pycryptodome: Self-contained cryptographic library for Python, classical and post-quantum.", source_url: "https://github.com/Legrandin/pycryptodome/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Legrandin/pycryptodome release v4.7.0 is part of the published release history for pycryptodome."
    source_url: "https://github.com/Legrandin/pycryptodome/releases/tag/v4.7.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.7.0"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GitHub repository Legrandin/pycryptodome is the upstream source repository for pycryptodome."
    source_url: "https://github.com/Legrandin/pycryptodome"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml at HEAD lists pytest among pycryptodome's dependency fields."
    source_url: "https://github.com/Legrandin/pycryptodome/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pycryptodome"
  install_command: "pip install pycryptodome"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Legrandin
  type: unknown
  url: https://github.com/Legrandin
---

# pycryptodome

## Overview
Self-contained cryptographic library for Python, classical and post-quantum.

## When to use
- You are working on a pypi project and need: Self-contained cryptographic library for Python, classical and post-quantum.

## When to avoid
- Your license policy cannot accept BSD-2-Clause AND Unlicense AND MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pycryptodome
```

## Configuration and usage
See the upstream documentation at https://www.pycryptodome.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pycryptodome version 4.7.0 under license BSD-2-Clause AND Unlicense AND MIT (accessed 2026-12-12). | pypi.org/pypi/pycryptodome/json | 2026-12-12 |
| `ev-002` | Demand evidence: 87,690,207 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pycryptodome | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
