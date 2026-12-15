---
schema_version: "2.0.0"
id: "tech:python-multipart"
record_revision: 3
kind: "library"
name: "python-multipart"
aliases: []
summary: "Streaming multipart parser for form uploads in Python web applications."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: [open-source]
external_ids: {pypi_package: "python-multipart", github_repo: "Kludex/python-multipart"}
links:
  official_site: "https://kludex.github.io/python-multipart/"
  documentation: https://multipart.fastapiexpert.com/
  repository: "https://github.com/Kludex/python-multipart"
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
  note: "Listed on the PyPI registry at version 0.0.34 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.0.34", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2013-03-26"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Streaming multipart parser for form uploads in Python web applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:starlette
    relation: works_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:fastapi
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "python-multipart is a Python library for parsing multipart form data in web applications."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:fastify-multipart"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "python-multipart parses multipart form data in Python web applications, while fastify-multipart parses multipart requests for Fastify in Node.js."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Kludex/python-multipart LICENSE.txt file states the Apache-2.0 license terms for python-multipart.", source_url: "https://raw.githubusercontent.com/Kludex/python-multipart/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Kludex/python-multipart README presents the python-multipart project.", source_url: "https://raw.githubusercontent.com/Kludex/python-multipart/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Kludex/python-multipart release 0.0.34 confirms python-multipart version 0.0.34.", source_url: "https://github.com/Kludex/python-multipart/releases/tag/0.0.34", source_tier: "tier1_official_primary", version_scope: "0.0.34", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Kludex/python-multipart releases page publishes the versioned release history for python-multipart."
    source_url: "https://github.com/Kludex/python-multipart/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Kludex/python-multipart repository contains the python-multipart source code and project files."
    source_url: "https://github.com/Kludex/python-multipart"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Kludex/python-multipart README states that Python-Multipart powers file uploads in Starlette and FastAPI."
    source_url: "https://raw.githubusercontent.com/Kludex/python-multipart/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Kludex/python-multipart README states that it powers file uploads in FastAPI."
    source_url: "https://raw.githubusercontent.com/Kludex/python-multipart/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official python/cpython repository presents Python."
    source_url: "https://github.com/python/cpython"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official fastify/fastify-multipart repository presents @fastify/multipart."
    source_url: "https://github.com/fastify/fastify-multipart"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "python-multipart"
  install_command: "pip install python-multipart"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Kludex
  type: unknown
  url: https://github.com/Kludex
---

# python-multipart

## Overview
Streaming multipart parser for form uploads in Python web applications.

## When to use
- You are working on a pypi project and need: Streaming multipart parser for form uploads in Python web applications.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install python-multipart
```

## Configuration and usage
See the upstream documentation at https://kludex.github.io/python-multipart/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.0.34 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists python-multipart version 0.0.34 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/python-multipart/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~526M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
