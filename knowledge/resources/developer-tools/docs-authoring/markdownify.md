---
schema_version: "2.0.0"
id: "tech:markdownify"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists markdownify version 1.2.4 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/markdownify/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.2.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 69,505,220 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/markdownify", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms markdownify module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/markdownify/json","source_tier":"tier2_registry_advisory","version_scope":"1.2.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:markdownify: versions.tracked_majors (source: https://pypi.org/pypi/markdownify/json).'
    source_url: https://pypi.org/pypi/markdownify/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:markdownify: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/matthewwithanm/python-markdownify).'
    source_url: https://github.com/matthewwithanm/python-markdownify
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:beautifulsoup4 for tech:markdownify: PyPI requires_dist of markdownify@1.2.4: beautifulsoup4<5,>=4.9 (source: https://pypi.org/pypi/markdownify/json).'
    source_url: https://pypi.org/pypi/markdownify/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/matthewwithanm/python-markdownify). README.rst Usage: ''Convert some HTML to Markdown:'' with example ''from markdownify import markdownify as md''.'
    source_url: https://github.com/matthewwithanm/python-markdownify
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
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
