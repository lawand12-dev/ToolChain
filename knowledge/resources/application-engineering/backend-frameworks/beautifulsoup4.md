---
schema_version: "2.0.0"
id: "tech:beautifulsoup4"
record_revision: 2
kind: "library"
name: "Beautiful Soup"
aliases: []
summary: "Pull data out of HTML and XML pages with idiomatic Pythonic parsing trees."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {pypi_package: "beautifulsoup4"}
links:
  official_site: "https://www.crummy.com/software/BeautifulSoup/bs4/"
  documentation: https://www.crummy.com/software/BeautifulSoup/bs4/doc/
  repository: null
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
  note: "Listed on the PyPI registry at version 4.15.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "4.15.0", lts: null, tracked_majors: [{"major": "4", "status": "current", "released_at": "2013-10-02"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pull data out of HTML and XML pages with idiomatic Pythonic parsing trees."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:lxml", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Beautiful Soup documentation lists the lxml parser among its supported third-party parsers and documents installing lxml for XML parsing.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:soupsieve
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:chardet
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:lxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists beautifulsoup4 version 4.15.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/beautifulsoup4/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.15.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 338,833,890 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/beautifulsoup4", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:lxml documented: Beautiful Soup documentation lists the lxml parser among its supported third-party parsers and documents installing lxml for XML parsing.", "source_url": "https://www.crummy.com/software/BeautifulSoup/bs4/doc/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (4) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/beautifulsoup4/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms beautifulsoup4 module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/beautifulsoup4/json","source_tier":"tier2_registry_advisory","version_scope":"4.15.0","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:soupsieve for tech:beautifulsoup4: PyPI requires_dist of beautifulsoup4@4.15.0: soupsieve>=1.6.1 (source: https://pypi.org/pypi/beautifulsoup4/json).'
    source_url: https://pypi.org/pypi/beautifulsoup4/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:chardet for tech:beautifulsoup4: PyPI requires_dist of beautifulsoup4@4.15.0: chardet; extra == "chardet" (source: https://pypi.org/pypi/beautifulsoup4/json).'
    source_url: https://pypi.org/pypi/beautifulsoup4/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:lxml for tech:beautifulsoup4: PyPI requires_dist of beautifulsoup4@4.15.0: lxml; extra == "lxml" (source: https://pypi.org/pypi/beautifulsoup4/json).'
    source_url: https://pypi.org/pypi/beautifulsoup4/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:beautifulsoup4: links.documentation (source: https://www.crummy.com/software/BeautifulSoup/bs4/doc/).'
    source_url: https://www.crummy.com/software/BeautifulSoup/bs4/doc/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: registry draft applied to tech:beautifulsoup4: maintainer.name, maintainer.type, maintainer.url (source: https://www.crummy.com/software/BeautifulSoup/bs4/).'
    source_url: https://www.crummy.com/software/BeautifulSoup/bs4/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "beautifulsoup4"
  install_command: "pip install beautifulsoup4"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Leonard Richardson
  type: individual
  url: https://www.crummy.com/self/
---

# Beautiful Soup

## Overview
Pull data out of HTML and XML pages with idiomatic Pythonic parsing trees.

## When to use
- You are working on a pypi project and need: Pull data out of HTML and XML pages with idiomatic Pythonic parsing trees.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install beautifulsoup4
```

## Configuration and usage
See the upstream documentation at https://www.crummy.com/software/BeautifulSoup/bs4/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.15.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists beautifulsoup4 version 4.15.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/beautifulsoup4/json | 2026-12-12 |
| `ev-002` | Demand evidence: 338,833,890 PyPI downloads last month (pypistats.org). | pypistats.org/packages/beautifulsoup4 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
