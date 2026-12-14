---
schema_version: "2.0.0"
id: "tech:tokenizers"
record_revision: 2
kind: "library"
name: "tokenizers"
aliases: []
summary: "Tokenizers Provides an implementation of today's most used tokenizers, with a focus on performance and versatility."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "tokenizers", github_repo: "huggingface/tokenizers"}
links:
  official_site: null
  documentation: https://huggingface.co/docs/tokenizers
  repository: "https://github.com/huggingface/tokenizers"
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
  note: "Listed on the PyPI registry at version 0.23.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.23.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-11-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Tokenizers Provides an implementation of today's most used tokenizers, with a focus on performance and versatility."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:huggingface-hub
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists tokenizers version 0.23.3 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/tokenizers/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.23.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 241,429,447 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/tokenizers", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms tokenizers module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/tokenizers/json","source_tier":"tier2_registry_advisory","version_scope":"0.23.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tokenizers: versions.tracked_majors (source: https://pypi.org/pypi/tokenizers/json).'
    source_url: https://pypi.org/pypi/tokenizers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:tokenizers: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/huggingface/tokenizers).'
    source_url: https://github.com/huggingface/tokenizers
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:huggingface-hub for tech:tokenizers: PyPI requires_dist of tokenizers@0.23.3: huggingface-hub<3.0,>=0.16.4 (source: https://pypi.org/pypi/tokenizers/json).'
    source_url: https://pypi.org/pypi/tokenizers/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "tokenizers"
  install_command: "pip install tokenizers"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: huggingface
  type: company
  url: https://github.com/huggingface
---

# tokenizers

## Overview
Tokenizers Provides an implementation of today's most used tokenizers, with a focus on performance and versatility.

## When to use
- You are working on a pypi project and need: Tokenizers Provides an implementation of today's most used tokenizers, with a focus on performance and versatility.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install tokenizers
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
- Latest stable recorded at creation: 0.23.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists tokenizers version 0.23.3 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/tokenizers/json | 2026-12-12 |
| `ev-002` | Demand evidence: 241,429,447 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/tokenizers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
