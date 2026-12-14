---
schema_version: "2.0.0"
id: "tech:markupsafe"
record_revision: 2
kind: "library"
name: "MarkupSafe"
aliases: []
summary: "Safely add untrusted strings to HTML/XML markup."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "markupsafe", github_repo: "pallets/markupsafe"}
links:
  official_site: "https://markupsafe.palletsprojects.com/"
  documentation: null
  repository: "https://github.com/pallets/markupsafe"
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
  note: "Listed on the PyPI registry at version 3.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2010-06-22"},{"major":"1","status":"eol","released_at":"2017-03-07","snapshot_path":"knowledge/versions/tech-markupsafe/1.md","migration_url":"https://pypi.org/pypi/markupsafe/json"},{"major":"2","status":"unknown","released_at":"2021-05-11"},{"major":"3","status":"current","released_at":"2024-10-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Safely add untrusted strings to HTML/XML markup."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jinja2
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists markupsafe version 3.0.4 under license BSD-3-Clause (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/markupsafe/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.0.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 857,363,327 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/markupsafe", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms markupsafe module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/markupsafe/json","source_tier":"tier2_registry_advisory","version_scope":"3.0.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:markupsafe: versions.tracked_majors (source: https://pypi.org/pypi/markupsafe/json).'
    source_url: https://pypi.org/pypi/markupsafe/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:markupsafe: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pallets/markupsafe).'
    source_url: https://github.com/pallets/markupsafe
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/markupsafe/json). pypi releases: major 0 last published 2014-05-08; major 1 first published 2017-03-07; zero publishes since || pypi releases: major 1…'
    source_url: https://pypi.org/pypi/markupsafe/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:jinja2 for tech:markupsafe: Target-side (Jinja2 FAQ): ''Jinja uses MarkupSafe for escaping, which provides optimized C code for speed'' (source: https://jinja.palletsprojects.com/en/stable/faq/).'
    source_url: https://jinja.palletsprojects.com/en/stable/faq/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "markupsafe"
  install_command: "pip install markupsafe"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pallets
  type: company
  url: https://github.com/pallets
---

# MarkupSafe

## Overview
Safely add untrusted strings to HTML/XML markup.

## When to use
- You are working on a pypi project and need: Safely add untrusted strings to HTML/XML markup.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install markupsafe
```

## Configuration and usage
See the upstream documentation at https://markupsafe.palletsprojects.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists markupsafe version 3.0.4 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/markupsafe/json | 2026-12-12 |
| `ev-002` | Demand evidence: 857,363,327 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/markupsafe | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
