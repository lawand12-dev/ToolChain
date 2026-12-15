---
schema_version: "2.0.0"
id: "tech:tqdm"
record_revision: 3
kind: "library"
name: "tqdm"
aliases: []
summary: "Fast, extensible progress meter for loops and long-running operations."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: [open-source]
external_ids: {pypi_package: "tqdm", github_repo: "tqdm/tqdm"}
links:
  official_site: "https://tqdm.github.io"
  documentation: "https://github.com/tqdm/tqdm/blob/HEAD/README.rst"
  repository: "https://github.com/tqdm/tqdm"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MPL-2.0 AND MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MPL-2.0 AND MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.70.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.70.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2013-10-26"},{"major":"2","status":"unknown","released_at":"2015-10-11"},{"major":"3","status":"unknown","released_at":"2015-11-28"},{"major":"4","status":"current","released_at":"2016-04-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fast, extensible progress meter for loops and long-running operations."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MPL-2.0 AND MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:colorama
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:requests
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:slack-sdk
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official tqdm/tqdm LICENCE file states MPL-2.0 and MIT license terms for the project.", source_url: "https://raw.githubusercontent.com/tqdm/tqdm/HEAD/LICENCE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tqdm/tqdm repository is the project repository presenting the tqdm source.", source_url: "https://github.com/tqdm/tqdm", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official tqdm/tqdm release v4.70.1 publishes version 4.70.1 of the project.", source_url: "https://github.com/tqdm/tqdm/releases/tag/v4.70.1", source_tier: "tier1_official_primary", version_scope: "4.70.1", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tqdm/tqdm releases page publishes the 4.x release history used for tracked majors."
    source_url: "https://github.com/tqdm/tqdm/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official tqdm/tqdm repository presents the tqdm project maintained in that repository."
    source_url: "https://github.com/tqdm/tqdm"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official tqdm/tqdm pyproject.toml manifest at HEAD lists colorama in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/tqdm/tqdm/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official tqdm/tqdm pyproject.toml manifest at HEAD lists requests in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/tqdm/tqdm/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official tqdm/tqdm pyproject.toml manifest at HEAD lists slack-sdk in its dependency metadata."
    source_url: "https://raw.githubusercontent.com/tqdm/tqdm/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official tqdm/tqdm releases page lists versioned releases of the tqdm project."
    source_url: "https://github.com/tqdm/tqdm/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "tqdm"
  install_command: "pip install tqdm"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tqdm
  type: company
  url: https://github.com/tqdm
---

# tqdm

## Overview
Fast, extensible progress meter for loops and long-running operations.

## When to use
- You are working on a pypi project and need: Fast, extensible progress meter for loops and long-running operations.

## When to avoid
- Your license policy cannot accept MPL-2.0 AND MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install tqdm
```

## Configuration and usage
See the upstream documentation at https://tqdm.github.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.70.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists tqdm version 4.70.1 under license MPL-2.0 AND MIT (accessed 2026-12-12). | pypi.org/pypi/tqdm/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~502M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
