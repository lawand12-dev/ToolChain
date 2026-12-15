---
schema_version: "2.0.0"
id: tech:babyagi
record_revision: 2
kind: framework
name: BabyAGI
aliases: []
summary: Early autonomous agent experiment that loops task creation, prioritization, and execution with LLM APIs; archived demonstration code, not a maintained framework.
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags:
- open-source
- python
- agent-framework
- llm-sdk
maintainer:
  name: Yohei Nakajima
  type: individual
  url: https://github.com/yoheikikuta/babyagi
external_ids:
  github_repo: yoheikikuta/babyagi
links:
  official_site: null
  documentation: https://github.com/yoheikikuta/babyagi/blob/main/README.md
  repository: https://github.com/yoheikikuta/babyagi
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
  summary: MIT-licensed archived demonstration repository; underlying LLM API usage charges are separate.
  status: verified
platforms:
- linux
- macos
- windows
languages:
- Python
software_status:
  state: archived
  replaced_by: null
  note: BabyAGI is an early archived autonomous-agent experiment/demonstration, not an actively maintained production framework.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 0.1.4
  lts: null
  tracked_majors:
  - major: "0"
    status: "current"
    released_at: null
fit:
  use_when:
  - statement: You are studying early autonomous-agent loop designs (create, prioritize, execute tasks) in a small demonstration.
    evidence_ids:
    - ev-002
  - statement: You are prototyping loop ideas before adopting a maintained agent framework.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need a maintained, supported agent framework for production systems.
    evidence_ids:
    - ev-002
  - statement: You would run an unbounded autonomous loop without budgets, guardrails, and human review.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Historically influential loop design, but archived demo code lacks the safety, persistence, and maintenance of current frameworks.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:langgraph
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both implement agent/task loops; LangGraph is a maintained state-graph framework, BabyAGI is an archived autonomous-loop experiment.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:langchain"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "BabyAGI is an archived autonomous-agent loop experiment, while LangChain is a maintained framework for building LLM applications."
  status: "conditional"
  evidence_ids: ["ev-002"]
- target_id: "tech:autogen"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "BabyAGI is a minimal archived agent loop, while AutoGen is a maintained multi-agent framework."
  status: "conditional"
  evidence_ids: ["ev-002"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_key
  - vector_store_credentials_as_configured_in_demo
  trust_notes: Runs locally.
evidence:
- id: ev-001
  claim: yoheikikuta/babyagi is licensed under MIT and contains the BabyAGI autonomous agent demonstration code.
  source_url: https://github.com/yoheikikuta/babyagi/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: BabyAGI README describes a task-creation, task-prioritization, and task-execution loop driven by LLM API calls as an experiment.
  source_url: https://github.com/yoheikikuta/babyagi/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official yoheinakajima/babyagi_archive README identifies itself as an archive of the original BabyAGI repo and describes its task create/prioritize/execute objective."
  source_url: "https://github.com/yoheinakajima/babyagi_archive/blob/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Exact latest stable version was not pinned during this verification; check the official package or repository releases.
- No maintained packaged release was pinned here; BabyAGI is archived example code.
spec:
  domain: autonomous_agent_experiment
  primary_languages:
  - Python
  rendering_or_execution_model: 'Script loop: create tasks, prioritize them, execute with LLM calls, repeat'
  install_command: git clone https://github.com/yoheikikuta/babyagi
  routing_model: task_queue_loop
  deployment_targets:
  - in_process
  built_in_capabilities:
  - task_creation
  - task_prioritization
  - task_execution
  starter_cli: null
---

# BabyAGI

## Overview
BabyAGI is an early autonomous-agent experiment demonstrating a loop of creating, prioritizing, and executing tasks with LLM API calls. The repository is archived demonstration code that influenced later agent frameworks, not a maintained production framework.

## When to use
- You are studying early autonomous-agent loop designs (create, prioritize, execute tasks) in a small demonstration.
- You are prototyping loop ideas before adopting a maintained agent framework.

## When to avoid
- You need a maintained, supported agent framework for production systems.
- You would run an unbounded autonomous loop without budgets, guardrails, and human review.

## Installation and setup
Clone the archived demonstration repository:

```bash
git clone https://github.com/yoheikikuta/babyagi
```

## Configuration and usage
Configure LLM (and optional vector store) credentials in the environment per the README before any run, and impose iteration/token budgets. Treat it as study/demo code.

```text
# Configure API keys per cloned README; do not run unbounded loops
```

## Limitations and trade-offs
- Archived demo: no maintenance, production safeguards, or support. Autonomous loops need explicit budgets and human oversight.

## Security and trust
- Runs locally.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | yoheikikuta/babyagi is licensed under MIT and contains the BabyAGI autonomous ag | Official primary source | 2026-12-11 |
| `ev-002` | BabyAGI README describes a task-creation, task-prioritization, and task-executio | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
