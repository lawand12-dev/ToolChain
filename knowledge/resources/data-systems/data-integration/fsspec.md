---
schema_version: "2.0.0"
id: "tech:fsspec"
record_revision: 2
kind: "library"
name: "fsspec"
aliases: []
summary: "File-system specification interface unifying local, cloud and remote storage access for data tools."
primary_category: "data-systems"
subcategory: "data-integration"
tags: [open-source]
external_ids: {pypi_package: "fsspec", github_repo: "fsspec/filesystem_spec"}
links:
  official_site: "https://filesystem-spec.readthedocs.io/en/latest/"
  documentation: null
  repository: "https://github.com/fsspec/filesystem_spec"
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
  note: "Listed on the PyPI registry at version 2026.9.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2026.9.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2019-01-02"}, {major: "2021", status: "unknown", released_at: "2021-04-16"}, {major: "2022", status: "unknown", released_at: "2022-01-11"}, {major: "2023", status: "unknown", released_at: "2023-01-19"}, {major: "2024", status: "unknown", released_at: "2024-02-05"}, {major: "2025", status: "unknown", released_at: "2025-02-01"}, {major: "2026", status: "current", released_at: "2026-01-09"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: File-system specification interface unifying local, cloud and remote storage access for data tools."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:gcs", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "fsspec documents accessing GCS through its ecosystem of filesystem implementations such as gcsfs installed as an optional dependency.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists fsspec version 2026.9.0 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/fsspec/json", "source_tier": "tier2_registry_advisory", "version_scope": "2026.9.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~585M PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:gcs documented: fsspec documents accessing GCS through its ecosystem of filesystem implementations such as gcsfs installed as an optional dependency.", "source_url": "https://filesystem-spec.readthedocs.io/en/latest/intro.html", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms fsspec module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/fsspec/json","source_tier":"tier2_registry_advisory","version_scope":"2026.9.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:fsspec: versions.tracked_majors (source: https://pypi.org/pypi/fsspec/json).'
    source_url: https://pypi.org/pypi/fsspec/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:fsspec: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/fsspec/filesystem_spec).'
    source_url: https://github.com/fsspec/filesystem_spec
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "fsspec"
  install_command: "pip install fsspec"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: fsspec
  type: company
  url: https://github.com/fsspec
---

# fsspec

## Overview
File-system specification interface unifying local, cloud and remote storage access for data tools.

## When to use
- You are working on a pypi project and need: File-system specification interface unifying local, cloud and remote storage access for data tools.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install fsspec
```

## Configuration and usage
See the upstream documentation at https://filesystem-spec.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 2026.9.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists fsspec version 2026.9.0 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/fsspec/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~585M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
