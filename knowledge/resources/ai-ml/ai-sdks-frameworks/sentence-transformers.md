---
schema_version: "2.0.0"
id: "tech:sentence-transformers"
record_revision: 2
kind: "library"
name: "sentence-transformers"
aliases: []
summary: "Embeddings and semantic search with transformer models for sentences and images."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: [open-source]
external_ids: {pypi_package: "sentence-transformers", github_repo: "huggingface/sentence-transformers"}
links:
  official_site: "https://www.SBERT.net"
  documentation: null
  repository: "https://github.com/huggingface/sentence-transformers"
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
  note: "Listed on the PyPI registry at version 6.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.3.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-07-25"},{"major":"1","status":"eol","released_at":"2021-03-18","snapshot_path":"knowledge/versions/tech-sentence-transformers/1.md","migration_url":"https://pypi.org/pypi/sentence-transformers/json"},{"major":"2","status":"unknown","released_at":"2021-06-24"},{"major":"3","status":"unknown","released_at":"2024-05-28"},{"major":"4","status":"unknown","released_at":"2025-03-26"},{"major":"5","status":"unknown","released_at":"2025-07-01"},{"major":"6","status":"current","released_at":"2026-08-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Embeddings and semantic search with transformer models for sentences and images."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:transformers
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:tokenizers
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:pytorch
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:scikit-learn
    relation: requires
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:scipy
    relation: requires
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:tqdm
    relation: requires
    status: verified
    evidence_ids: ["ev-013"]
  - target_id: tech:datasets
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-014"]
  - target_id: tech:accelerate
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-015"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists sentence-transformers version 6.3.0 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/sentence-transformers/json", "source_tier": "tier2_registry_advisory", "version_scope": "6.3.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 22,548,617 PyPI downloads last month (pypistats.org).", "source_url": "https://pypistats.org/packages/sentence-transformers", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms sentence-transformers module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/sentence-transformers/json","source_tier":"tier2_registry_advisory","version_scope":"6.3.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sentence-transformers: versions.tracked_majors (source: https://pypi.org/pypi/sentence-transformers/json).'
    source_url: https://pypi.org/pypi/sentence-transformers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:sentence-transformers: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/huggingface/sentence-transformers).'
    source_url: https://github.com/huggingface/sentence-transformers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:transformers for tech:sentence-transformers: PyPI requires_dist of sentence-transformers@6.3.0: transformers<6.0.0,>=5.0.0 (source: https://pypi.org/pypi/sentence-transformers/json).'
    source_url: https://pypi.org/pypi/sentence-transformers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:tokenizers for tech:sentence-transformers: PyPI requires_dist of sentence-transformers@6.3.0: tokenizers>=0.19 (source: https://pypi.org/pypi/sentence-transformers/json).'
    source_url: https://pypi.org/pypi/sentence-transformers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:sentence-transformers: PyPI requires_dist of sentence-transformers@6.3.0: huggingface-hub<3.0.0,>=1.3.0 (source: https://pypi.org/pypi/sentence-transformers/json).'
    source_url: https://pypi.org/pypi/sentence-transformers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pytorch for tech:sentence-transformers: PyPI requires_dist of sentence-transformers@6.3.0: torch>=2.2 (source: https://pypi.org/pypi/sentence-transformers/json).'
    source_url: https://pypi.org/pypi/sentence-transformers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:sentence-transformers: PyPI requires_dist of sentence-transformers@6.3.0: numpy>=1.24.0 (source: https://pypi.org/pypi/sentence-transformers/json).'
    source_url: https://pypi.org/pypi/sentence-transformers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:sentence-transformers: PyPI requires_dist of sentence-transformers@6.3.0: scikit-learn>=1.1.0 (source: https://pypi.org/pypi/sentence-transformers/json).'
    source_url: https://pypi.org/pypi/sentence-transformers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:sentence-transformers: PyPI requires_dist of sentence-transformers@6.3.0: scipy>=1.0.0 (source: https://pypi.org/pypi/sentence-transformers/json).'
    source_url: https://pypi.org/pypi/sentence-transformers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:sentence-transformers: PyPI requires_dist of sentence-transformers@6.3.0: tqdm>=4.0.0 (source: https://pypi.org/pypi/sentence-transformers/json).'
    source_url: https://pypi.org/pypi/sentence-transformers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-014
    claim: 'Staging draft evidence: relationship integrates_with tech:datasets for tech:sentence-transformers: PyPI extra "train" of sentence-transformers@6.3.0 optionally pulls in datasets>=2.16.0 (source: https://pypi.org/pypi/sentence-transformers/json).'
    source_url: https://pypi.org/pypi/sentence-transformers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-015
    claim: 'Staging draft evidence: relationship integrates_with tech:accelerate for tech:sentence-transformers: PyPI extra "train" of sentence-transformers@6.3.0 optionally pulls in accelerate>=1.3.0 (source: https://pypi.org/pypi/sentence-transformers/json).'
    source_url: https://pypi.org/pypi/sentence-transformers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-016
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/sentence-transformers/json). pypi releases: major 0 last published 2021-01-04; major 3 first published 2024-05-28; zero publishes since || pypi releas…'
    source_url: https://pypi.org/pypi/sentence-transformers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "sentence-transformers"
  install_command: "pip install sentence-transformers"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: huggingface
  type: company
  url: https://github.com/huggingface
---

# sentence-transformers

## Overview
Embeddings and semantic search with transformer models for sentences and images.

## When to use
- You are working on a pypi project and need: Embeddings and semantic search with transformer models for sentences and images.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install sentence-transformers
```

## Configuration and usage
See the upstream documentation at https://www.SBERT.net; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists sentence-transformers version 6.3.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/sentence-transformers/json | 2026-12-12 |
| `ev-002` | Demand evidence: 22,548,617 PyPI downloads last month (pypistats.org). | pypistats.org/packages/sentence-transformers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
