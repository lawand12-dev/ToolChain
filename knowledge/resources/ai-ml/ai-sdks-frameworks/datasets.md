---
schema_version: "2.0.0"
id: "tech:datasets"
record_revision: 2
kind: "library"
name: "Hugging Face datasets"
aliases: []
summary: "Access and share datasets for ML with dataset scripts, Arrow-backed loading and streaming."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: [open-source]
external_ids: {pypi_package: "datasets", github_repo: "huggingface/datasets"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/huggingface/datasets"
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
  note: "Listed on the PyPI registry at version 5.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "5.2.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2015-08-18"}, {major: "1", status: "unknown", released_at: "2020-09-10"}, {major: "2", status: "unknown", released_at: "2022-03-15"}, {major: "3", status: "unknown", released_at: "2024-09-11"}, {major: "4", status: "unknown", released_at: "2025-07-09"}, {major: "5", status: "current", released_at: "2026-06-05"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Access and share datasets for ML with dataset scripts, Arrow-backed loading and streaming."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:arrow", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Hugging Face datasets documents processing datasets backed by the Apache Arrow format with zero-copy reads.", "status": "verified", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists datasets version 5.2.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/datasets/json", "source_tier": "tier2_registry_advisory", "version_scope": "5.2.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 64,507,575 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/datasets", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:arrow documented: Hugging Face datasets documents processing datasets backed by the Apache Arrow format with zero-copy reads.", "source_url": "https://huggingface.co/docs/datasets/index", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms datasets module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/datasets/json","source_tier":"tier2_registry_advisory","version_scope":"5.2.0","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:datasets: maintainer.name, maintainer.type (source: https://pypi.org/pypi/datasets/json).'
    source_url: https://pypi.org/pypi/datasets/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "datasets"
  install_command: "pip install datasets"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: HuggingFace Inc.
  type: unknown
---

# Hugging Face datasets

## Overview
Access and share datasets for ML with dataset scripts, Arrow-backed loading and streaming.

## When to use
- You are working on a pypi project and need: Access and share datasets for ML with dataset scripts, Arrow-backed loading and streaming.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install datasets
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 5.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists datasets version 5.2.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/datasets/json | 2026-12-12 |
| `ev-002` | Demand evidence: 64,507,575 PyPI downloads last month (pypistats.org). | pypistats.org/packages/datasets | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
