---
schema_version: "2.0.0"
id: "tech:chardet"
record_revision: 3
kind: "library"
name: "chardet"
aliases: []
summary: chardet is a universal character encoding detector; version 7 is a ground-up rewrite with the same package name and public API, much faster and more accurate than 5.x/6.x.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "chardet", github_repo: "chardet/chardet"}
links:
  official_site: "https://chardet.readthedocs.io"
  documentation: "https://chardet.readthedocs.io/en/latest/usage.html"
  repository: "https://github.com/chardet/chardet"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "0BSD", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "0BSD licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 7.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"7.7.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2006-12-23"},{"major":"2","status":"eol","released_at":"2012-10-01","snapshot_path":"knowledge/versions/tech-chardet/2.md","migration_url":"https://pypi.org/pypi/chardet/json"},{"major":"3","status":"eol","released_at":"2017-04-11","snapshot_path":"knowledge/versions/tech-chardet/3.md","migration_url":"https://pypi.org/pypi/chardet/json"},{"major":"4","status":"eol","released_at":"2020-12-10","snapshot_path":"knowledge/versions/tech-chardet/4.md","migration_url":"https://pypi.org/pypi/chardet/json"},{"major":"5","status":"eol","released_at":"2022-06-25","snapshot_path":"knowledge/versions/tech-chardet/5.md","migration_url":"https://pypi.org/pypi/chardet/json"},{"major":"6","status":"unknown","released_at":"2026-02-22"},{"major":"7","status":"current","released_at":"2026-03-04"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Universal character encoding detector."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept 0BSD terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:requests"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "chardet detects text encodings so HTTP clients such as requests can decode responses correctly."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-008"]
  - target_id: "tech:aiohttp"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "chardet can detect encodings for async HTTP response decoding in aiohttp applications."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in chardet/chardet states 0BSD license terms for chardet.", source_url: "https://raw.githubusercontent.com/chardet/chardet/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "7.7.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official README in chardet/chardet describes chardet as a universal character encoding detector.", source_url: "https://raw.githubusercontent.com/chardet/chardet/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml in chardet/chardet at HEAD lists the chardet package metadata.", source_url: "https://raw.githubusercontent.com/chardet/chardet/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "7.7.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official chardet/chardet repository is the project home of chardet."
    source_url: "https://github.com/chardet/chardet"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official chardet/chardet releases page publishes the version release history for chardet."
    source_url: "https://github.com/chardet/chardet/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml in chardet/chardet at HEAD lists requires-python >=3.10 in its project metadata."
    source_url: "https://raw.githubusercontent.com/chardet/chardet/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/chardet/chardet). README: ''Universal character encoding detector.'' and ''Same package name, same public API - drop-in replacement for chardet 5.x/6.x, just much faster an…'
    source_url: https://github.com/chardet/chardet
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official requests documentation is the project home of the requests HTTP library."
    source_url: "https://requests.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official aiohttp documentation is the project home of the aiohttp HTTP library."
    source_url: "https://docs.aiohttp.org/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "chardet"
  install_command: "pip install chardet"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Ian Cordasco
  type: unknown
---

# chardet

## Overview
Universal character encoding detector.

## When to use
- You are working on a pypi project and need: Universal character encoding detector.

## When to avoid
- Your license policy cannot accept 0BSD terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install chardet
```

## Configuration and usage
See the upstream documentation at https://chardet.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 7.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists chardet version 7.7.0 under license 0BSD (accessed 2026-12-12). | pypi.org/pypi/chardet/json | 2026-12-12 |
| `ev-002` | Demand evidence: 174,288,684 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/chardet | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
