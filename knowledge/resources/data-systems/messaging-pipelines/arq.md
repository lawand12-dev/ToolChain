---
schema_version: "2.0.0"
id: "tech:arq"
record_revision: 2
kind: "library"
name: "arq"
aliases: []
summary: "Job queues in python with asyncio and redis."
primary_category: "data-systems"
subcategory: "messaging-pipelines"
tags: ["open-source"]
external_ids: {pypi_package: "arq", github_repo: "python-arq/arq"}
links:
  official_site: "https://arq-docs.helpmanual.io"
  documentation: null
  repository: "https://github.com/python-arq/arq"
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
  note: "Listed on the PyPI registry at version 0.28.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.28.0", lts: null, tracked_majors: [{"major": "0", "status": "current", "released_at": "2016-07-30"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Job queues in python with asyncio and redis."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:watchfiles
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists arq version 0.28.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/arq/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.28.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 6,590,795 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list).", "source_url": "https://pypistats.org/packages/arq", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "Tracked majors (0) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/arq/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms arq module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/arq/json","source_tier":"tier2_registry_advisory","version_scope":"0.28.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:arq: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/python-arq/arq).'
    source_url: https://github.com/python-arq/arq
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:arq: PyPI requires_dist of arq@0.28.0: click>=8.0 (source: https://pypi.org/pypi/arq/json).'
    source_url: https://pypi.org/pypi/arq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:watchfiles for tech:arq: PyPI requires_dist of arq@0.28.0: watchfiles>=0.16; extra == "watch" (source: https://pypi.org/pypi/arq/json).'
    source_url: https://pypi.org/pypi/arq/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "arq"
  install_command: "pip install arq"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: python-arq
  type: company
  url: https://github.com/python-arq
---

# arq

## Overview
Job queues in python with asyncio and redis.

## When to use
- You are working on a pypi project and need: Job queues in python with asyncio and redis.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install arq
```

## Configuration and usage
See the upstream documentation at https://arq-docs.helpmanual.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.28.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists arq version 0.28.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/arq/json | 2026-12-12 |
| `ev-002` | Demand evidence: 6,590,795 PyPI downloads last month (pypistats.org); workflow territory surfaced via Context.dev web-search (docs.composio.dev providers list). | pypistats.org/packages/arq | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
