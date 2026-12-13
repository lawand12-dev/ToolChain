---
schema_version: "2.0.0"
id: "tech:crawlee"
record_revision: 1
kind: "framework"
name: "crawlee"
aliases: []
summary: "Crawlee for Python package."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "crawlee", github_repo: "apify/crawlee-python"}
links:
  official_site: "https://crawlee.dev/python/docs/quick-start"
  documentation: null
  repository: "https://github.com/apify/crawlee-python"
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
  note: "Listed on the PyPI registry at version 1.11.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.11.6", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2024-01-30"}, {major: "1", status: "current", released_at: "2025-09-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Crawlee for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists crawlee version 1.11.6 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/crawlee/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.11.6", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 856,538 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai).", "source_url": "https://pypistats.org/packages/crawlee", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:crawlee: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/crawlee/json).'
    source_url: https://pypi.org/pypi/crawlee/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: Apify Technologies s.r.o.
  type: unknown
---

# crawlee

## Overview
Crawlee for Python.

## When to use
- You are working on a pypi project and need: Crawlee for Python.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install crawlee
```

## Configuration and usage
See the upstream documentation at https://crawlee.dev/python/docs/quick-start; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.11.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists crawlee version 1.11.6 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/crawlee/json | 2026-12-12 |
| `ev-002` | Demand evidence: 856,538 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai). | pypistats.org/packages/crawlee | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
