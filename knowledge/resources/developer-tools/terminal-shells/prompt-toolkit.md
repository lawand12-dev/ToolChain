---
schema_version: "2.0.0"
id: "tech:prompt-toolkit"
record_revision: 2
kind: "library"
name: "prompt_toolkit"
aliases: []
summary: "Library for building powerful interactive command lines in Python."
primary_category: "developer-tools"
subcategory: "terminal-shells"
tags: ["open-source"]
external_ids: {pypi_package: "prompt-toolkit", github_repo: "prompt-toolkit/python-prompt-toolkit"}
links:
  official_site: "https://python-prompt-toolkit.readthedocs.io/en/stable/"
  documentation: https://python-prompt-toolkit.readthedocs.io/
  repository: "https://github.com/prompt-toolkit/python-prompt-toolkit"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.0.53 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.53","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-08-01"},{"major":"1","status":"unknown","released_at":"2016-05-05"},{"major":"2","status":"unknown","released_at":"2018-06-02"},{"major":"3","status":"current","released_at":"2019-11-24"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Library for building powerful interactive command lines in Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:wcwidth
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists prompt-toolkit version 3.0.53 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/prompt-toolkit/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.53", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 232,303,566 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/prompt-toolkit", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms prompt-toolkit module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/prompt-toolkit/json","source_tier":"tier2_registry_advisory","version_scope":"3.0.53","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:prompt-toolkit: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/prompt-toolkit/json).'
    source_url: https://pypi.org/pypi/prompt-toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:prompt-toolkit: links.documentation (source: https://github.com/prompt-toolkit/python-prompt-toolkit).'
    source_url: https://github.com/prompt-toolkit/python-prompt-toolkit
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:wcwidth for tech:prompt-toolkit: PyPI requires_dist of prompt-toolkit@3.0.53: wcwidth>=0.1.4 (source: https://pypi.org/pypi/prompt-toolkit/json).'
    source_url: https://pypi.org/pypi/prompt-toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/prompt-toolkit/json). pypi releases: major 0 last published 2016-03-14; major 2 first published 2018-06-02; zero publishes since'
    source_url: https://pypi.org/pypi/prompt-toolkit/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "prompt-toolkit"
  install_command: "pip install prompt-toolkit"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Jonathan Slenders
  type: unknown
---

# prompt_toolkit

## Overview
Library for building powerful interactive command lines in Python.

## When to use
- You are working on a pypi project and need: Library for building powerful interactive command lines in Python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install prompt-toolkit
```

## Configuration and usage
See the upstream documentation at https://python-prompt-toolkit.readthedocs.io/en/stable/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.0.53 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists prompt-toolkit version 3.0.53 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/prompt-toolkit/json | 2026-12-12 |
| `ev-002` | Demand evidence: 232,303,566 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/prompt-toolkit | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
