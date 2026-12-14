---
schema_version: "2.0.0"
id: "tech:moderngl"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists moderngl version 5.13.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/moderngl/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.13.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,261,553 PyPI downloads last month (pypistats.org); game-dev territory surfaced via Context.dev web-search (pyglet/moderngl PyPI pages).", "source_url": "https://pypistats.org/packages/moderngl", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms moderngl module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/moderngl/json","source_tier":"tier2_registry_advisory","version_scope":"5.13.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:moderngl: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/moderngl/json).'
    source_url: https://pypi.org/pypi/moderngl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:moderngl: links.documentation (source: https://github.com/moderngl/moderngl).'
    source_url: https://github.com/moderngl/moderngl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:numpy for tech:moderngl: README has a section "Easy to use with NumPy" showing moderngl buffers from NumPy arrays. (source: https://raw.githubusercontent.com/moderngl/moderngl/main/README.md).'
    source_url: https://raw.githubusercontent.com/moderngl/moderngl/main/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/moderngl/json). pypi releases: major 0 last published 2016-06-13; major 5 first published 2018-02-18; zero publishes since || pypi releases: major 2 l…'
    source_url: https://pypi.org/pypi/moderngl/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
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
