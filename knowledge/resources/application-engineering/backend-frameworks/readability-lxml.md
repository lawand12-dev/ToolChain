---
schema_version: "2.0.0"
id: "tech:readability-lxml"
record_revision: 2
kind: "library"
name: "readability-lxml"
aliases: []
summary: "Fast html to text parser (article readability tool) with python 3 support."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "readability-lxml"}
links:
  official_site: null
  documentation: null
  repository: null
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
  note: "Listed on the PyPI registry at version 0.9 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.9", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2011-06-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fast html to text parser (article readability tool) with python 3 support."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:chardet
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:lxml
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists readability-lxml version 0.9 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/readability-lxml/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.9", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,777,421 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai).", "source_url": "https://pypistats.org/packages/readability-lxml", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms readability-lxml module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/readability-lxml/json","source_tier":"tier2_registry_advisory","version_scope":"0.9","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:readability-lxml: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/readability-lxml/json).'
    source_url: https://pypi.org/pypi/readability-lxml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:chardet for tech:readability-lxml: PyPI requires_dist of readability-lxml@0.9: chardet<6.0.0,>=5.2.0 (source: https://pypi.org/pypi/readability-lxml/json).'
    source_url: https://pypi.org/pypi/readability-lxml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lxml for tech:readability-lxml: PyPI requires_dist of readability-lxml@0.9: lxml[html-clean]<7,>=5.4 (source: https://pypi.org/pypi/readability-lxml/json).'
    source_url: https://pypi.org/pypi/readability-lxml/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "readability-lxml"
  install_command: "pip install readability-lxml"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Yuri Baburov
  type: unknown
---

# readability-lxml

## Overview
Fast html to text parser (article readability tool) with python 3 support.

## When to use
- You are working on a pypi project and need: Fast html to text parser (article readability tool) with python 3 support.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install readability-lxml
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
- Latest stable recorded at creation: 0.9 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists readability-lxml version 0.9 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/readability-lxml/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,777,421 PyPI downloads last month (pypistats.org); named in 2026 web-scraping library roundups (pythonguides.com, webscraping.ai). | pypistats.org/packages/readability-lxml | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
