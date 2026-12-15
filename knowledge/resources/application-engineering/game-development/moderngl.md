---
schema_version: "2.0.0"
id: "tech:moderngl"
record_revision: 3
kind: "library"
name: "moderngl"
aliases: []
summary: "ModernGL: High performance rendering for Python 3."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {pypi_package: "moderngl", github_repo: "moderngl/moderngl"}
links:
  official_site: "https://moderngl.readthedocs.io/"
  documentation: https://moderngl.readthedocs.io/en/latest/
  repository: "https://github.com/moderngl/moderngl"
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
  note: "Listed on the PyPI registry at version 5.13.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.13.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-05-27"},{"major":"2","status":"eol","released_at":"2016-06-21","snapshot_path":"knowledge/versions/tech-moderngl/2.md","migration_url":"https://pypi.org/pypi/moderngl/json"},{"major":"3","status":"eol","released_at":"2017-03-26","snapshot_path":"knowledge/versions/tech-moderngl/3.md","migration_url":"https://pypi.org/pypi/moderngl/json"},{"major":"4","status":"eol","released_at":"2017-05-20","snapshot_path":"knowledge/versions/tech-moderngl/4.md","migration_url":"https://pypi.org/pypi/moderngl/json"},{"major":"5","status":"current","released_at":"2018-02-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: ModernGL: High performance rendering for Python 3."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:numpy
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ModernGL is a modern OpenGL binding for Python, per its README."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:pyopengl"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "ModernGL and PyOpenGL are both Python OpenGL bindings; ModernGL removes boilerplate and checks calls up front while PyOpenGL wraps OpenGL via ctypes."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official moderngl/moderngl release 5.13.0 confirms latest stable version 5.13.0.", source_url: "https://github.com/moderngl/moderngl/releases/tag/5.13.0", source_tier: "tier1_official_primary", version_scope: "5.13.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official moderngl/moderngl LICENSE states MIT License terms.", source_url: "https://raw.githubusercontent.com/moderngl/moderngl/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official setup.py at HEAD lists package moderngl with description Modern OpenGL binding for Python and license MIT.", source_url: "https://raw.githubusercontent.com/moderngl/moderngl/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official moderngl/moderngl repository contains the moderngl source code."
    source_url: "https://github.com/moderngl/moderngl"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official moderngl/moderngl releases page publishes the 5.x release history."
    source_url: "https://github.com/moderngl/moderngl/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official moderngl README describes ModernGL as a modern OpenGL binding for Python and includes an Easy to use with NumPy section."
    source_url: "https://raw.githubusercontent.com/moderngl/moderngl/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official documentation for moderngl is published at https://moderngl.readthedocs.io/."
    source_url: "https://moderngl.readthedocs.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "moderngl"
  install_command: "pip install moderngl"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Szabolcs Dombi
  type: unknown
---

# moderngl

## Overview
ModernGL: High performance rendering for Python 3.

## When to use
- You are working on a pypi project and need: ModernGL: High performance rendering for Python 3.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install moderngl
```

## Configuration and usage
See the upstream documentation at https://moderngl.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.13.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists moderngl version 5.13.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/moderngl/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,261,553 PyPI downloads last month (pypistats.org); game-dev territory surfaced via Context.dev web-search (pyglet/moderngl PyPI pages). | pypistats.org/packages/moderngl | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
