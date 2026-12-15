---
schema_version: "2.0.0"
id: "resource:webarena"
record_revision: 3
kind: "engineering_resource"
name: "WebArena"
aliases: ["WebArena benchmark"]
summary: "Apache-2.0 open benchmark of long-horizon web tasks on self-hosted replica sites (shopping, forums, CMS, maps, email) for evaluating autonomous web agents end-to-end."
primary_category: "engineering-resources"
subcategory: "curated-datasets-benchmarks"
tags: ["open-source", "benchmark", "browser-automation", "evaluation", "python", "evidence-first"]
maintainer:
  name: "WebArena Contributors (CMU et al.)"
  type: "community"
  url: "https://github.com/web-arena-x/webarena"
external_ids:
  github_repo: "web-arena-x/webarena"
  context7_id: "/web-arena-x/webarena"
links:
  official_site: null
  documentation: https://webarena.dev
  repository: "https://github.com/web-arena-x/webarena"
  changelog: "https://github.com/web-arena-x/webarena/releases"
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source benchmark and replica site environments; model API usage for evaluated agents is billed by each provider."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "browser", "cloud"]
languages: ["Python", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Maintained by the WebArena project; v0.2.0 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 120
versions:
  scheme: "semver"
  latest_stable: "0.2.0"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You are evaluating browser/web agents on long-horizon tasks (multi-page shopping, forum, CMS, map, and email workflows) with deterministic state-based scoring."
      evidence_ids: ["ev-002"]
    - statement: "You want a reproducible, self-hosted replica web environment instead of testing agents against live third-party sites."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need coding-agent evaluation on repositories (use SWE-bench) or general foundation-model metrics (use HELM)."
      evidence_ids: ["ev-002"]
    - statement: "You cannot host the replica sites (Docker services for shop/forum/CMS/gitlab-like apps) in your evaluation environment."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Realistic long-horizon tasks with programmatic success checks trade off against heavy environment setup (multiple self-hosted site services) per run."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:playwright"
    relation: "works_with"
    source_version_range: ">=0.2"
    target_version_range: ">=1.40"
    conditions: "WebArena agents drive the replica sites through browser automation; Playwright-class browser control is the typical execution substrate."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "resource:swe-bench"
    relation: "alternative_to"
    source_version_range: ">=0.2"
    target_version_range: null
    conditions: "Both are agent benchmarks with deterministic scoring; WebArena targets web navigation/tasks, SWE-bench targets repo issue resolution."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "resource:helm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both benchmark autonomous agents, with WebArena evaluating web navigation tasks and HELM evaluating broad model capabilities."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: 4.2
  permissions_required: ["docker_daemon", "filesystem_write", "outbound_https"]
  trust_notes: "Run replica sites only on isolated evaluation networks: agents exercise real HTTP/state-mutating flows, and site credentials for the benchmark must never be reused elsewhere."
evidence:
  - id: "ev-001"
    claim: "WebArena v0.2.0 is published on GitHub under Apache-2.0."
    source_url: "https://github.com/web-arena-x/webarena/releases/tag/v0.2.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.2.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The WebArena repository documents self-hosted replica sites (e-commerce, forum, CMS, maps, email), task configurations, agent examples, and programmatic evaluation."
    source_url: "https://github.com/web-arena-x/webarena"
    source_tier: "tier1_official_primary"
    version_scope: "0.2.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for WebArena lists versioned releases and changes."
    source_url: "https://github.com/web-arena-x/webarena/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.2.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository README for WebArena describes installation, features, and usage."
    source_url: "https://github.com/web-arena-x/webarena/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "0.2.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official web-arena-x/webarena GitHub repository documents WebArena setup, self-hosted replica sites, task configurations, and evaluation workflows (accessed 2026-12-15)."
    source_url: "https://github.com/web-arena-x/webarena"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Replica-site Docker image versions must match the benchmark release you run; take image tags from the v0.2.0 release notes/installation docs."
spec:
  resource_subtype: "benchmark"
  format: "Task configs + self-hosted replica web environments (Docker) with programmatic state-based evaluators"
  intended_audience: "Web-agent researchers, AI engineers evaluating browser agents"
  standard_body: "WebArena project contributors (web-arena-x)"
  spec_version: "0.2.0"
---

# WebArena

## Overview
WebArena is an Apache-2.0 benchmark for autonomous web agents. Instead of live websites, it provides self-hosted replicas of common web applications — an e-commerce store, a Reddit-like forum, a CMS, a map service, email clients, and a GitLab-like dev platform — populated with realistic data. Each task is a natural-language goal (for example, ordering a specific product variant or moderating a forum post) that may take dozens of browser steps across pages, forms, and tabs. Success is scored programmatically from final environment state (database/cart/forum state), not from the agent's prose, which makes scores reproducible and hard to game with confident-sounding text.

## When to use
- Comparing web-agent scaffolds (browser-use loops, vision-grounded agents, tool-using planners) on identical long-horizon tasks.
- Generating trajectory data for web-navigation training inside safe replica sites.
- Regression suites for changes to your own browser-agent stack.

## When to avoid
- Coding or general LLM benchmarks (SWE-bench / HELM cover those).
- Environments where you cannot run the replica-site Docker stack, or where live-site fidelity matters more than reproducibility.

## Installation and setup
Clone the pinned release and install the Python environment, then bring up the replica sites per the release installation guide:

```bash
git clone --branch v0.2.0 https://github.com/web-arena-x/webarena.git
cd webarena
pip install -r requirements.txt
```

Launch the site services (shopping, forum, CMS, etc.) on your evaluation host/network and configure their URLs in the task environment config before running agents.

## Configuration and usage
Run an agent against a task config; the harness drives the browser, records the trajectory, and evaluates final state:

```bash
export OPENAI_API_KEY="sk-..."   # your agent model's provider key, via environment only
python run.py \
  --task-configuration-file evaluation_examples/test.raw.json \
  --evaluator-type arbitrary \
  --agent-class-name BrowserAgent
```

Inspect per-task success/failure and the recorded action trajectory to classify failures (navigation loops, grounding errors, premature stops) instead of relying on aggregate scores alone.

## Limitations and trade-offs
- Heavy setup: five-plus stateful site services must be hosted, seeded, and reset between runs.
- Replica fidelity differs from the live web (auth flows, ads, anti-bot systems are absent by design).
- Long tasks are token-expensive; full-set runs with frontier models cost real API spend.

## Security and trust
- Host replica sites only on isolated evaluation networks; benchmark credentials are well-known and must never be reused.
- Agents take state-mutating actions by design — keep the environment disposable and snapshot/reset it between task batches.
- Treat task instructions and site content as untrusted model input during eval design.

## Version notes
- `v0.2.0` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0).
- Site Docker images and task configs version with the benchmark; pin all three together for comparable scores.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.2.0` and `Apache-2.0` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Replica sites, task configs, programmatic evaluation | WebArena repository | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Repository README | GitHub repository | 2026-12-11 |

**Unknowns:** Replica-site image tags must be taken from the v0.2.0 installation docs.
