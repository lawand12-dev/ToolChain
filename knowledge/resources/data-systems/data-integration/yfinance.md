---
schema_version: "2.0.0"
id: "tech:yfinance"
record_revision: 3
kind: "library"
name: "yfinance"
aliases: []
summary: yfinance offers a Pythonic way to fetch financial and market data from Yahoo! Finance's API, downloading market data from Yahoo! Finance.
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["open-source"]
external_ids: {pypi_package: "yfinance", github_repo: "ranaroussi/yfinance"}
links:
  official_site: "https://ranaroussi.github.io/yfinance"
  documentation: "https://github.com/ranaroussi/yfinance/blob/HEAD/README.md"
  repository: "https://github.com/ranaroussi/yfinance"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.8.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.8.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2019-05-26"}, {major: "1", status: "current", released_at: "2025-12-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Download market data from Yahoo!"
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:beautifulsoup4
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:curl-cffi
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:lxml
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:numpy
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:pandas
    relation: requires
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:peewee
    relation: requires
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:platformdirs
    relation: requires
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:protobuf
    relation: requires
    status: verified
    evidence_ids: ["ev-013"]
  - target_id: tech:pytz
    relation: requires
    status: verified
    evidence_ids: ["ev-014"]
  - target_id: tech:requests
    relation: requires
    status: verified
    evidence_ids: ["ev-015"]
  - target_id: tech:websockets
    relation: requires
    status: verified
    evidence_ids: ["ev-016"]
  - target_id: tech:scipy
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-017"]
  - target_id: tech:scikit-learn
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-018"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official ranaroussi/yfinance LICENSE.txt file sets out the license terms for yfinance.", source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official ranaroussi/yfinance repository contains the yfinance source code and README documentation.", source_url: "https://github.com/ranaroussi/yfinance", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official ranaroussi/yfinance pyproject.toml describes the yfinance package configuration.", source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ranaroussi/yfinance releases page publishes the yfinance release history, including the 1.x line."
    source_url: "https://github.com/ranaroussi/yfinance/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ranaroussi/yfinance pyproject.toml defines the yfinance package configuration."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official ranaroussi/yfinance pyproject.toml lists beautifulsoup4 in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official ranaroussi/yfinance pyproject.toml lists curl_cffi in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official ranaroussi/yfinance pyproject.toml lists lxml in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official ranaroussi/yfinance pyproject.toml lists numpy in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official ranaroussi/yfinance pyproject.toml lists pandas in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official ranaroussi/yfinance pyproject.toml lists peewee in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official ranaroussi/yfinance pyproject.toml lists platformdirs in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official ranaroussi/yfinance pyproject.toml lists protobuf in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official ranaroussi/yfinance pyproject.toml lists pytz in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official ranaroussi/yfinance pyproject.toml lists requests in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official ranaroussi/yfinance pyproject.toml lists websockets in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official ranaroussi/yfinance pyproject.toml lists scipy in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official ranaroussi/yfinance pyproject.toml lists scikit-learn in its dependency declarations for yfinance."
    source_url: "https://github.com/ranaroussi/yfinance/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-019
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/ranaroussi/yfinance). README: ''# Download market data from Yahoo! Finance''s API''; ''**yfinance** offers a Pythonic way to fetch financial & market data from Yahoo! finance.'''
    source_url: https://github.com/ranaroussi/yfinance
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "yfinance"
  install_command: "pip install yfinance"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: ranaroussi
  type: unknown
  url: https://github.com/ranaroussi
---

# yfinance

## Overview
Download market data from Yahoo!

## When to use
- You are working on a pypi project and need: Download market data from Yahoo!

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install yfinance
```

## Configuration and usage
See the upstream documentation at https://ranaroussi.github.io/yfinance; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.8.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists yfinance version 1.8.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/yfinance/json | 2026-12-12 |
| `ev-002` | Demand evidence: 15,781,467 PyPI downloads last month (pypistats.org); named in 2026 quant-finance library roundups (dataloopr.com). | pypistats.org/packages/yfinance | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
