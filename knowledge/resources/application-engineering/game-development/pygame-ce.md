---
schema_version: "2.0.0"
id: "tech:pygame-ce"
record_revision: 3
kind: "library"
name: "pygame-ce"
aliases: []
summary: pygame - Community Edition is a free open-source Python library for multimedia applications (like games), built on top of the SDL library.
primary_category: "application-engineering"
subcategory: "game-development"
tags: ["open-source"]
external_ids: {pypi_package: "pygame-ce", github_repo: "pygame-community/pygame-ce"}
links:
  official_site: "https://pyga.me/docs"
  documentation: https://pyga.me
  repository: "https://github.com/pygame-community/pygame-ce"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "GNU Library or Lesser General Public License (LGPL)", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "GNU Library or Lesser General Public License (LGPL) licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 2.5.8 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.5.8", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2023-02-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python Game Development."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept GNU Library or Lesser General Public License (LGPL) terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pygame
    relation: alternative_to
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "pygame-ce is a Python multimedia library installed from PyPI."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:pyglet"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "pygame-ce and pyglet are both Python libraries for multimedia and game development; pygame-ce is a pygame fork built on SDL."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pygame-ce docs/LGPL.txt file states GNU Lesser General Public License version 2.1 terms for pygame-ce.", source_url: "https://raw.githubusercontent.com/pygame-community/pygame-ce/HEAD/docs/LGPL.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pygame-community/pygame-ce release 2.5.8 confirms pygame-ce version 2.5.8.", source_url: "https://github.com/pygame-community/pygame-ce/releases/tag/2.5.8", source_tier: "tier1_official_primary", version_scope: "2.5.8", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pygame-community/pygame-ce repository presents pygame-ce: a free open-source Python library for multimedia applications built on SDL.", source_url: "https://github.com/pygame-community/pygame-ce", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pygame-ce documentation describes a free open-source Python library for multimedia applications built on SDL."
    source_url: "https://pyga.me/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pygame-community/pygame-ce repository is the canonical source repository for pygame-ce."
    source_url: "https://github.com/pygame-community/pygame-ce"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pygame-ce README describes pygame-ce as a fork of the upstream pygame project by its former core developers."
    source_url: "https://raw.githubusercontent.com/pygame-community/pygame-ce/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://pyga.me/). Official pygame-ce site: ''pygame - Community Edition is a free open-source Python library for multimedia applications (like games). Built on top of the excellent SDL lib…'
    source_url: https://pyga.me/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pygame-ce"
  install_command: "pip install pygame-ce"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: A community project
  type: unknown
---

# pygame-ce

## Overview
Python Game Development.

## When to use
- You are working on a pypi project and need: Python Game Development.

## When to avoid
- Your license policy cannot accept GNU Library or Lesser General Public License (LGPL) terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pygame-ce
```

## Configuration and usage
See the upstream documentation at https://pyga.me/docs; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2.5.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pygame-ce version 2.5.8 under license GNU Library or Lesser General Public License (LGPL) (accessed 2026-12-12). | pypi.org/pypi/pygame-ce/json | 2026-12-12 |
| `ev-002` | Demand evidence: 881,609 PyPI downloads last month (pypistats.org); game-dev territory surfaced via Context.dev web-search (pyglet/moderngl PyPI pages). | pypistats.org/packages/pygame-ce | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
