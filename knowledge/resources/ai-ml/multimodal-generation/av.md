---
schema_version: "2.0.0"
id: "tech:av"
record_revision: 2
kind: "library"
name: "av"
aliases: []
summary: "Pythonic bindings for FFmpeg's libraries."
primary_category: "ai-ml"
subcategory: "multimodal-generation"
tags: ["open-source"]
external_ids: {pypi_package: "av", github_repo: "PyAV-Org/PyAV"}
links:
  official_site: "https://pyav.basswood.io"
  documentation: null
  repository: "https://github.com/PyAV-Org/PyAV"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 19.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "19.1.0", lts: null, tracked_majors: [{"major": "19", "status": "current", "released_at": "2026-09-29"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pythonic bindings for FFmpeg's libraries."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ffmpeg
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:numpy
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pillow
    relation: integrates_with
    status: unknown
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists av version 19.1.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/av/json", "source_tier": "tier2_registry_advisory", "version_scope": "19.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 61,061,558 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/av", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (19) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/av/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms av module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/av/json","source_tier":"tier2_registry_advisory","version_scope":"19.1.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:av: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/PyAV-Org/PyAV).'
    source_url: https://github.com/PyAV-Org/PyAV
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:ffmpeg for tech:av: Official PyAV documentation homepage (clean Craft capture, https://pyav.basswood.io redirects to /docs/stable/) states: ''PyAV is a Pythonic binding for FFmpeg.'' and ''We aim to…'
    source_url: https://pyav.basswood.io/docs/stable/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:numpy for tech:av: Official PyAV documentation homepage (clean Craft capture) states: ''It exposes a few transformations of that data, and helps you get your data to/from other packages (e.g. NumPy and…'
    source_url: https://pyav.basswood.io/docs/stable/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:pillow for tech:av: Official PyAV documentation homepage (clean Craft capture) states: ''It exposes a few transformations of that data, and helps you get your data to/from other packages (e.g. NumPy…'
    source_url: https://pyav.basswood.io/docs/stable/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "av"
  install_command: "pip install av"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: PyAV-Org
  type: company
  url: https://github.com/PyAV-Org
---

# av

## Overview
Pythonic bindings for FFmpeg's libraries.

## When to use
- You are working on a pypi project and need: Pythonic bindings for FFmpeg's libraries.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install av
```

## Configuration and usage
See the upstream documentation at https://pyav.basswood.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 19.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists av version 19.1.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/av/json | 2026-12-12 |
| `ev-002` | Demand evidence: 61,061,558 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/av | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
