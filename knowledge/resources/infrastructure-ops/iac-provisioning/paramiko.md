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
versions: {scheme: "semver", latest_stable: "5.1.0", lts: null, tracked_majors: []}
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
relationships: []
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists paramiko version 5.1.0 under license LGPL-2.1 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/paramiko/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.1.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 113,265,110 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/paramiko", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms paramiko module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/paramiko/json","source_tier":"tier2_registry_advisory","version_scope":"5.1.0","observed_at":"2026-12-12"}
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "paramiko"
  install_command: "pip install paramiko"
  module_formats: ["wheel", "sdist"]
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
