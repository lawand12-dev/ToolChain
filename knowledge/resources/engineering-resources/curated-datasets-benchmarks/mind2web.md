---
schema_version: "2.0.0"
id: "resource:mind2web"
record_revision: 2
kind: "engineering_resource"
name: "Mind2Web"
aliases: ["Mind2Web benchmark"]
summary: "Benchmark of 2,350 web-agent tasks across 137 real websites for evaluating generalist LLM agents on completing tasks from natural-language instructions."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["benchmark", "evaluation", "browser-automation", "llm"]
maintainer:
  name: "OSU-NLP-Group"
  type: "community"
  url: "https://osu-nlp-group.github.io/Mind2Web/"
external_ids:
  github_repo: "OSU-NLP-Group/Mind2Web"
links:
  official_site: "https://osu-nlp-group.github.io/Mind2Web/"
  documentation: "https://github.com/OSU-NLP-Group/Mind2Web/blob/main/README.md"
  repository: "https://github.com/OSU-NLP-Group/Mind2Web"
  changelog: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed research code repository; website task-data access terms are per the repository/dataset release."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "NeurIPS 2023 spotlight benchmark for generalist web agents on real websites."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You evaluate generalist web agents on tasks/instructions drawn from real websites across many domains.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You study groundings/action prediction from recorded website trajectories rather than self-hosted replica sites.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need deterministic, resettable environments; live real websites change, so WebArena-style replicas are more reproducible.", evidence_ids: ["ev-001"]}
    - {statement: "You need enterprise ServiceNow knowledge-work tasks; that application-specific setting is WorkArena's scope, not Mind2Web's public websites.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Broad real-website generality, traded against live-site drift and less controlled evaluation conditions than replica benchmarks.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "resource:webarena", relation: "alternative_to", conditions: "Both evaluate web agents; Mind2Web uses tasks from real websites, WebArena uses self-hosted replica sites with programmatic state checks.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
  - {target_id: "tech:python", relation: "works_with", conditions: "Mind2Web evaluation/data-loading code in the official repository is Python.", status: "conditional", evidence_ids: ["ev-001"]}
  - {target_id: "resource:osworld", relation: "alternative_to", conditions: "Both evaluate agents on real tasks; Mind2Web focuses on real websites while OSWorld runs full operating-system desktops.", status: "conditional", evidence_ids: ["ev-001"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Agents operate on live websites; use a sandbox browser profile with no personal credentials and treat page content as untrusted model input."
evidence:
  - {id: "ev-001", claim: "The official OSU-NLP-Group/Mind2Web repository (MIT) publishes Mind2Web, a NeurIPS'23 benchmark for generalist web agents.", source_url: "https://github.com/OSU-NLP-Group/Mind2Web", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Mind2Web project site presents the benchmark's real-website tasks and generalist web-agent evaluation.", source_url: "https://osu-nlp-group.github.io/Mind2Web/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official Mind2Web README presents dataset, code and models for the Mind2Web paper towards a generalist agent for the web.", source_url: "https://github.com/OSU-NLP-Group/Mind2Web/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-15"}
unknowns:
  - "Exact dataset access terms for website-derived task data were not pinned beyond the repository licence for this record; confirm before redistributing data."
  - "Exact split/task counts and website availability drift over time; cite the dataset version and split you evaluated on."
spec:
  resource_subtype: "benchmark"
  format: "Real-website task dataset (natural-language instructions with website/action steps) for generalist web-agent evaluation"
  intended_audience: "Web-agent researchers, LLM evaluation engineers"
  standard_body: "OSU-NLP-Group authors"
---

# Mind2Web
## Overview
Mind2Web is a benchmark for generalist web agents, built from tasks collected across many real websites. Each item pairs a natural-language instruction with the website context and action steps needed to complete it, so it measures whether an LLM agent can operate unfamiliar sites rather than a single fixed web app. The NeurIPS 2023 spotlight release is published by OSU-NLP-Group with an MIT-licensed code repository and a project site describing the tasks.

## When to use
- You evaluate generalist web agents on tasks/instructions drawn from real websites across many domains.
- You study groundings/action prediction from recorded website trajectories rather than self-hosted replica sites.

## When to avoid
- You need deterministic, resettable environments; live real websites change, so WebArena-style replicas are more reproducible.
- You need enterprise ServiceNow knowledge-work tasks; that application-specific setting is WorkArena's scope, not Mind2Web's public websites.

## Installation and setup
Clone the official repository and follow its README for dataset download and evaluation setup; pin the commit before running:

```bash
git clone https://github.com/OSU-NLP-Group/Mind2Web.git
cd Mind2Web
ls
```

Dataset access is governed by the repository/dataset release terms, not only the MIT code licence; confirm them before downloading or redistributing data.

## Configuration and usage
Treat each task as an instruction plus website/action context, and score the agent's predicted or executed actions with the repository's evaluation code for your pinned data version:

```bash
# confirm exact data-loading and evaluation entry points in the README for your pinned commit
ls
```

Record the dataset split/version and evaluation mode with any score; live websites and task availability drift between runs.

## Limitations and trade-offs
- Broad real-website generality, traded against live-site drift and less controlled evaluation conditions than replica benchmarks.
- Recorded trajectories can age as websites redesign flows, element structure, and content.
- Public websites impose their own terms/rate limits; agents must not use personal accounts or credentials for evaluation.

## Security and trust
- Agents operate on live websites; use a sandbox browser profile with no personal credentials and treat page content as untrusted model input.
- Keep model-provider keys in environment variables; trajectories may log page content and prompts.
- Respect target-site terms and avoid state-mutating actions on real accounts/services during evaluation.

## Version notes
- No numbered latest_stable release is recorded; pin the repository commit and dataset split you used.
- Code in the official repository is MIT-licensed; dataset/website terms were not fully pinned in this record.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Mind2Web repository (MIT), NeurIPS'23 benchmark | github.com | 2026-12-11 |
| `ev-002` | Official Mind2Web project site | osu-nlp-group.github.io | 2026-12-11 |

**Unknowns:** Exact dataset access terms for website-derived task data were not pinned beyond the repository licence for this record; confirm before redistributing data. Exact split/task counts and website availability drift over time; cite the dataset version and split you evaluated on.
