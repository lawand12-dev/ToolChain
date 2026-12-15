---
schema_version: "2.0.0"
id: "tech:pyopengl"
record_revision: 3
kind: "library"
name: "PyOpenGL"
aliases: []
summary: PyOpenGL is the cross-platform Python binding to OpenGL and related APIs, built on ctypes with an optional compiled dispatch layer.
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {pypi_package: "PyOpenGL", github_repo: "mcfletch/pyopengl"}
links:
  official_site: "https://mcfletch.github.io/pyopengl/documentation/index.html"
  documentation: "https://github.com/mcfletch/pyopengl/blob/HEAD/readme.rst"
  repository: "https://github.com/mcfletch/pyopengl"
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
  note: "Listed on the PyPI registry at version 3.1.10 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.1.10", lts: null, tracked_majors: [{major: "2", status: "unknown", released_at: null}, {major: "3", status: "current", released_at: "2010-02-25"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Standard OpenGL bindings for Python."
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
    evidence_ids: ["ev-006"]
  - target_id: "tech:pyglet"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "PyOpenGL provides Python bindings to OpenGL, while pyglet provides a cross-platform windowing and OpenGL library for Python."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:pytest"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "PyOpenGL's test extra includes pytest for running its test suite."
    status: "verified"
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official mcfletch/pyopengl license.txt file is the license text for PyOpenGL (BSD License).", source_url: "https://github.com/mcfletch/pyopengl/blob/HEAD/license.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official mcfletch/pyopengl release 3.1.10 confirms version 3.1.10 of PyOpenGL.", source_url: "https://github.com/mcfletch/pyopengl/releases/tag/3.1.10", source_tier: "tier1_official_primary", version_scope: "3.1.10", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at HEAD declares PyOpenGL: Standard OpenGL bindings for Python.", source_url: "https://github.com/mcfletch/pyopengl/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mcfletch/pyopengl release 3.1.10 is part of the published release history for PyOpenGL."
    source_url: "https://github.com/mcfletch/pyopengl/releases/tag/3.1.10"
    source_tier: "tier1_official_primary"
    version_scope: "3.1.10"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official GitHub repository mcfletch/pyopengl is the upstream source repository for PyOpenGL."
    source_url: "https://github.com/mcfletch/pyopengl"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml at HEAD declares PyOpenGL as standard OpenGL bindings for Python."
    source_url: "https://github.com/mcfletch/pyopengl/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://mcfletch.github.io/pyopengl/documentation/index.html). Official docs: ''PyOpenGL is the cross-platform Python binding to OpenGL and related APIs. The binding is built on ctypes, wit…'
    source_url: https://mcfletch.github.io/pyopengl/documentation/index.html
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "PyOpenGL"
  install_command: "pip install PyOpenGL"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: mcfletch
  type: unknown
  url: https://github.com/mcfletch
---

# PyOpenGL

## Overview
Standard OpenGL bindings for Python.

## When to use
- You are working on a pypi project and need: Standard OpenGL bindings for Python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install PyOpenGL
```

## Configuration and usage
See the upstream documentation at https://mcfletch.github.io/pyopengl/documentation/index.html; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.10 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists PyOpenGL version 3.1.10 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/PyOpenGL/json | 2026-12-12 |
| `ev-002` | Demand evidence: 8,825,355 PyPI downloads last month (pypistats.org); game-dev territory surfaced via Context.dev web-search (pyglet/moderngl PyPI pages). | pypistats.org/packages/pyopengl | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
