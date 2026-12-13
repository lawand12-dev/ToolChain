---
schema_version: "2.0.0"
id: "tech:docstring-parser"
record_revision: 2
kind: "library"
name: "docstring-parser"
aliases: []
summary: "Parse Python docstrings in reST, Google and Numpydoc format."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "docstring-parser", github_repo: "rr-/docstring_parser"}
links:
  official_site: null
  documentation: null
  repository: "https://github.com/rr-/docstring_parser"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 0.18.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.18.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2018-04-17"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Parse Python docstrings in reST, Google and Numpydoc format."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists docstring-parser version 0.18.0 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/docstring-parser/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.18.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 349,527,884 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/docstring-parser", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms docstring-parser module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/docstring-parser/json","source_tier":"tier2_registry_advisory","version_scope":"0.18.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:docstring-parser: versions.tracked_majors (source: https://pypi.org/pypi/docstring-parser/json).'
    source_url: https://pypi.org/pypi/docstring-parser/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:docstring-parser: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/rr-/docstring_parser).'
    source_url: https://github.com/rr-/docstring_parser
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:docstring-parser: PyPI requires_dist of docstring-parser@0.18.0: pytest; extra == "dev" (source: https://pypi.org/pypi/docstring-parser/json).'
    source_url: https://pypi.org/pypi/docstring-parser/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "docstring-parser"
  install_command: "pip install docstring-parser"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: rr-
  type: unknown
  url: https://github.com/rr-
---

# docstring-parser

## Overview
Parse Python docstrings in reST, Google and Numpydoc format.

## When to use
- You are working on a pypi project and need: Parse Python docstrings in reST, Google and Numpydoc format.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install docstring-parser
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
- Latest stable recorded at creation: 0.18.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists docstring-parser version 0.18.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/docstring-parser/json | 2026-12-12 |
| `ev-002` | Demand evidence: 349,527,884 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/docstring-parser | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
