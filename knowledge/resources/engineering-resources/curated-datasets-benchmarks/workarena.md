---
schema_version: "2.0.0"
id: "resource:workarena"
record_revision: 2
kind: "engineering_resource"
name: "WorkArena"
aliases: ["WorkArena benchmark", "ServiceNow WorkArena"]
summary: "Benchmark of web-agent tasks based on common knowledge-work workflows in a ServiceNow instance, for evaluating autonomous agents on enterprise service tasks."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "browser-automation", "llm"]
maintainer:
  name: "ServiceNow"
  type: "company"
  url: "https://www.servicenow.com"
external_ids:
  github_repo: "ServiceNow/WorkArena"
links:
  official_site: "https://servicenow.github.io/WorkArena/"
  documentation: "https://github.com/ServiceNow/WorkArena/blob/HEAD/README.md"
  repository: "https://github.com/ServiceNow/WorkArena"
  changelog: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Public research code/data release; exact task-data licence and ServiceNow instance costs were not pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Research benchmark asking how capable web agents are at solving common knowledge-work tasks in ServiceNow."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 0.5.3
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You evaluate web agents on enterprise knowledge-work tasks executed inside a ServiceNow instance rather than public websites.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You compare agent scaffolds on realistic service-desk/style workflows with programmatic task completion checks.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need a public-website navigation benchmark without a ServiceNow instance; WebArena or Mind2Web cover that setting.", evidence_ids: ["ev-001"]}
    - {statement: "You need repository coding-agent evaluation; WorkArena tasks are web knowledge-work flows, not software issues.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Realistic enterprise workflows in the target application, traded against ServiceNow instance setup and bespoke task configuration.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:webarena", relation: "alternative_to", conditions: "Both evaluate web agents with programmatic checks; WorkArena runs tasks in a ServiceNow instance, WebArena on self-hosted replica sites.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:python", relation: "works_with", conditions: "WorkArena task/evaluation code is Python.", status: "conditional", evidence_ids: ["ev-001"]}
  - target_id: "resource:big-bench"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "WorkArena and BIG-bench are both benchmarks; WorkArena evaluates web agents on knowledge-work tasks while BIG-bench measures language-model capabilities across many tasks."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Agents act on ServiceNow instance state by design; run only a disposable evaluation instance, never production data or credentials."
evidence:
  - {id: "ev-001", claim: "The official ServiceNow/WorkArena repository publishes WorkArena, asking how capable web agents are at solving common knowledge-work tasks.", source_url: "https://github.com/ServiceNow/WorkArena", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official WorkArena project site presents the benchmark and its web-agent tasks in ServiceNow environments.", source_url: "https://servicenow.github.io/WorkArena/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official ServiceNow/WorkArena LICENSE file at HEAD is the Apache License, Version 2.0 text.", source_url: "https://raw.githubusercontent.com/ServiceNow/WorkArena/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: LICENSE file is Apache License Version 2.0; repo setup notes a ServiceNow instance is needed to run it, per official repo/LICENSE. (accessed 2026-12-12).", "source_url": "https://raw.githubusercontent.com/ServiceNow/WorkArena/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official ServiceNow/WorkArena release v0.5.3 confirms WorkArena version 0.5.3."
    source_url: "https://github.com/ServiceNow/WorkArena/releases/tag/v0.5.3"
    source_tier: "tier1_official_primary"
    version_scope: "0.5.3"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official google/BIG-bench repository publishes the Beyond the Imitation Game benchmark for measuring language-model capabilities."
    source_url: "https://github.com/google/BIG-bench"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence/access terms for task data and code were not pinned for this record on 2026-12-11; confirm in the repository before redistributing tasks."
  - "Exact task set/count varies by release; cite the repository commit and task configuration you evaluated on."
spec:
  resource_subtype: "benchmark"
  format: "Web-agent task suite executed against a ServiceNow instance (task configurations plus programmatic evaluators)"
  intended_audience: "Web-agent researchers, enterprise AI evaluation engineers"
  standard_body: "ServiceNow WorkArena authors"
---

# WorkArena
## Overview
WorkArena is a benchmark asking how capable web agents are at solving common knowledge-work tasks. Instead of public websites or replica sites, its tasks run inside a ServiceNow instance, reflecting enterprise service workflows an agent must complete through the real application UI and state. The official repository publishes the task/evaluation code, and the project site presents the benchmark for web-agent researchers.

## When to use
- You evaluate web agents on enterprise knowledge-work tasks executed inside a ServiceNow instance rather than public websites.
- You compare agent scaffolds on realistic service-desk/style workflows with programmatic task completion checks.

## When to avoid
- You need a public-website navigation benchmark without a ServiceNow instance; WebArena or Mind2Web cover that setting.
- You need repository coding-agent evaluation; WorkArena tasks are web knowledge-work flows, not software issues.

## Installation and setup
Clone the official repository and follow its README for the ServiceNow instance and task setup; pin the commit before running evaluations:

```bash
git clone https://github.com/ServiceNow/WorkArena.git
cd WorkArena
ls
```

You need a disposable ServiceNow instance configured per the repository documentation; production instances must not be used for agent tasks.

## Configuration and usage
Treat each task as a goal in the ServiceNow instance plus a programmatic completion check on resulting state. Confirm exact entry points, credentials handling, and task-config selection in the README for your pinned commit:

```bash
# confirm exact run commands and instance configuration in the README for your pinned commit
ls
```

Report the WorkArena commit, task configuration, and instance setup with scores; results are not comparable across differently configured instances.

## Limitations and trade-offs
- Realistic enterprise workflows in the target application, traded against ServiceNow instance setup and bespoke task configuration.
- Scores measure ServiceNow-specific knowledge work, so they do not transfer directly to consumer-web or coding-agent claims.
- Task-set and instance details drift between releases; pin commits/configurations for comparable runs.

## Security and trust
- Agents act on ServiceNow instance state by design; run only a disposable evaluation instance, never production data or credentials.
- Keep instance and model-provider credentials in environment variables and out of committed configs or trajectories.
- Review task/instance setup scripts before execution and reset instance state between evaluation batches.

## Version notes
- No numbered latest_stable release is recorded; pin the repository commit and task configuration you used.
- Licence/access terms were not pinned in this record; verify them in the repository before redistributing tasks.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official ServiceNow/WorkArena repository and benchmark purpose | github.com | 2026-12-11 |
| `ev-002` | Official WorkArena project site | servicenow.github.io | 2026-12-11 |

**Unknowns:** Exact licence/access terms for task data and code were not pinned for this record on 2026-12-11; confirm in the repository before redistributing tasks. Exact task set/count varies by release; cite the repository commit and task configuration you evaluated on.
