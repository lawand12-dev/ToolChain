---
schema_version: "2.0.0"
id: "tech:langchain-langgraph"
record_revision: 2
kind: "framework"
name: "@langchain/langgraph"
aliases: []
summary: "Low-level orchestration framework from LangChain for long-running, stateful agents."
primary_category: "agent-ecosystem"
subcategory: "agent-frameworks"
tags: ["open-source"]
external_ids: {npm_package: "@langchain/langgraph", github_repo: "langchain-ai/langgraphjs"}
links:
  official_site: null
  documentation: https://docs.langchain.com/oss/javascript/langgraph/
  repository: "https://github.com/langchain-ai/langgraphjs"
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
  note: "Listed on the npm registry at version 1.8.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.8.0", lts: null, tracked_majors: [{major: "1", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You are working on a npm project and need: Low-level orchestration framework from LangChain for long-running, stateful agents."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:langchain", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "The repository states that LangChain provides integrations and composable components while the LangGraph library enables agent orchestration on top of them.", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:langgraph", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are LangGraph low-level orchestration frameworks for stateful agents, with the JavaScript package described as a low-level orchestration framework for building stateful agents per the evidence and the LangGraph catalog record…", "status": "verified", "evidence_ids": ["ev-003"]}
  - {"target_id": "tech:openai-agents-sdk", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are agent orchestration frameworks; LangGraph.js provides graph-based stateful workflows while the OpenAI Agents SDK provides OpenAI-native agent loops and handoffs.", "status": "conditional", "evidence_ids": ["ev-003"]}
security: {execution_model: "local_code", osv_ecosystem: "npm", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "Official langchain-ai/langgraphjs LICENSE file states the MIT license terms.", "source_url": "https://raw.githubusercontent.com/langchain-ai/langgraphjs/HEAD/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-002", "claim": "Official LangGraph documentation describes the JavaScript LangGraph library for building stateful agents.", "source_url": "https://docs.langchain.com/oss/javascript/langgraph/overview", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-15"}
  - {"id": "ev-003", "claim": "works_with tie to tech:langchain documented: The repository states that LangChain provides integrations and composable components while the LangGraph library enables agent orchestration on top of them.", "source_url": "https://github.com/langchain-ai/langgraphjs", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official langchain-ai/langgraphjs repository contains the JavaScript and TypeScript LangGraph implementation."
    source_url: "https://github.com/langchain-ai/langgraphjs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: spec backfilled from official docs/README (source: https://github.com/langchain-ai/langgraphjs). README for langchain-ai/langgraphjs describes “Low-level orchestration framework from LangChain for long-running, stateful agents.”; mod…'
    source_url: https://github.com/langchain-ai/langgraphjs
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
maintainer:
  name: langchain-ai
  type: company
  url: https://github.com/langchain-ai
spec:
  domain: agent_orchestration_framework
  primary_languages:
    - TypeScript
  rendering_or_execution_model: Low-level graph framework for long-running stateful agents with nodes, edges, checkpointing and human-in-the-loop
  install_command: npm install @langchain/langgraph
  routing_model: graph_nodes_and_edges
  deployment_targets: []
  built_in_capabilities:
    - stateful_graphs
    - checkpointing
    - persistence
    - human_in_the_loop
  starter_cli: null
---

# @langchain/langgraph

## Overview
Low-level orchestration framework from LangChain for long-running, stateful agents.

## When to use
- You are working on a npm project and need: Low-level orchestration framework from LangChain for long-running, stateful agents.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
npm install @langchain/langgraph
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
- Latest stable recorded at creation: 1.8.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | npm registry lists @langchain/langgraph version 1.8.0 under license MIT (accessed 2026-12-12). | registry.npmjs.org/@langchain%2flanggraph | 2026-12-12 |
| `ev-002` | Demand evidence: 5,783,042 npm downloads in week 2026-12-05 to 2026-12-11 (api.npmjs.org). | api.npmjs.org/downloads/point/last-week/@langchain%2Flanggraph | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
