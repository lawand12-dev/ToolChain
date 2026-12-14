---
schema_version: "2.0.0"
id: "tech:httpx-sse"
record_revision: 2
kind: "library"
name: "httpx-sse"
aliases: []
summary: "Consume Server-Sent Event (SSE) messages with HTTPX."
primary_category: "application-engineering"
subcategory: "realtime-communication"
tags: ["python"]
external_ids: {pypi_package: "httpx-sse", github_repo: "florimondmanca/httpx-sse"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/florimondmanca/httpx-sse"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo License section states MIT; About/Resources states MIT license; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.4.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.4.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2023-02-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Consume Server-Sent Event (SSE) messages with HTTPX."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:httpx
    relation: works_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists httpx-sse version 0.4.3 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/httpx-sse/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.4.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 235,264,964 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/httpx-sse", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies MIT terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/florimondmanca/httpx-sse/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo License section states MIT; About/Resources states MIT license; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/florimondmanca/httpx-sse", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms httpx-sse module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/httpx-sse/json","source_tier":"tier2_registry_advisory","version_scope":"0.4.3","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:httpx-sse: versions.tracked_majors (source: https://pypi.org/pypi/httpx-sse/json).'
    source_url: https://pypi.org/pypi/httpx-sse/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:httpx-sse: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/florimondmanca/httpx-sse).'
    source_url: https://github.com/florimondmanca/httpx-sse
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:httpx for tech:httpx-sse: PyPI summary for httpx-sse: "Consume Server-Sent Event (SSE) messages with HTTPX." (source: https://pypi.org/pypi/httpx-sse/json).'
    source_url: https://pypi.org/pypi/httpx-sse/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "httpx-sse"
  install_command: "pip install httpx-sse"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: florimondmanca
  type: unknown
  url: https://github.com/florimondmanca
---

# httpx-sse

## Overview
Consume Server-Sent Event (SSE) messages with HTTPX.

## When to use
- You are working on a pypi project and need: Consume Server-Sent Event (SSE) messages with HTTPX.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install httpx-sse
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.4.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists httpx-sse version 0.4.3 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/httpx-sse/json | 2026-12-12 |
| `ev-002` | Demand evidence: 235,264,964 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/httpx-sse | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
