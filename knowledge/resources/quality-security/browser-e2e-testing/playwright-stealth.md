---
schema_version: "2.0.0"
id: "tech:playwright-stealth"
record_revision: 3
kind: "library"
name: "playwright-stealth"
aliases: []
summary: playwright_stealth is a fork of a port of puppeteer-extra-plugin-stealth with improvements, added features and a cleaned-up API surface, described as a proof-of-concept starting point.
primary_category: "quality-security"
subcategory: "browser-e2e-testing"
tags: ["open-source"]
external_ids: {pypi_package: "playwright-stealth", github_repo: "Mattwmaster58/playwright_stealth"}
links:
  official_site: null
  documentation: "https://github.com/Mattwmaster58/playwright_stealth/blob/HEAD/README.md"
  repository: "https://github.com/Mattwmaster58/playwright_stealth"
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
  note: "Listed on the PyPI registry at version 2.0.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"2.0.3","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2020-12-22"},{"major":"2","status":"current","released_at":"2025-06-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Make your playwright instance stealthy."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:playwright
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "playwright-stealth patches Playwright Python page objects."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:puppeteer"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "playwright-stealth adds stealth evasions to Playwright browser automation."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the playwright-stealth repository states MIT terms.", source_url: "https://github.com/Mattwmaster58/playwright_stealth/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official playwright-stealth repository README describes playwright-stealth and its usage.", source_url: "https://github.com/Mattwmaster58/playwright_stealth/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml manifest in the playwright-stealth repository declares the playwright-stealth package.", source_url: "https://github.com/Mattwmaster58/playwright_stealth/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Mattwmaster58/playwright_stealth release 2.0.3 confirms playwright-stealth version 2.0.3 published."
    source_url: "https://github.com/Mattwmaster58/playwright_stealth/releases/tag/2.0.3"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.3"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official playwright-stealth documentation describes using playwright-stealth."
    source_url: "https://github.com/Mattwmaster58/playwright_stealth/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Mattwmaster58/playwright_stealth releases page lists published playwright-stealth releases."
    source_url: "https://github.com/Mattwmaster58/playwright_stealth/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Mattwmaster58/playwright_stealth). README: ''Fork of AtuboDad''s port of puppeteer-extra-plugin-stealth, with some improvements.'' and ''Consider this a proof-of-concept sta…'
    source_url: https://github.com/Mattwmaster58/playwright_stealth
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "playwright-stealth"
  install_command: "pip install playwright-stealth"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Mattwmaster58
  type: unknown
---

# playwright-stealth

## Overview
Make your playwright instance stealthy.

## When to use
- You are working on a pypi project and need: Make your playwright instance stealthy.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install playwright-stealth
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
- Latest stable recorded at creation: 2.0.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists playwright-stealth version 2.0.3 under license MIT (accessed 2026-12-12). | pypi.org/pypi/playwright-stealth/json | 2026-12-12 |
| `ev-002` | Demand evidence: 3,291,353 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai). | pypistats.org/packages/playwright-stealth | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
