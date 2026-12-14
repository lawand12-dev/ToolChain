---
schema_version: "2.0.0"
id: "tech:cssselect2"
record_revision: 2
kind: "library"
name: "cssselect2"
aliases: []
summary: cssselect2 is a straightforward implementation of CSS4 selectors for markup documents that can be read by ElementTree-like parsers including lxml and html5lib.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "cssselect2", github_repo: "Kozea/cssselect2"}
links:
  official_site: "https://doc.courtbouillon.org/cssselect2/"
  documentation: null
  repository: "https://github.com/Kozea/cssselect2"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.10.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.10.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2017-07-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: CSS selectors for Python ElementTree."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:tinycss2
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ruff
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists cssselect2 version 0.10.1 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/cssselect2/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.10.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 63,448,229 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/cssselect2", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms cssselect2 module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/cssselect2/json","source_tier":"tier2_registry_advisory","version_scope":"0.10.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cssselect2: versions.tracked_majors (source: https://pypi.org/pypi/cssselect2/json).'
    source_url: https://pypi.org/pypi/cssselect2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cssselect2: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/Kozea/cssselect2).'
    source_url: https://github.com/Kozea/cssselect2
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:tinycss2 for tech:cssselect2: PyPI requires_dist of cssselect2@0.10.1: tinycss2 (source: https://pypi.org/pypi/cssselect2/json).'
    source_url: https://pypi.org/pypi/cssselect2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:cssselect2: PyPI requires_dist of cssselect2@0.10.1: sphinx; extra == "doc" (source: https://pypi.org/pypi/cssselect2/json).'
    source_url: https://pypi.org/pypi/cssselect2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:cssselect2: PyPI requires_dist of cssselect2@0.10.1: pytest; extra == "test" (source: https://pypi.org/pypi/cssselect2/json).'
    source_url: https://pypi.org/pypi/cssselect2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:ruff for tech:cssselect2: PyPI requires_dist of cssselect2@0.10.1: ruff; extra == "test" (source: https://pypi.org/pypi/cssselect2/json).'
    source_url: https://pypi.org/pypi/cssselect2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Kozea/cssselect2). README.rst: ''cssselect2 is a straightforward implementation of CSS4 Selectors for markup documents (HTML, XML, etc.) that can be read by ElementTree-l…'
    source_url: https://github.com/Kozea/cssselect2
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cssselect2"
  install_command: "pip install cssselect2"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Kozea
  type: company
  url: https://github.com/Kozea
---

# cssselect2

## Overview
CSS selectors for Python ElementTree.

## When to use
- You are working on a pypi project and need: CSS selectors for Python ElementTree.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cssselect2
```

## Configuration and usage
See the upstream documentation at https://doc.courtbouillon.org/cssselect2/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.10.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cssselect2 version 0.10.1 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/cssselect2/json | 2026-12-12 |
| `ev-002` | Demand evidence: 63,448,229 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/cssselect2 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
