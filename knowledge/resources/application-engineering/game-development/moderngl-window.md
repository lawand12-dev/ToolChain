---
schema_version: "2.0.0"
id: "tech:moderngl-window"
record_revision: 2
kind: "library"
name: "moderngl-window"
aliases: []
summary: "A cross platform helper library for ModernGL making window creation and resource loading simple."
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {pypi_package: "moderngl-window", github_repo: "moderngl/moderngl"}
links:
  official_site: "https://moderngl-window.readthedocs.io"
  documentation: null
  repository: https://github.com/moderngl/moderngl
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
  note: "Listed on the PyPI registry at version 3.1.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.1.1", lts: null, tracked_majors: [{major: "1", status: "unknown", released_at: "2019-08-03"}, {major: "2", status: "unknown", released_at: "2019-11-10"}, {major: "3", status: "current", released_at: "2024-11-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A cross platform helper library for ModernGL making window creation and resource loading simple."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists moderngl-window version 3.1.1 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/moderngl-window/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.1.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 409,884 PyPI downloads last month (pypistats.org); game-dev territory surfaced via Context.dev web-search (pyglet/moderngl PyPI pages).", "source_url": "https://pypistats.org/packages/moderngl-window", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms moderngl-window module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/moderngl-window/json","source_tier":"tier2_registry_advisory","version_scope":"3.1.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:moderngl-window: links.repository (source: https://github.com/moderngl/moderngl).'
    source_url: https://github.com/moderngl/moderngl
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:moderngl-window: versions.tracked_majors (source: https://pypi.org/pypi/moderngl-window/json).'
    source_url: https://pypi.org/pypi/moderngl-window/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "moderngl-window"
  install_command: "pip install moderngl-window"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: moderngl
  type: company
  url: https://github.com/moderngl
---

# moderngl-window

## Overview
A cross platform helper library for ModernGL making window creation and resource loading simple.

## When to use
- You are working on a pypi project and need: A cross platform helper library for ModernGL making window creation and resource loading simple.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install moderngl-window
```

## Configuration and usage
See the upstream documentation at https://moderngl-window.readthedocs.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists moderngl-window version 3.1.1 under license MIT (accessed 2026-12-12). | pypi.org/pypi/moderngl-window/json | 2026-12-12 |
| `ev-002` | Demand evidence: 409,884 PyPI downloads last month (pypistats.org); game-dev territory surfaced via Context.dev web-search (pyglet/moderngl PyPI pages). | pypistats.org/packages/moderngl-window | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
