---
schema_version: "2.0.0"
id: "tech:python-dotenv"
record_revision: 3
kind: "library"
name: "python-dotenv"
aliases: []
summary: "Read key-value pairs from .env files and set them as environment variables."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: [open-source]
external_ids: {pypi_package: "python-dotenv", github_repo: "theskumar/python-dotenv"}
links:
  official_site: null
  documentation: https://saurabh-kumar.com/python-dotenv/
  repository: "https://github.com/theskumar/python-dotenv"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.2.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.2.4", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-09-08"}, {major: "1", status: "current", released_at: "2023-02-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Read key-value pairs from .env files and set them as environment variables."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:click
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "python-dotenv loads .env files into Python environment variables."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:dotenv"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "python-dotenv loads .env files in Python while dotenv loads .env files in Node.js applications."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official theskumar/python-dotenv LICENSE file states BSD 3-Clause license terms for python-dotenv.", source_url: "https://raw.githubusercontent.com/theskumar/python-dotenv/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official theskumar/python-dotenv release v1.2.4 confirms python-dotenv version 1.2.4.", source_url: "https://github.com/theskumar/python-dotenv/releases/tag/v1.2.4", source_tier: "tier1_official_primary", version_scope: "1.2.4", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official theskumar/python-dotenv repository presents python-dotenv: reading key-value pairs from .env files into environment variables.", source_url: "https://github.com/theskumar/python-dotenv", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official python-dotenv documentation describes reading key-value pairs from .env files into environment variables."
    source_url: "https://saurabh-kumar.com/python-dotenv/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official theskumar/python-dotenv repository is the canonical source repository for python-dotenv."
    source_url: "https://github.com/theskumar/python-dotenv"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official python-dotenv README documents the optional dotenv CLI installed with the python-dotenv cli extra."
    source_url: "https://raw.githubusercontent.com/theskumar/python-dotenv/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "python-dotenv"
  install_command: "pip install python-dotenv"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: theskumar
  type: unknown
  url: https://github.com/theskumar
---

# python-dotenv

## Overview
Read key-value pairs from .env files and set them as environment variables.

## When to use
- You are working on a pypi project and need: Read key-value pairs from .env files and set them as environment variables.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install python-dotenv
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
- Latest stable recorded at creation: 1.2.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists python-dotenv version 1.2.4 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/python-dotenv/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~769M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
