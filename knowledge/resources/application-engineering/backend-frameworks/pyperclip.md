---
schema_version: "2.0.0"
id: "tech:pyperclip"
record_revision: 2
kind: "library"
name: "pyperclip"
aliases: []
summary: "A cross-platform clipboard module for Python."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "pyperclip", github_repo: "asweigart/pyperclip"}
links:
  official_site: null
  documentation: https://pypi.python.org/pypi/pyperclip
  repository: "https://github.com/asweigart/pyperclip"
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
  note: "Listed on the PyPI registry at version 1.11.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.11.0", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2013-12-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A cross-platform clipboard module for Python."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists pyperclip version 1.11.0 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/pyperclip/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.11.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 119,444,890 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/pyperclip", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms pyperclip module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/pyperclip/json","source_tier":"tier2_registry_advisory","version_scope":"1.11.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pyperclip: versions.tracked_majors (source: https://pypi.org/pypi/pyperclip/json).'
    source_url: https://pypi.org/pypi/pyperclip/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:pyperclip: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/asweigart/pyperclip).'
    source_url: https://github.com/asweigart/pyperclip
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:pyperclip: README intro: "Pyperclip is a cross-platform Python module ... It works with Python 2 and 3" (source: https://raw.githubusercontent.com/asweigart/pyperclip/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/asweigart/pyperclip/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "pyperclip"
  install_command: "pip install pyperclip"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: asweigart
  type: unknown
  url: https://github.com/asweigart
---

# pyperclip

## Overview
A cross-platform clipboard module for Python.

## When to use
- You are working on a pypi project and need: A cross-platform clipboard module for Python.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install pyperclip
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
- Latest stable recorded at creation: 1.11.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists pyperclip version 1.11.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/pyperclip/json | 2026-12-12 |
| `ev-002` | Demand evidence: 119,444,890 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/pyperclip | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
