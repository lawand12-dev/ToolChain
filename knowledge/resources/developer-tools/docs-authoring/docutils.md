---
schema_version: "2.0.0"
id: "tech:docutils"
record_revision: 3
kind: "library"
name: "docutils"
aliases: []
summary: "Docutils -- Python Documentation Utilities."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "docutils"}
links:
  official_site: "https://docutils.sourceforge.io/docs/"
  documentation: null
  repository: https://sourceforge.net/p/docutils/code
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
  note: "Listed on the PyPI registry at version 0.23.1 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.23.1", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2009-12-28"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Docutils -- Python Documentation Utilities."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:sphinx", relation: "works_with", status: "conditional", conditions: "Docutils provides Python reStructuredText documentation utilities, while Sphinx builds reStructuredText and MyST projects into HTML, PDF and other formats on top of that reStructuredText ecosystem.", evidence_ids: ["ev-001"]}
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists docutils version 0.23.1 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/docutils/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.23.1", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 142,667,381 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/docutils", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms docutils module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/docutils/json","source_tier":"tier2_registry_advisory","version_scope":"0.23.1","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:docutils: versions.tracked_majors (source: https://pypi.org/pypi/docutils/json).'
    source_url: https://pypi.org/pypi/docutils/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:docutils: maintainer.name, maintainer.type, maintainer.url (source: https://sourceforge.net/projects/docutils/).'
    source_url: https://sourceforge.net/projects/docutils/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "docutils"
  install_command: "pip install docutils"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Docutils
  type: community
  url: https://docutils.sourceforge.io/
---

# docutils

## Overview
Docutils -- Python Documentation Utilities.

## When to use
- You are working on a pypi project and need: Docutils -- Python Documentation Utilities.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install docutils
```

## Configuration and usage
See the upstream documentation at https://docutils.sourceforge.io/docs/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.23.1 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists docutils version 0.23.1 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/docutils/json | 2026-12-12 |
| `ev-002` | Demand evidence: 142,667,381 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/docutils | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
