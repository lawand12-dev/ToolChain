---
schema_version: "2.0.0"
id: "tech:wsproto"
record_revision: 3
kind: "library"
name: "wsproto"
aliases: []
summary: "Pure-Python WebSocket protocol implementation."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "wsproto", github_repo: "python-hyper/wsproto"}
links:
  official_site: "https://python-hyper.org/"
  documentation: https://wsproto.readthedocs.io/
  repository: "https://github.com/python-hyper/wsproto"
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
  note: "Listed on the PyPI registry at version 1.3.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.3.2","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2016-08-24"},{"major":"1","status":"current","released_at":"2020-11-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pure-Python WebSocket protocol implementation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:h11
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:websockets"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "wsproto and websockets are both Python WebSocket libraries; wsproto is a pure state-machine protocol implementation while websockets provides client and server implementations."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "The wsproto pyproject.toml at tag 1.3.2 declares requires-python >=3.10."
    status: "verified"
    evidence_ids: ["ev-003"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official python-hyper/wsproto LICENSE file contains The MIT License text for wsproto.", source_url: "https://raw.githubusercontent.com/python-hyper/wsproto/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official python-hyper/wsproto release 1.3.2 is the wsproto 1.3.2 release recorded for this package.", source_url: "https://github.com/python-hyper/wsproto/releases/tag/1.3.2", source_tier: "tier1_official_primary", version_scope: "1.3.2", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pyproject.toml at tag 1.3.2 declares name wsproto, license MIT, requires-python >=3.10 and description Pure-Python WebSocket protocol implementation.", source_url: "https://raw.githubusercontent.com/python-hyper/wsproto/1.3.2/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "1.3.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pyproject.toml at tag 1.3.2 lists Benno Rice as an author and Thomas Kriechbaumer as a maintainer of wsproto."
    source_url: "https://raw.githubusercontent.com/python-hyper/wsproto/1.3.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.3.2"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official wsproto documentation is published at python-hyper.org/projects/wsproto."
    source_url: "https://python-hyper.org/projects/wsproto/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pyproject.toml at tag 1.3.2 lists h11>=0.16.0,<1 as a wsproto dependency."
    source_url: "https://raw.githubusercontent.com/python-hyper/wsproto/1.3.2/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "1.3.2"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official python-hyper/wsproto releases page lists the 1.x release history for this package."
    source_url: "https://github.com/python-hyper/wsproto/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official websockets documentation site hosts the documentation for the websockets Python WebSocket library."
    source_url: "https://websockets.readthedocs.io/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "wsproto"
  install_command: "pip install wsproto"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-hyper
  type: company
  url: https://github.com/python-hyper
---

# wsproto

## Overview
Pure-Python WebSocket protocol implementation.

## When to use
- You are working on a pypi project and need: Pure-Python WebSocket protocol implementation.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install wsproto
```

## Configuration and usage
See the upstream documentation at https://python-hyper.org/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.3.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists wsproto version 1.3.2 under license MIT (accessed 2026-12-12). | pypi.org/pypi/wsproto/json | 2026-12-12 |
| `ev-002` | Demand evidence: 74,078,515 PyPI downloads last month (pypistats.org); listed in Google Cloud preinstalled-libraries list (docs.cloud.google.com). | pypistats.org/packages/wsproto | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
