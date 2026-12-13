---
schema_version: "2.0.0"
id: "tech:mistralai"
record_revision: 2
kind: "library"
name: "mistralai"
aliases: []
summary: "Python Client SDK for the Mistral AI API."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["python"]
external_ids: {pypi_package: "mistralai", github_repo: "mistralai/client-python"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/mistralai/client-python"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Python client library repo states Apache-2.0 license for the SDK; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.11.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.11.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-12-09"}, {major: "1", status: "unknown", released_at: "2024-08-07"}, {major: "2", status: "unknown", released_at: "2026-03-10"}, {major: "3", status: "current", released_at: "2026-09-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python Client SDK for the Mistral AI API."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:python-dateutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:authlib
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:mcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:google-auth
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:websockets
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:msgpack
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:zstandard
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists mistralai version 3.11.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record.", "source_url": "https://pypi.org/pypi/mistralai/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.11.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 14,133,460 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev).", "source_url": "https://pypistats.org/packages/mistralai", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "LICENSE file text in the project repository identifies Apache-2.0 terms (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/mistralai/client-python/HEAD/LICENSE", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Python client library repo states Apache-2.0 license for the SDK; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/mistralai/client-python", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-005","claim":"PyPI registry confirms mistralai module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/mistralai/json","source_tier":"tier2_registry_advisory","version_scope":"3.11.0","observed_at":"2026-12-12"}
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:mistralai: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/mistralai/json).'
    source_url: https://pypi.org/pypi/mistralai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:mistralai: PyPI requires_dist of mistralai@3.11.0: pydantic>=2.11.2 (source: https://pypi.org/pypi/mistralai/json).'
    source_url: https://pypi.org/pypi/mistralai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:python-dateutil for tech:mistralai: PyPI requires_dist of mistralai@3.11.0: python-dateutil>=2.8.2 (source: https://pypi.org/pypi/mistralai/json).'
    source_url: https://pypi.org/pypi/mistralai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:authlib for tech:mistralai: PyPI requires_dist of mistralai@3.11.0: authlib<2.0,>=1.9.1; extra == "agents" (source: https://pypi.org/pypi/mistralai/json).'
    source_url: https://pypi.org/pypi/mistralai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:mcp for tech:mistralai: PyPI requires_dist of mistralai@3.11.0: mcp<3.0,>=2.2.0; extra == "agents" (source: https://pypi.org/pypi/mistralai/json).'
    source_url: https://pypi.org/pypi/mistralai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:google-auth for tech:mistralai: PyPI requires_dist of mistralai@3.11.0: google-auth>=2.27.0; extra == "gcp" (source: https://pypi.org/pypi/mistralai/json).'
    source_url: https://pypi.org/pypi/mistralai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:mistralai: PyPI requires_dist of mistralai@3.11.0: requests>=2.32.3; extra == "gcp" (source: https://pypi.org/pypi/mistralai/json).'
    source_url: https://pypi.org/pypi/mistralai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:websockets for tech:mistralai: PyPI requires_dist of mistralai@3.11.0: websockets>=13.0; extra == "realtime" (source: https://pypi.org/pypi/mistralai/json).'
    source_url: https://pypi.org/pypi/mistralai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:mistralai: PyPI requires_dist of mistralai@3.11.0: numpy<3,>=1.26; extra == "voice-agents" (source: https://pypi.org/pypi/mistralai/json).'
    source_url: https://pypi.org/pypi/mistralai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:msgpack for tech:mistralai: PyPI requires_dist of mistralai@3.11.0: msgpack<2.0.0,>=1.2.3; extra == "workflow-payload-compression" (source: https://pypi.org/pypi/mistralai/json).'
    source_url: https://pypi.org/pypi/mistralai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:zstandard for tech:mistralai: PyPI requires_dist of mistralai@3.11.0: zstandard<0.26,>=0.25.0; extra == "workflow-payload-compression" (source: https://pypi.org/pypi/mistralai/json).'
    source_url: https://pypi.org/pypi/mistralai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:mistralai: PyPI requires_dist of mistralai@3.11.0: cryptography<51.0.0,>=50.0.0; extra == "workflow-payload-encryption" (source: https://pypi.org/pypi/mistralai/json).'
    source_url: https://pypi.org/pypi/mistralai/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "mistralai"
  install_command: "pip install mistralai"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Mistral
  type: unknown
---

# mistralai

## Overview
Python Client SDK for the Mistral AI API.

## When to use
- You are working on a pypi project and need: Python Client SDK for the Mistral AI API.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install mistralai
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
- Latest stable recorded at creation: 3.11.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists mistralai version 3.11.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/mistralai/json | 2026-12-12 |
| `ev-002` | Demand evidence: 14,133,460 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev). | pypistats.org/packages/mistralai | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
