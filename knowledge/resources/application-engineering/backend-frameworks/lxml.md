---
schema_version: "2.0.0"
id: "tech:lxml"
record_revision: 3
kind: "library"
name: "lxml"
aliases: []
summary: "Powerful XML/HTML processing combining libxml2/libxslt with the ElementTree API."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {pypi_package: "lxml", github_repo: "lxml/lxml"}
links:
  official_site: "https://lxml.de/"
  documentation: "https://lxml.de/tutorial.html"
  repository: "https://github.com/lxml/lxml"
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
  note: "Listed on the PyPI registry at version 6.2.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "6.2.1", lts: null, tracked_majors: [{"major": "6", "status": "current", "released_at": "2025-06-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Powerful XML/HTML processing combining libxml2/libxslt with the ElementTree API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:beautifulsoup4", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "lxml documentation includes a BeautifulSoup parser section integrating lxml with Beautiful Soup parsing.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:python", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "lxml is a Python library for processing XML and HTML.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official lxml/lxml LICENSE.txt contains the license text for lxml.", source_url: "https://raw.githubusercontent.com/lxml/lxml/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official lxml/lxml release lxml-6.2.1 confirms latest stable lxml version 6.2.1.", source_url: "https://github.com/lxml/lxml/releases/tag/lxml-6.2.1", source_tier: "tier1_official_primary", version_scope: "6.2.1", observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:beautifulsoup4 documented: lxml documentation includes a BeautifulSoup parser section integrating lxml with Beautiful Soup parsing.", "source_url": "https://lxml.de/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official lxml/lxml release lxml-6.2.1 is a 6.x release of lxml used for tracked majors.", source_url: "https://github.com/lxml/lxml/releases/tag/lxml-6.2.1", source_tier: "tier1_official_primary", version_scope: "6.x", observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official lxml/lxml pyproject.toml test command imports lxml.etree, lxml.objectify, and lxml.html.", source_url: "https://raw.githubusercontent.com/lxml/lxml/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official lxml/lxml repository hosts the lxml source code."
    source_url: "https://github.com/lxml/lxml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official lxml/lxml setup.py declares a BeautifulSoup4 dependency in the htmlsoup extra for lxml."
    source_url: "https://raw.githubusercontent.com/lxml/lxml/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "lxml"
  install_command: "pip install lxml"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: lxml dev team
  type: unknown
---

# lxml

## Overview
Powerful XML/HTML processing combining libxml2/libxslt with the ElementTree API.

## When to use
- You are working on a pypi project and need: Powerful XML/HTML processing combining libxml2/libxslt with the ElementTree API.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install lxml
```

## Configuration and usage
See the upstream documentation at https://lxml.de/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.2.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists lxml version 6.2.1 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/lxml/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~438M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
