---
schema_version: "2.0.0"
id: "tech:tqdm"
record_revision: 2
kind: "library"
name: "tqdm"
aliases: []
summary: "Fast, extensible progress meter for loops and long-running operations."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: [open-source]
external_ids: {pypi_package: "tqdm", github_repo: "tqdm/tqdm"}
links:
  official_site: "https://tqdm.github.io"
  documentation: null
  repository: "https://github.com/tqdm/tqdm"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MPL-2.0 AND MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MPL-2.0 AND MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 4.70.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.70.1","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2013-10-26"},{"major":"2","status":"unknown","released_at":"2015-10-11"},{"major":"3","status":"unknown","released_at":"2015-11-28"},{"major":"4","status":"current","released_at":"2016-04-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fast, extensible progress meter for loops and long-running operations."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MPL-2.0 AND MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:colorama
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:requests
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:slack-sdk
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists tqdm version 4.70.1 under license MPL-2.0 AND MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/tqdm/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.70.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~502M PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms tqdm module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/tqdm/json","source_tier":"tier2_registry_advisory","version_scope":"4.70.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:tqdm: versions.tracked_majors (source: https://pypi.org/pypi/tqdm/json).'
    source_url: https://pypi.org/pypi/tqdm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:tqdm: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/tqdm/tqdm).'
    source_url: https://github.com/tqdm/tqdm
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:tqdm: PyPI requires_dist of tqdm@4.70.1: colorama (source: https://pypi.org/pypi/tqdm/json).'
    source_url: https://pypi.org/pypi/tqdm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:requests for tech:tqdm: PyPI extra "discord" of tqdm@4.70.1 optionally pulls in requests (source: https://pypi.org/pypi/tqdm/json).'
    source_url: https://pypi.org/pypi/tqdm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-008
    claim: 'Staging draft evidence: relationship integrates_with tech:slack-sdk for tech:tqdm: PyPI extra "slack" of tqdm@4.70.1 optionally pulls in slack-sdk (source: https://pypi.org/pypi/tqdm/json).'
    source_url: https://pypi.org/pypi/tqdm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-009
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/tqdm/json). pypi releases: major 1 last published 2013-10-26; major 2 first published 2015-10-11; zero publishes since'
    source_url: https://pypi.org/pypi/tqdm/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "tqdm"
  install_command: "pip install tqdm"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: tqdm
  type: company
  url: https://github.com/tqdm
---

# tqdm

## Overview
Fast, extensible progress meter for loops and long-running operations.

## When to use
- You are working on a pypi project and need: Fast, extensible progress meter for loops and long-running operations.

## When to avoid
- Your license policy cannot accept MPL-2.0 AND MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install tqdm
```

## Configuration and usage
See the upstream documentation at https://tqdm.github.io; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 4.70.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists tqdm version 4.70.1 under license MPL-2.0 AND MIT (accessed 2026-12-12). | pypi.org/pypi/tqdm/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~502M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
