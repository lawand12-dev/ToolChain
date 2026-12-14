---
schema_version: "2.0.0"
id: "tech:soupsieve"
record_revision: 2
kind: "library"
name: "soupsieve"
aliases: []
summary: "A modern CSS selector implementation for Beautiful Soup."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "soupsieve", github_repo: "facelessuser/soupsieve"}
links:
  official_site: null
  documentation: https://facelessuser.github.io/soupsieve/
  repository: "https://github.com/facelessuser/soupsieve"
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
  note: "Listed on the PyPI registry at version 4.1.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"4.1.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-12-08"},{"major":"1","status":"eol","released_at":"2018-12-15","snapshot_path":"knowledge/versions/tech-soupsieve/1.md","migration_url":"https://pypi.org/pypi/soupsieve/json"},{"major":"2","status":"unknown","released_at":"2020-02-23"},{"major":"3","status":"unknown","released_at":"2026-10-10"},{"major":"4","status":"current","released_at":"2026-11-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A modern CSS selector implementation for Beautiful Soup."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:beautifulsoup4
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists soupsieve version 4.1.4 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/soupsieve/json", "source_tier": "tier2_registry_advisory", "version_scope": "4.1.4", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 389,506,157 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/soupsieve", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms soupsieve module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/soupsieve/json","source_tier":"tier2_registry_advisory","version_scope":"4.1.5","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:soupsieve: versions.tracked_majors (source: https://pypi.org/pypi/soupsieve/json).'
    source_url: https://pypi.org/pypi/soupsieve/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:soupsieve: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/facelessuser/soupsieve).'
    source_url: https://github.com/facelessuser/soupsieve
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:beautifulsoup4 for tech:soupsieve: README Overview: "Soup Sieve is a CSS selector library designed to be used with Beautiful Soup 4" (source:…'
    source_url: https://raw.githubusercontent.com/facelessuser/soupsieve/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/soupsieve/json). pypi releases: major 0 last published 2018-12-12; major 2 first published 2020-02-23; zero publishes since || pypi releases: major 1…'
    source_url: https://pypi.org/pypi/soupsieve/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "soupsieve"
  install_command: "pip install soupsieve"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: facelessuser
  type: unknown
  url: https://github.com/facelessuser
---

# soupsieve

## Overview
A modern CSS selector implementation for Beautiful Soup.

## When to use
- You are working on a pypi project and need: A modern CSS selector implementation for Beautiful Soup.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install soupsieve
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
- Latest stable recorded at creation: 4.1.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists soupsieve version 4.1.4 under license MIT (accessed 2026-12-12). | pypi.org/pypi/soupsieve/json | 2026-12-12 |
| `ev-002` | Demand evidence: 389,506,157 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/soupsieve | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
