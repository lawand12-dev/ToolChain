---
schema_version: "2.0.0"
id: "tech:text-unidecode"
record_revision: 3
kind: "library"
name: "text-unidecode"
aliases: []
summary: text-unidecode is the most basic port of the Text::Unidecode Perl library to Python, transliterating text such as Cyrillic into Latin characters, e.g. 'kakoi-to tekst'.
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "text-unidecode", github_repo: "kmike/text-unidecode"}
links:
  official_site: null
  documentation: https://pypi.python.org/pypi/text-unidecode/
  repository: "https://github.com/kmike/text-unidecode"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Artistic License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Artistic License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.3","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2012-11-27"},{"major":"1","status":"current","released_at":"2015-08-13"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: The most basic Text::Unidecode port."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Artistic License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:slugify"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "text-unidecode transliterates Unicode text to ASCII as a basic Text::Unidecode port, while slugify builds URL slugs from text."
    status: "conditional"
    evidence_ids: ["ev-004"]
  - target_id: "tech:python-slugify"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Slug-generation workflows start from transliterated ASCII text of the kind text-unidecode produces."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official kmike/text-unidecode release 1.3 confirms latest stable version 1.3.", source_url: "https://github.com/kmike/text-unidecode/releases/tag/1.3", source_tier: "tier1_official_primary", version_scope: "1.3", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official kmike/text-unidecode LICENSE states it may be redistributed under GPL or GPLv2+ or Artistic License terms.", source_url: "https://raw.githubusercontent.com/kmike/text-unidecode/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official setup.py at HEAD sets __version__ = '1.3' for text-unidecode.", source_url: "https://raw.githubusercontent.com/kmike/text-unidecode/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: "1.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official kmike/text-unidecode repository contains the text-unidecode source code."
    source_url: "https://github.com/kmike/text-unidecode"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official kmike/text-unidecode releases page publishes the 1.x release history."
    source_url: "https://github.com/kmike/text-unidecode/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official kmike/text-unidecode source tree at 1.3 contains the 1.3 release tree."
    source_url: "https://github.com/kmike/text-unidecode/tree/1.3"
    source_tier: "tier1_official_primary"
    version_scope: "1.3"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official README.rst states text-unidecode supports Python 2.7 and 3.4+."
    source_url: "https://raw.githubusercontent.com/kmike/text-unidecode/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/kmike/text-unidecode). README.rst: ''text-unidecode is the most basic port of the Text::Unidecode Perl library.''; usage example unidecode of Russian text returns ''kakoi-t…'
    source_url: https://github.com/kmike/text-unidecode
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "text-unidecode"
  install_command: "pip install text-unidecode"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Mikhail Korobov
  type: unknown
---

# text-unidecode

## Overview
The most basic Text::Unidecode port.

## When to use
- You are working on a pypi project and need: The most basic Text::Unidecode port.

## When to avoid
- Your license policy cannot accept Artistic License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install text-unidecode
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
- Latest stable recorded at creation: 1.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists text-unidecode version 1.3 under license Artistic License (accessed 2026-12-12). | pypi.org/pypi/text-unidecode/json | 2026-12-12 |
| `ev-002` | Demand evidence: 85,618,229 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/text-unidecode | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
