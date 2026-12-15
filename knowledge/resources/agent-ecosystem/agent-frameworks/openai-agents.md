---
schema_version: "2.0.0"
id: "tech:openai-agents"
record_revision: 2
kind: "framework"
name: "OpenAI Agents SDK (TS)"
aliases: []
summary: "The OpenAI Agents SDK is a lightweight yet powerful framework for building multi-agent workflows."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@openai/agents", github_repo: "openai/openai-agents-js"}
links:
  official_site: "https://openai.github.io/openai-agents-js/"
  documentation: "https://openai.github.io/openai-agents-js/guides/quickstart/"
  repository: "https://github.com/openai/openai-agents-js"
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
  note: "Listed on the npm registry at version 0.23.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.23.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2025-10-17"}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: The OpenAI Agents SDK is a lightweight yet powerful framework for building multi-agent workflows."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:zod
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The @openai/agents packages/agents manifest is the TypeScript OpenAI Agents SDK package in the openai-agents-js repository."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:langchain"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "OpenAI Agents SDK provides multi-agent workflows on OpenAI models while LangChain is a provider-agnostic LLM application framework; both orchestrate model and tool calls."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official openai/openai-agents-js LICENSE states MIT license terms under OpenAI copyright.", source_url: "https://raw.githubusercontent.com/openai/openai-agents-js/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official packages/agents/package.json describes @openai/agents as a lightweight yet powerful framework for building multi-agent workflows.", source_url: "https://raw.githubusercontent.com/openai/openai-agents-js/HEAD/packages/agents/package.json", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-003"
    claim: "Official packages/agents/package.json lists author OpenAI for @openai/agents."
    source_url: "https://raw.githubusercontent.com/openai/openai-agents-js/HEAD/packages/agents/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official openai/openai-agents-js releases page publishes the Agents SDK release history used to track current majors."
    source_url: "https://github.com/openai/openai-agents-js/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official packages/agents/package.json declares peerDependency zod ^4.0.0 for @openai/agents."
    source_url: "https://raw.githubusercontent.com/openai/openai-agents-js/HEAD/packages/agents/package.json"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/openai/openai-agents-js). README for openai/openai-agents-js describes “The OpenAI Agents SDK is a lightweight yet powerful framework for building multi-agent work…'
    source_url: https://github.com/openai/openai-agents-js
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-007"
    claim: "Official LangChain GitHub repository describes LangChain as a framework for building applications powered by large language models."
    source_url: "https://github.com/langchain-ai/langchain"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: openai
  type: company
  url: https://github.com/openai
spec:
  domain: multi_agent_framework
  primary_languages:
    - TypeScript
  rendering_or_execution_model: Lightweight framework for multi-agent workflows and voice agents with handoffs and guardrails
  install_command: npm install @openai/agents
  routing_model: agent_handoffs
  deployment_targets: []
  built_in_capabilities:
    - multi_agent_handoffs
    - guardrails
    - tracing
    - tool_use
  starter_cli: null
---

# OpenAI Agents SDK (TS)

## Overview
The OpenAI Agents SDK is a lightweight yet powerful framework for building multi-agent workflows.

## When to use
- You are working on a npm project and need: The OpenAI Agents SDK is a lightweight yet powerful framework for building multi-agent workflows.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @openai/agents
```

## Configuration and usage
See the upstream documentation at https://openai.github.io/openai-agents-js/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.23.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @openai/agents version 0.23.2 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@openai%2fagents | 2026-12-12 |
| `ev-002` | Demand evidence: 2,236,796 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@openai%2Fagents | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
