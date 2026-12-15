---
schema_version: "2.0.0"
id: "tech:tiktoken"
record_revision: 3
kind: "library"
name: "tiktoken"
aliases: []
summary: "tiktoken is a fast BPE tokeniser for use with OpenAI's models."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["python"]
external_ids: {pypi_package: "tiktoken", github_repo: "openai/tiktoken"}
links:
  official_site: null
  documentation: "https://github.com/openai/tiktoken/blob/HEAD/README.md"
  repository: "https://github.com/openai/tiktoken"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Repo states MIT license and calls it 'The open source version of tiktoken'; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.14.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.14.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2022-12-15"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: tiktoken is a fast BPE tokeniser for use with OpenAI's models."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:regex
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:requests
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "tiktoken is imported from Python code to count BPE tokens."
    status: "verified"
    evidence_ids: ["ev-002"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the tiktoken repository states MIT terms.", source_url: "https://github.com/openai/tiktoken/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official tiktoken repository README describes tiktoken and its usage.", source_url: "https://github.com/openai/tiktoken/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official openai/tiktoken repository presents the tiktoken project.", source_url: "https://github.com/openai/tiktoken", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo states MIT license and calls it 'The open source version of tiktoken'; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/openai/tiktoken", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official pyproject.toml manifest in the tiktoken repository declares the tiktoken package.", source_url: "https://github.com/openai/tiktoken/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official openai/tiktoken releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/openai/tiktoken/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml manifest in the tiktoken repository declares the tiktoken package and its dependencies."
    source_url: "https://github.com/openai/tiktoken/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official tiktoken repository README describes tiktoken usage and integration."
    source_url: "https://github.com/openai/tiktoken/blob/HEAD/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "tiktoken"
  install_command: "pip install tiktoken"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Shantanu Jain
  type: unknown
---

# tiktoken

## Overview
tiktoken is a fast BPE tokeniser for use with OpenAI's models.

## When to use
- You are working on a pypi project and need: tiktoken is a fast BPE tokeniser for use with OpenAI's models.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install tiktoken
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
- Latest stable recorded at creation: 0.14.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists tiktoken version 0.14.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/tiktoken/json | 2026-12-12 |
| `ev-002` | Demand evidence: 247,561,059 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/tiktoken | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
