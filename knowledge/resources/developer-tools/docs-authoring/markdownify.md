---
schema_version: "2.0.0"
id: "tech:markdownify"
record_revision: 3
kind: "library"
name: "markdownify"
aliases: []
summary: markdownify is a Python package that converts HTML to Markdown, for example via `from markdownify import markdownify as md`.
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "markdownify", github_repo: "matthewwithanm/python-markdownify"}
links:
  official_site: null
  documentation: "https://github.com/matthewwithanm/python-markdownify/blob/HEAD/README.rst"
  repository: "https://github.com/matthewwithanm/python-markdownify"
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
  note: "Listed on the PyPI registry at version 1.2.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.2.4", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2013-07-31"}, {major: "1", status: "current", released_at: "2025-02-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Convert HTML to markdown."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:turndown"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both convert HTML to Markdown, while markdownify is a Python library built on BeautifulSoup and Turndown runs in JavaScript."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "markdownify runs in Python applications that convert HTML to Markdown."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-markdownify LICENSE file states MIT License terms for markdownify.", source_url: "https://raw.githubusercontent.com/matthewwithanm/python-markdownify/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.2.4", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official markdownify README.rst usage section shows converting HTML to Markdown with the markdownify function.", source_url: "https://github.com/matthewwithanm/python-markdownify/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official markdownify pyproject.toml defines markdownify version 1.2.4.", source_url: "https://raw.githubusercontent.com/matthewwithanm/python-markdownify/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "1.2.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official matthewwithanm/python-markdownify releases page publishes the project versioned release history."
    source_url: "https://github.com/matthewwithanm/python-markdownify/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official matthewwithanm/python-markdownify repository publishes the markdownify source code."
    source_url: "https://github.com/matthewwithanm/python-markdownify"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official markdownify pyproject.toml lists beautifulsoup4>=4.9,<5 among its dependencies."
    source_url: "https://raw.githubusercontent.com/matthewwithanm/python-markdownify/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.2.4"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/matthewwithanm/python-markdownify). README.rst Usage: ''Convert some HTML to Markdown:'' with example ''from markdownify import markdownify as md''.'
    source_url: https://github.com/matthewwithanm/python-markdownify
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: "ev-008"
    claim: "Official mixmark-io/turndown repository publishes the Turndown HTML to Markdown converter source code."
    source_url: "https://github.com/mixmark-io/turndown"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Python website is the home of the Python programming language."
    source_url: "https://www.python.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "markdownify"
  install_command: "pip install markdownify"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: matthewwithanm
  type: unknown
  url: https://github.com/matthewwithanm
---

# markdownify

## Overview
Convert HTML to markdown.

## When to use
- You are working on a pypi project and need: Convert HTML to markdown.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install markdownify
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
| `ev-001` | PyPI registry lists markdownify version 1.2.4 under license MIT (accessed 2026-12-12). | pypi.org/pypi/markdownify/json | 2026-12-12 |
| `ev-002` | Demand evidence: 69,505,220 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/markdownify | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
