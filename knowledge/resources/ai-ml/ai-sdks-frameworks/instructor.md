---
schema_version: "2.0.0"
id: "tech:instructor"
record_revision: 4
kind: "library"
name: "instructor"
aliases: []
summary: "Extract, validate, and stream structured LLM outputs in Python with Pydantic."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["python"]
external_ids: {pypi_package: "instructor", github_repo: "567-labs/instructor"}
links:
  official_site: "https://python.useinstructor.com/"
  documentation: "https://python.useinstructor.com/concepts/"
  repository: "https://github.com/567-labs/instructor"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "License section: 'MIT License - see LICENSE for details'; no price stated."
  status: verified
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.18.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.18.0", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2023-07-28"}, {major: "1", status: "current", released_at: "2024-04-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Extract, validate, and stream structured LLM outputs in Python with Pydantic."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "License terms are unverified in this record; check the registry page before adopting."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:outlines", relation: "alternative_to", status: "conditional", conditions: "Instructor extracts, validates and streams structured LLM outputs in Python with Pydantic, while Outlines provides probabilistic generative model programming.", evidence_ids: ["ev-001"]}
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:docstring-parser
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:httpx
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:regex
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:tenacity
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:anthropic-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:xmltodict
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:cohere-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:datasets
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:jsonref
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:pytest-asyncio
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-030"]
  - target_id: tech:python-dotenv
    relation: requires
    status: unknown
    evidence_ids: ["ev-031"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official LICENSE file in the 567-labs/instructor repository states the license terms governing instructor.", source_url: "https://github.com/567-labs/instructor/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.18.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official 567-labs/instructor README documents instructor installation, usage, and project features.", source_url: "https://github.com/567-labs/instructor/blob/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official 567-labs/instructor repository presents the instructor source code, documentation, and project history.", source_url: "https://github.com/567-labs/instructor", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: License section: 'MIT License - see LICENSE for details'; no price stated. (accessed 2026-12-12).", "source_url": "https://github.com/567-labs/instructor", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-005", claim: "Official pyproject.toml manifest in the 567-labs/instructor repository defines the instructor package build and metadata for version 1.18.0.", source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: "1.18.0", observed_at: "2026-12-15"}
  - id: "ev-006"
    claim: "Official 567-labs/instructor releases page publishes the 1.x release history used for tracked majors of instructor."
    source_url: "https://github.com/567-labs/instructor/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists aiohttp as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists click as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists docstring-parser as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists httpx as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists jinja2 as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists openai as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists pydantic as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists regex as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists requests as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists rich as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists tenacity as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists tqdm as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists typer as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists urllib3 as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists anthropic as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists xmltodict as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists boto3 as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists cohere as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists datasets as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists coverage as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists jsonref as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists pytest-asyncio as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists pytest-xdist as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-030"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists pytest as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-031"
    claim: "Official pyproject.toml manifest in the 567-labs/instructor repository lists python-dotenv as a instructor dependency."
    source_url: "https://github.com/567-labs/instructor/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
  - "License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption."
spec:
  package_ecosystem: "PyPI"
  package_name: "instructor"
  install_command: "pip install instructor"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Jason Liu
  type: unknown
---

# instructor

## Overview
Extract, validate, and stream structured LLM outputs in Python with Pydantic.

## When to use
- You are working on a pypi project and need: Extract, validate, and stream structured LLM outputs in Python with Pydantic.

## When to avoid
- License terms are unverified in this record; check the registry page before adopting.

## Installation and setup
```bash
pip install instructor
```

## Configuration and usage
See the upstream documentation at https://python.useinstructor.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
- License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.18.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists instructor version 1.18.0 (accessed 2026-12-12); license terms were not captured as SPDX in this record. | pypi.org/pypi/instructor/json | 2026-12-12 |
| `ev-002` | Demand evidence: 10,357,846 PyPI downloads last month (pypistats.org); named in agent-framework provider lists (docs.composio.dev). | pypistats.org/packages/instructor | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited. License SPDX was not captured from the registry during record creation; verify terms on the registry page before adoption.
