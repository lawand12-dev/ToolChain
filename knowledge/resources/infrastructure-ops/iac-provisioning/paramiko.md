---
schema_version: "2.0.0"
id: "tech:paramiko"
record_revision: 2
kind: "library"
name: "Paramiko"
aliases: []
summary: "SSHv2 protocol implementation in pure Python for clients and servers."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: [open-source]
external_ids: {pypi_package: "paramiko", github_repo: "paramiko/paramiko"}
links:
  official_site: "https://docs.paramiko.org"
  documentation: null
  repository: "https://github.com/paramiko/paramiko"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "LGPL-2.1", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "LGPL-2.1 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 5.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"5.1.0","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2010-10-27"},{"major":"2","status":"eol","released_at":"2016-04-29","snapshot_path":"knowledge/versions/tech-paramiko/2.md","migration_url":"https://pypi.org/pypi/paramiko/json"},{"major":"3","status":"unknown","released_at":"2023-01-20"},{"major":"4","status":"unknown","released_at":"2025-08-04"},{"major":"5","status":"current","released_at":"2026-05-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: SSHv2 protocol implementation in pure Python for clients and servers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept LGPL-2.1 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:bcrypt
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:invoke
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pynacl
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists paramiko version 5.1.0 under license LGPL-2.1 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/paramiko/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 113,265,110 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/paramiko", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms paramiko module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/paramiko/json","source_tier":"tier2_registry_advisory","version_scope":"5.1.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:paramiko: versions.tracked_majors (source: https://pypi.org/pypi/paramiko/json).'
    source_url: https://pypi.org/pypi/paramiko/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:paramiko: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/paramiko/paramiko).'
    source_url: https://github.com/paramiko/paramiko
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:bcrypt for tech:paramiko: PyPI requires_dist of paramiko@5.1.0: bcrypt>=3.2 (source: https://pypi.org/pypi/paramiko/json).'
    source_url: https://pypi.org/pypi/paramiko/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:paramiko: PyPI requires_dist of paramiko@5.1.0: cryptography>=3.3 (source: https://pypi.org/pypi/paramiko/json).'
    source_url: https://pypi.org/pypi/paramiko/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:invoke for tech:paramiko: PyPI requires_dist of paramiko@5.1.0: invoke>=2.0 (source: https://pypi.org/pypi/paramiko/json).'
    source_url: https://pypi.org/pypi/paramiko/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pynacl for tech:paramiko: PyPI requires_dist of paramiko@5.1.0: pynacl>=1.5 (source: https://pypi.org/pypi/paramiko/json).'
    source_url: https://pypi.org/pypi/paramiko/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/paramiko/json). pypi releases: major 1 last published 2018-03-13; major 3 first published 2023-01-20; zero publishes since || pypi releases: major 2 l…'
    source_url: https://pypi.org/pypi/paramiko/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "paramiko"
  install_command: "pip install paramiko"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: paramiko
  type: company
  url: https://github.com/paramiko
---

# Paramiko

## Overview
SSHv2 protocol implementation in pure Python for clients and servers.

## When to use
- You are working on a pypi project and need: SSHv2 protocol implementation in pure Python for clients and servers.

## When to avoid
- Your license policy cannot accept LGPL-2.1 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install paramiko
```

## Configuration and usage
See the upstream documentation at https://docs.paramiko.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists paramiko version 5.1.0 under license LGPL-2.1 (accessed 2026-12-12). | pypi.org/pypi/paramiko/json | 2026-12-12 |
| `ev-002` | Demand evidence: 113,265,110 PyPI downloads last month (pypistats.org). | pypistats.org/packages/paramiko | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
