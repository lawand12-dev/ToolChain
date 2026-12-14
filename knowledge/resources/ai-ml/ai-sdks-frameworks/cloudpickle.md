---
schema_version: "2.0.0"
id: "tech:cloudpickle"
record_revision: 2
kind: "library"
name: "cloudpickle"
aliases: []
summary: "Pickler class to extend the standard pickle.Pickler functionality."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "cloudpickle", github_repo: "cloudpipe/cloudpickle"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/cloudpipe/cloudpickle"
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
  note: "Listed on the PyPI registry at version 3.1.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.1.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2015-04-16"},{"major":"1","status":"eol","released_at":"2019-05-06","snapshot_path":"knowledge/versions/tech-cloudpickle/1.md","migration_url":"https://pypi.org/pypi/cloudpickle/json"},{"major":"2","status":"unknown","released_at":"2021-09-10"},{"major":"3","status":"current","released_at":"2023-10-16"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Pickler class to extend the standard pickle.Pickler functionality."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists cloudpickle version 3.1.3 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/cloudpickle/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.1.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 247,251,445 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/cloudpickle", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms cloudpickle module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/cloudpickle/json","source_tier":"tier2_registry_advisory","version_scope":"3.1.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:cloudpickle: versions.tracked_majors (source: https://pypi.org/pypi/cloudpickle/json).'
    source_url: https://pypi.org/pypi/cloudpickle/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:cloudpickle: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/cloudpipe/cloudpickle).'
    source_url: https://github.com/cloudpipe/cloudpickle
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/cloudpickle/json). pypi releases: major 0 last published 2019-03-25; major 2 first published 2021-09-10; zero publishes since || pypi releases: major…'
    source_url: https://pypi.org/pypi/cloudpickle/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:cloudpickle: README: ''`cloudpickle` makes it possible to serialize Python constructs not supported by the default `pickle` module from the Python standard library.'' (source:…'
    source_url: https://raw.githubusercontent.com/cloudpipe/cloudpickle/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "cloudpickle"
  install_command: "pip install cloudpickle"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: cloudpipe
  type: company
  url: https://github.com/cloudpipe
---

# cloudpickle

## Overview
Pickler class to extend the standard pickle.Pickler functionality.

## When to use
- You are working on a pypi project and need: Pickler class to extend the standard pickle.Pickler functionality.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install cloudpickle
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
- Latest stable recorded at creation: 3.1.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists cloudpickle version 3.1.3 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/cloudpickle/json | 2026-12-12 |
| `ev-002` | Demand evidence: 247,251,445 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/cloudpickle | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
