---
schema_version: "2.0.0"
id: "resource:purl-specification"
record_revision: 2
kind: "engineering_resource"
name: "Package URL (purl) Specification"
aliases: ["purl", "package-url", "purl-spec"]
summary: "Open standard defining Package URLs (pkg:type/namespace/name@version?qualifiers#subpath) as a uniform way to identify software packages across ecosystems."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "reference"]
maintainer:
  name: "package-url community (purl-spec contributors)"
  type: "community"
  url: "https://github.com/package-url/purl-spec"
external_ids:
  github_repo: "package-url/purl-spec"
links:
  official_site: null
  documentation: "https://github.com/package-url/purl-spec/blob/main/PURL-SPECIFICATION.rst"
  repository: "https://github.com/package-url/purl-spec"
  changelog: "https://github.com/package-url/purl-spec/releases"
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open standard specification in the official package-url/purl-spec repository."
  status: "unknown"
  evidence_ids: ["ev-006"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: MIT-licensed specification text per the repository LICENSE.
platforms: ["cross-platform"]
languages: ["Markdown"]
software_status:
  state: "active"
  note: "Standardised package identity string used by SBOM and vulnerability tooling to name packages across ecosystems."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.1.1"
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2025-12-19"
fit:
  use_when:
    - {statement: "You need one ecosystem-neutral package identifier in SBOMs, vulnerability reports, or inventories (pkg:npm/...@version, pkg:deb/...).", evidence_ids: ["ev-002"]}
    - {statement: "You match advisories/scanner findings to installed packages without per-ecosystem naming hacks.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a downloadable artifact locator (URL/registry coordinates beyond identity); purl identifies, it does not fetch.", evidence_ids: ["ev-002"]}
    - {statement: "Your internal system already keys packages by internal IDs and no external interchange is needed.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "One canonical package identity across registries, traded against type-specific normalisation rules implementers must follow carefully.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - target_id: resource:spdx-specification
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:syft"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Syft can emit Package URLs for discovered packages in software bills of materials."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "resource:cyclonedx-specification"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CycloneDX SBOMs can identify components with Package URL (purl) identifiers."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "purls disclose package name/version/type; treat SBOMs containing purls as inventory data with the same care as asset lists."
evidence:
  - {id: "ev-001", claim: "The official package-url/purl-spec repository publishes the Package URL specification, types, and test cases.", source_url: "https://github.com/package-url/purl-spec", source_tier: "tier1_official_primary", version_scope: "current spec", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The purl specification document in the official repository defines the purl scheme, components, normalisation, and examples.", source_url: "https://github.com/package-url/purl-spec/blob/main/PURL-SPECIFICATION.rst", source_tier: "tier1_official_primary", version_scope: "current spec", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official package-url/purl-spec release v1.1.1 confirms latest stable version 1.1.1.", source_url: "https://github.com/package-url/purl-spec/releases/tag/v1.1.1", source_tier: "tier1_official_primary", version_scope: "1.1.1", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official package-url/purl-spec LICENSE file identifies MIT terms (SPDX-License-Identifier: MIT).", source_url: "https://raw.githubusercontent.com/package-url/purl-spec/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official package-url/purl-spec releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/package-url/purl-spec/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/package-url/purl-spec). package-url/purl-spec LICENSE begins with SPDX-License-Identifier: MIT and grants permission free of charge.'
    source_url: https://github.com/package-url/purl-spec
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official SPDX specification provides a packageUrl property for recording Package URL identifiers of software artifacts."
    source_url: "https://spdx.github.io/spdx-spec/v3.0.1/model/Software/Properties/packageUrl/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence expression of the specification repository was not verified for this record on 2026-12-11; confirm in the repository before redistributing spec text."
  - "Latest stable spec version number was not pinned for this record; cite the repository commit or release you implemented against."
spec:
  resource_subtype: "open_standard"
  format: "Specification document (reStructuredText/Markdown) with per-type definitions and test cases in a Git repository"
  intended_audience: "SBOM/tooling authors, supply-chain engineers, registry and scanner implementers"
  standard_body: "package-url community"
  spec_version: null
  last_major_update: null
---

# Package URL (purl) Specification

## Overview

The Package URL (purl) specification defines a uniform string identity for software packages: `pkg:type/namespace/name@version?qualifiers#subpath`. Each package type (npm, deb, pypi, golang, docker, generically `generic`) has normalisation rules for case, encoding, and qualifiers. Purls are the identity layer inside SBOMs (including CycloneDX) and vulnerability-matching tools.

## When to use

- You need one ecosystem-neutral package identifier in SBOMs, vulnerability reports, or inventories (pkg:npm/...@version, pkg:deb/...).
- You match advisories/scanner findings to installed packages without per-ecosystem naming hacks.

## When to avoid

- You need a downloadable artifact locator (URL/registry coordinates beyond identity); purl identifies, it does not fetch.
- Your internal system already keys packages by internal IDs and no external interchange is needed.

## Installation and setup

Nothing to install for the specification itself; implement or consume purls with a library in your language, for example Python:

```bash
pip install packageurl-python
python -c "from packageurl import PackageURL; print(PackageURL.from_string('pkg:npm/%40angular/animation@12.3.1'))"
```

## Configuration and usage

Canonical purl examples across ecosystems:

```bash
pkg:npm/%40angular/animation@12.3.1
pkg:deb/debian/curl@7.50.3-1?arch=amd64&distro=jessie
pkg:pypi/django@4.2.0
```

Always percent-encode scoped npm names (`%40scope/name`) and normalise per the type rules before comparing purls as strings.

## Limitations and trade-offs

- Identity only: a purl does not guarantee a download URL or registry availability.
- Normalisation differs per type (case, qualifiers), so naive string equality misfires without a parser.
- Version semantics remain ecosystem-specific; purl standardises syntax, not versioning schemes.

## Security and trust

- Purls in published SBOMs reveal your exact dependency versions; apply your normal disclosure policy before publishing.
- Parse untrusted purls with a conforming parser rather than ad-hoc splitting — subpath/qualifier edge cases matter.

## Version notes

- No numbered latest_stable spec version is recorded; pin the commit/release your tooling implements.
- Licence expression was not pinned in this record; verify against the repository LICENSE.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official purl specification repository | github.com | 2026-12-11 |
| `ev-002` | Official purl specification document | github.com | 2026-12-11 |

**Unknowns:** Exact licence expression of the specification repository was not verified for this record on 2026-12-11; confirm in the repository before redistributing spec text. Latest stable spec version number was not pinned for this record; cite the repository commit or release you implemented against.
