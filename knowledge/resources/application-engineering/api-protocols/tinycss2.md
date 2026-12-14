---
schema_version: "2.0.0"
id: "tech:tinycss2"
record_revision: 2
kind: "library"
name: "tinycss2"
aliases: []
summary: 'tinycss2 is a low-level CSS parser and generator written in Python: it parses strings into token and block objects and generates CSS strings from them, based on CSS Syntax Level 3.'
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "tinycss2", github_repo: "Kozea/tinycss2"}
links:
  official_site: "https://doc.courtbouillon.org/tinycss2/"
  documentation: null
  repository: "https://github.com/Kozea/tinycss2"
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
  note: "Listed on the PyPI registry at version 1.5.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.5.1","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-08-31"},{"major":"1","status":"current","released_at":"2019-03-04"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A tiny CSS parser."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists tinycss2 version 1.5.1 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/tinycss2/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.5.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 127,473,361 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/tinycss2", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms tinycss2 module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/tinycss2/json","source_tier":"tier2_registry_advisory","version_scope":"1.5.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tinycss2: versions.tracked_majors (source: https://pypi.org/pypi/tinycss2/json).'
    source_url: https://pypi.org/pypi/tinycss2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:tinycss2: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/Kozea/tinycss2).'
    source_url: https://github.com/Kozea/tinycss2
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/tinycss2/json). pypi releases: major 0 last published 2017-10-02; major 1 first published 2019-03-04; zero publishes since'
    source_url: https://pypi.org/pypi/tinycss2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:tinycss2: README: ''tinycss2 is a low-level CSS parser and generator written in Python: it can parse strings, return objects representing tokens and blocks, and generate CSS strings…'
    source_url: https://raw.githubusercontent.com/Kozea/tinycss2/HEAD/README.rst
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/Kozea/tinycss2). README.rst: ''tinycss2 is a low-level CSS parser and generator written in Python: it can parse strings, return objects representing tokens and blocks, an…'
    source_url: https://github.com/Kozea/tinycss2
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "tinycss2"
  install_command: "pip install tinycss2"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Kozea
  type: company
  url: https://github.com/Kozea
---

# tinycss2

## Overview
A tiny CSS parser.

## When to use
- You are working on a pypi project and need: A tiny CSS parser.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install tinycss2
```

## Configuration and usage
See the upstream documentation at https://doc.courtbouillon.org/tinycss2/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.5.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists tinycss2 version 1.5.1 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/tinycss2/json | 2026-12-12 |
| `ev-002` | Demand evidence: 127,473,361 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/tinycss2 | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
