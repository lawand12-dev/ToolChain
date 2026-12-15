---
schema_version: "2.0.0"
id: "tech:xmltodict"
record_revision: 3
kind: "library"
name: "xmltodict"
aliases: []
summary: "Makes working with XML feel like you are working with JSON."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "xmltodict", github_repo: "martinblech/xmltodict"}
links:
  official_site: null
  documentation: "https://github.com/martinblech/xmltodict/blob/HEAD/README.md"
  repository: "https://github.com/martinblech/xmltodict"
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
  note: "Listed on the PyPI registry at version 1.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.1.1", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2012-08-28"}, {major: "1", status: "current", released_at: "2025-09-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Makes working with XML feel like you are working with JSON."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:xml2js"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both convert XML to native objects, xmltodict in Python and xml2js in JavaScript."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
  - target_id: "tech:lxml"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "xmltodict makes XML feel like JSON in Python projects that also process XML with libraries such as lxml."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official xmltodict LICENSE file grants permission to use, copy, modify, and merge the software.", source_url: "https://raw.githubusercontent.com/martinblech/xmltodict/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official martinblech/xmltodict release v1.1.1 confirms xmltodict version 1.1.1.", source_url: "https://github.com/martinblech/xmltodict/releases/tag/v1.1.1", source_tier: "tier1_official_primary", version_scope: "1.1.1", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official xmltodict pyproject.toml at HEAD declares the xmltodict package.", source_url: "https://raw.githubusercontent.com/martinblech/xmltodict/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official martinblech/xmltodict repository publishes the xmltodict source code."
    source_url: "https://github.com/martinblech/xmltodict"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official xmltodict README.md describes xmltodict as a Python module that makes working with XML feel like working with JSON."
    source_url: "https://raw.githubusercontent.com/martinblech/xmltodict/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official xml2js repository describes xml2js as a simple XML to JavaScript object converter."
    source_url: "https://github.com/Leonidas-from-XIV/node-xml2js"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official lxml repository describes lxml as powerful XML and HTML processing combining libxml2 and libxslt with the ElementTree API."
    source_url: "https://github.com/lxml/lxml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "xmltodict"
  install_command: "pip install xmltodict"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Martin Blech
  type: unknown
---

# xmltodict

## Overview
Makes working with XML feel like you are working with JSON.

## When to use
- You are working on a pypi project and need: Makes working with XML feel like you are working with JSON.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install xmltodict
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
- Latest stable recorded at creation: 1.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists xmltodict version 1.1.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/xmltodict/json | 2026-12-12 |
| `ev-002` | Demand evidence: 121,132,492 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/xmltodict | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
