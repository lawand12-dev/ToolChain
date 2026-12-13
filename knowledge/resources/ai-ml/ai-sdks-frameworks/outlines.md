---
schema_version: "2.0.0"
id: "tech:outlines"
record_revision: 2
kind: "library"
name: "outlines"
aliases: []
summary: "Probabilistic Generative Model Programming."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["python"]
external_ids: {pypi_package: "outlines", github_repo: "dottxt-ai/outlines"}
links:
  official_site: "https://dottxt-ai.github.io/outlines/"
  documentation: null
  repository: "https://github.com/dottxt-ai/outlines"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo About/Resources states Apache-2.0 license; About also mentions enterprise-grade libraries can be licensed (no price in highlights)."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.3.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.3.3", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-05-25"}, {major: "1", status: "current", released_at: "2025-06-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Probabilistic Generative Model Programming."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists outlines version 1.3.3 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/outlines/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.3.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,256,445 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev).", "source_url": "https://pypistats.org/packages/outlines", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies Apache-2.0 terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/dottxt-ai/outlines/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo About/Resources states Apache-2.0 license; About also mentions enterprise-grade libraries can be licensed (no price in highlights). (accessed 2026-12-12).", "source_url": "https://github.com/dottxt-ai/outlines", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms outlines module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/outlines/json","source_tier":"tier2_registry_advisory","version_scope":"1.3.3","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:outlines: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/outlines/json).'
    source_url: https://pypi.org/pypi/outlines/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "outlines"
  install_command: "pip install outlines"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Outlines Developers
  type: unknown
---

# outlines

## Overview
Probabilistic Generative Model Programming.

## When to use
- You are working on a pypi project and need: Probabilistic Generative Model Programming.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install outlines
```

## Configuration and usage
See the upstream documentation at https://dottxt-ai.github.io/outlines/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.3.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists outlines version 1.3.3 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/outlines/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,256,445 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev). | pypistats.org/packages/outlines | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
