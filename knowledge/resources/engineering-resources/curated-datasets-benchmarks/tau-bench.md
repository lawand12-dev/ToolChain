---
schema_version: "2.0.0"
id: "resource:tau-bench"
record_revision: 2
kind: "engineering_resource"
name: "τ-bench"
aliases: ["tau-bench", "tau bench"]
summary: "Benchmark simulating tool-agent-user conversations in domains such as retail and airline, scoring task completion against policy and database state."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "llm", "testing"]
maintainer:
  name: "Sierra Research"
  type: "company"
  url: "https://github.com/sierra-research"
external_ids:
  github_repo: "sierra-research/tau-bench"
links:
  official_site: null
  documentation: "https://github.com/sierra-research/tau-bench/blob/main/README.md"
  repository: "https://github.com/sierra-research/tau-bench"
  changelog: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public research benchmark repository; exact licence expression was not pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Tool-agent-user interaction benchmark with simulated users, domain policies, tools, and database-state checks."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "You evaluate conversational agents that must use tools, follow domain policy, and complete tasks with a simulated user.", evidence_ids: ["ev-002"]}
    - {statement: "You need final database-state/policy verification rather than judging conversation text alone.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need a coding-agent benchmark; tau-bench domains are customer-service style tool-use conversations, not software repos.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot run a user-simulator model/budget; scores depend on the simulated user as well as the agent under test.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "End-to-end task success under policy constraints, traded against simulator-model sensitivity and run cost.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "tau-bench environments, agents, and evaluators are implemented in Python.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "resource:swe-bench", relation: "alternative_to", conditions: "Both are benchmarks for AI agents; tau-bench simulates customer-service tool conversations while SWE-bench evaluates coding tasks in repositories.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "resource:squad", relation: "alternative_to", conditions: "Both are evaluation benchmarks; tau-bench scores multi-turn tool use against database state while SQuAD scores extractive answer spans.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write"]
  trust_notes: "Benchmark tools mutate only simulated databases, but agents call configured model APIs; sandbox runs, protect API keys, and never point benchmark agents at production systems."
evidence:
  - {id: "ev-001", claim: "The official sierra-research/tau-bench repository publishes the tau-bench tool-agent-user interaction benchmark environments and evaluation code.", source_url: "https://github.com/sierra-research/tau-bench", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The tau-bench paper describes benchmarking tool-agent-user interaction in real-world domains.", source_url: "https://arxiv.org/abs/2406.12045", source_tier: "tier1_official_primary", version_scope: "paper", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official LICENSE file in sierra-research/tau-bench states the MIT License terms.","source_url":"https://raw.githubusercontent.com/sierra-research/tau-bench/main/LICENSE","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official repository is listed under the MIT license (LICENSE file present), per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/sierra-research/tau-bench", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact licence expression for code and task data was not pinned for this record on 2026-12-11; confirm in the repository before redistributing tasks."
  - "Latest stable benchmark revision/domain set was not pinned for this record; cite the tau-bench commit and domains you scored."
spec:
  resource_subtype: "benchmark"
  format: "Interactive agent benchmark (simulated user, domain tools/policies, database-state reward) with Python environments"
  intended_audience: "Agent/LLM researchers, conversational-AI engineers, evaluation engineers"
  standard_body: "Sierra Research"
---

# τ-bench
## Overview
τ-bench is a benchmark for tool-agent-user interaction in real-world domains such as retail and airline. A tested agent converses with a simulated user, calls domain tools, and must follow stated policies; success is checked against the resulting database state rather than by surface text similarity. It measures whether an agent can complete multi-turn service tasks correctly under constraints.

## When to use
- You evaluate conversational agents that must use tools, follow domain policy, and complete tasks with a simulated user.
- You need final database-state/policy verification rather than judging conversation text alone.

## When to avoid
- You need a coding-agent benchmark; tau-bench domains are customer-service style tool-use conversations, not software repos.
- You cannot run a user-simulator model/budget; scores depend on the simulated user as well as the agent under test.

## Installation and setup
Clone the official repository and follow its README for domain/environment setup and model API configuration (Python required):

```bash
git clone https://github.com/sierra-research/tau-bench.git
cd tau-bench
ls
```

## Configuration and usage
Configure both the agent under test and the user-simulator model exactly as the README prescribes for your pinned commit, then run tasks per domain and report pass^k-style consistency across repeated trials where used:

```bash
# confirm exact runner commands/model arguments in the README for your pinned commit
ls
```

Never compare scores obtained with different simulator models, prompts, or policy versions without disclosing the change.

## Limitations and trade-offs
- Simulated users can be cooperative, repetitive, or brittle in ways real customers are not.
- Results are sensitive to simulator model choice and sampling randomness; single-run scores are noisy.
- Retail/airline-style policies do not transfer automatically to your own service domain.

## Security and trust
- Keep benchmark agents sandboxed to simulated databases; never connect them to production customer systems.
- Protect model API keys in environment variables and review task/tool code before executing it locally.

## Version notes
- No numbered latest_stable release is recorded; pin the repository commit, domains, and simulator model you scored.
- Licence expression was not pinned in this record; verify it in the repository before redistributing tasks.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official tau-bench repository and environments | github.com | 2026-12-11 |
| `ev-002` | Tau-bench paper on tool-agent-user interaction | arxiv.org | 2026-12-11 |

**Unknowns:** Exact licence expression for code and task data was not pinned for this record on 2026-12-11; confirm in the repository before redistributing tasks. Latest stable benchmark revision/domain set was not pinned for this record; cite the tau-bench commit and domains you scored.
