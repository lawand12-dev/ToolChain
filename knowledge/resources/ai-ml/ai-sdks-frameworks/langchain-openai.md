---
schema_version: 2.0.0
id: tech:langchain-openai
record_revision: 5
kind: library
name: '@langchain/openai'
aliases: []
summary: The @langchain/openai package contains the LangChain.js integrations for OpenAI through their SDK, including the ChatOpenAI class for OpenAI models.
primary_category: ai-ml
subcategory: ai-sdks-frameworks
tags:
  - open-source
external_ids:
  npm_package: '@langchain/openai'
  github_repo: langchain-ai/langchainjs
links:
  official_site: null
  documentation: https://github.com/langchain-ai/langchainjs/tree/main/libs/providers/langchain-openai/
  repository: https://github.com/langchain-ai/langchainjs
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: MIT licensed open-source package.
  status: verified
  evidence_ids:
    - ev-001
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: Listed on the npm registry at version 1.8.8 (accessed 2026-12-12); maintenance cadence not independently verified.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 1.8.8
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: '2023-11-23'
    - major: '1'
      status: current
      released_at: '2025-10-17'
fit:
  use_when:
    - statement: 'You are working on a npm project and need: OpenAI integrations for LangChain.js.'
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:openai-api
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: The package contains LangChain.js integrations for OpenAI through their SDK, including ChatOpenAI for interfacing with OpenAI models.
    status: verified
    evidence_ids:
      - ev-003
  - target_id: tech:langchain-core
    relation: requires
    source_version_range: null
    target_version_range: null
    conditions: The package README states that this package, along with the main LangChain package, depends on @langchain/core and that all packages should share the same instance.
    status: verified
    evidence_ids:
      - ev-003
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids:
      - ev-007
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required: []
  trust_notes: 'Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.'
evidence:
  - id: ev-001
    claim: Official langchain-ai/langchainjs libs/providers/langchain-openai/package.json at @langchain/openai@1.8.8 lists @langchain/openai version 1.8.8 under the MIT license.
    source_url: https://github.com/langchain-ai/langchainjs/blob/%40langchain/openai@1.8.8/libs/providers/langchain-openai/package.json
    source_tier: tier1_official_primary
    version_scope: 1.8.8
    observed_at: '2026-12-15'
  - id: ev-002
    claim: Official langchain-ai/langchainjs release @langchain/openai@1.8.8 confirms @langchain/openai version 1.8.8.
    source_url: https://github.com/langchain-ai/langchainjs/releases/tag/@langchain/openai@1.8.8
    source_tier: tier1_official_primary
    version_scope: 1.8.8
    observed_at: '2026-12-15'
  - id: ev-003
    claim: 'integrates_with tie to tech:openai-api documented: The package contains LangChain.js integrations for OpenAI through their SDK, including ChatOpenAI for interfacing with OpenAI models.'
    source_url: https://www.npmjs.com/package/@langchain/openai
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-004
    claim: Official langchain-ai/langchainjs libs/providers/langchain-openai/package.json at @langchain/openai@1.8.8 defines ESM and CJS entry points for @langchain/openai through its module/import and main/require fields.
    source_url: https://github.com/langchain-ai/langchainjs/blob/%40langchain/openai@1.8.8/libs/providers/langchain-openai/package.json
    source_tier: tier1_official_primary
    version_scope: 1.8.8
    observed_at: '2026-12-15'
  - id: ev-005
    claim: Official langchain-ai/langchainjs directory at libs/providers/langchain-openai is the @langchain/openai package documentation and source directory linked from the package.
    source_url: https://github.com/langchain-ai/langchainjs/tree/main/libs/providers/langchain-openai/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-006
    claim: Official langchain-ai/langchainjs repository hosts the @langchain/openai package source under libs/providers/langchain-openai.
    source_url: https://github.com/langchain-ai/langchainjs
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-007
    claim: Official langchain-ai/langchainjs libs/providers/langchain-openai/package.json at @langchain/openai@1.8.8 lists zod ^4.6.6 as a dependency of @langchain/openai.
    source_url: https://github.com/langchain-ai/langchainjs/blob/%40langchain/openai@1.8.8/libs/providers/langchain-openai/package.json
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-008
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/langchain-ai/langchainjs). README at libs/providers/langchain-openai/README.md: ''This package contains the LangChain.js integrations for OpenAI through their SDK.'' and ''…'
    source_url: https://github.com/langchain-ai/langchainjs
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
spec:
  package_ecosystem: npm
  package_name: '@langchain/openai'
  install_command: npm install @langchain/openai
  module_formats:
    - esm
    - cjs
maintainer:
  name: lc-oss-admin
  type: unknown
---

# @langchain/openai

## Overview
OpenAI integrations for LangChain.js.

## When to use
- You are working on a npm project and need: OpenAI integrations for LangChain.js.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @langchain/openai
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
- Latest stable recorded at creation: 1.8.8 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @langchain/openai version 1.8.8 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@langchain%2fopenai | 2026-12-12 |
| `ev-002` | Demand evidence: 5,867,061 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@langchain%2Fopenai | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
