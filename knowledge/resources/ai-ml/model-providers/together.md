---
schema_version: "2.0.0"
id: "tech:together"
record_revision: 2
kind: "library"
name: "together"
aliases: []
summary: "The official Python library for the together API."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["open-source"]
external_ids: {pypi_package: "together", github_repo: "togethercomputer/together-py"}
links:
  official_site: "https://docs.together.ai/"
  documentation: null
  repository: "https://github.com/togethercomputer/together-py"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.7.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.7.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-04-05"}, {major: "1", status: "unknown", released_at: "2024-04-05"}, {major: "2", status: "unknown", released_at: "2026-02-04"}, {major: "3", status: "current", released_at: "2026-10-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: The official Python library for the together API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:anyio
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:cyclopts
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:distro
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:filelock
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:httpx
    relation: requires
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:pydantic
    relation: requires
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:rich
    relation: requires
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:tomli
    relation: requires
    status: verified
    evidence_ids: ["ev-013"]
  - target_id: tech:aiofiles
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-014"]
  - target_id: tech:aiohttp
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-015"]
  - target_id: tech:pyyaml
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-016"]
  - target_id: tech:questionary
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-017"]
  - target_id: tech:arrow
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-018"]
  - target_id: tech:websockets
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-019"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists together version 3.7.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/together/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.7.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 1,895,026 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev).", "source_url": "https://pypistats.org/packages/together", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms together module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/together/json","source_tier":"tier2_registry_advisory","version_scope":"3.7.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:together: versions.tracked_majors (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:together: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/togethercomputer/together-py).'
    source_url: https://github.com/togethercomputer/together-py
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:anyio for tech:together: PyPI requires_dist of together@3.7.0: anyio<5,>=3.5.0 (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:cyclopts for tech:together: PyPI requires_dist of together@3.7.0: cyclopts<5,>=4.6.0 (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:distro for tech:together: PyPI requires_dist of together@3.7.0: distro<2,>=1.7.0 (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:together: PyPI requires_dist of together@3.7.0: filelock<4,>=3.13.1 (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:httpx for tech:together: PyPI requires_dist of together@3.7.0: httpx<1,>=0.23.0 (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:together: PyPI requires_dist of together@3.7.0: pydantic<3,>=1.9.0 (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:together: PyPI requires_dist of together@3.7.0: rich<15,>=14.2.0 (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:tomli for tech:together: PyPI requires_dist of together@3.7.0: tomli<3,>=2.0.0 (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-014
    claim: 'Staging draft evidence: relationship integrates_with tech:aiofiles for tech:together: PyPI extra "aiofiles" of together@3.7.0 optionally pulls in aiofiles>=25.0.0 (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-015
    claim: 'Staging draft evidence: relationship integrates_with tech:aiohttp for tech:together: PyPI extra "aiohttp" of together@3.7.0 optionally pulls in aiohttp (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-016
    claim: 'Staging draft evidence: relationship integrates_with tech:pyyaml for tech:together: PyPI extra "cli" of together@3.7.0 optionally pulls in pyyaml (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-017
    claim: 'Staging draft evidence: relationship integrates_with tech:questionary for tech:together: PyPI extra "cli" of together@3.7.0 optionally pulls in questionary<3,>=2.1.1 (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-018
    claim: 'Staging draft evidence: relationship integrates_with tech:arrow for tech:together: PyPI extra "pyarrow" of together@3.7.0 optionally pulls in pyarrow>=16.1.0 (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-019
    claim: 'Staging draft evidence: relationship integrates_with tech:websockets for tech:together: PyPI extra "realtime" of together@3.7.0 optionally pulls in websockets<16,>=13 (source: https://pypi.org/pypi/together/json).'
    source_url: https://pypi.org/pypi/together/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "together"
  install_command: "pip install together"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: togethercomputer
  type: company
  url: https://github.com/togethercomputer
---

# together

## Overview
The official Python library for the together API.

## When to use
- You are working on a pypi project and need: The official Python library for the together API.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install together
```

## Configuration and usage
See the upstream documentation at https://docs.together.ai/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.7.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists together version 3.7.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/together/json | 2026-12-12 |
| `ev-002` | Demand evidence: 1,895,026 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev). | pypistats.org/packages/together | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
