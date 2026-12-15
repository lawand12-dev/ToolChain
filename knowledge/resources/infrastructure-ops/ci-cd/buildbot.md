---
schema_version: "2.0.0"
id: "tech:buildbot"
record_revision: 2
kind: "developer_tool"
name: "Buildbot"
aliases: []
summary: "Python-based continuous-integration framework with a master coordinating schedulers/builders and workers executing build/test/release steps, configured in Python and reported via web UI/reporters."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "ci-cd", "python", "self-hosted"]
maintainer:
  name: "Buildbot contributors"
  type: "community"
  url: "https://buildbot.net"
external_ids:
  github_repo: "buildbot/buildbot"
links:
  official_site: "https://buildbot.net"
  documentation: "https://docs.buildbot.net/"
  repository: "https://github.com/buildbot/buildbot"
  changelog: "https://github.com/buildbot/buildbot/releases"
  pricing: null
  security_advisories: "https://github.com/buildbot/buildbot/security/advisories"
license:
  spdx: "GPL-2.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0 open-source framework free to self-host; worker machines, hosting, and support are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "GPL-2.0 upstream; master and worker components are pip-installed and should be version-pinned together."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "4.3.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-01-02'
    - major: '1'
      status: eol
      released_at: '2018-02-11'
      snapshot_path: "knowledge/versions/tech-buildbot/1.md"
      migration_url: "https://api.github.com/repos/buildbot/buildbot/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2019-02-02'
      snapshot_path: "knowledge/versions/tech-buildbot/2.md"
      migration_url: "https://api.github.com/repos/buildbot/buildbot/releases?per_page=100&page=1"
    - major: '3'
      status: unknown
      released_at: '2021-03-08'
    - major: '4'
      status: current
      released_at: '2024-06-24'
fit:
  use_when:
    - statement: "You want a self-hosted, programmable (Python) CI master/worker system for complex build/test/release matrices across machines you operate."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a hosted SaaS CI with marketplace actions and zero master/worker operations, or tiny one-repo pipelines a hosted service already covers."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Highly programmable self-hosted CI across your own workers, traded against operating masters/workers, upgrades, and Python configuration as production code."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Buildbot polls/webhooks Git (and other SCMs) via change sources/schedulers to trigger builds on new revisions."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Workers can run steps/builds inside Docker (including Docker latent workers) for isolated, reproducible build environments."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Buildbot is a self-hosted continuous integration framework while GitHub Actions is GitHub hosted CI/CD; both automate build and test pipelines, with Buildbot running on your own masters and workers."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "worker_credentials", "scm_credentials", "outbound_network"]
  trust_notes: "The master dispatches steps to workers that execute checked-out code: authenticate workers, isolate them from secrets/production networks, and treat master.cfg plus build definitions as privileged code."
evidence:
  - id: "ev-001"
    claim: "The buildbot/buildbot repository LICENSE is the GNU General Public License version 2 text."
    source_url: "https://github.com/buildbot/buildbot/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Buildbot documentation covers masters/workers, master.cfg configuration, schedulers/builders/steps, change sources, reporters, and deployment."
    source_url: "https://docs.buildbot.net/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official buildbot/buildbot release v4.3.0 publishes Buildbot version 4.3.0."
    source_url: "https://github.com/buildbot/buildbot/releases/tag/v4.3.0"
    source_tier: "tier1_official_primary"
    version_scope: "4.3.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official buildbot/buildbot releases page publishes the Buildbot release history used for tracked majors."
    source_url: "https://github.com/buildbot/buildbot/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official buildbot/buildbot releases page lists Buildbot releases with their publication dates."
    source_url: "https://github.com/buildbot/buildbot/releases"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official GitHub documentation describes GitHub Actions as a continuous integration and continuous delivery platform to automate build, test, and deployment pipelines."
    source_url: "https://docs.github.com/en/actions/about-github-actions/understanding-github-actions"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Buildbot release numbers are not pinned here; check buildbot/buildbot releases and pin master/worker versions together."
spec:
  interface: "daemon"
  install_methods: ["pip install buildbot (master)", "pip install buildbot-worker (worker)"]
  primary_workflows: ["master/worker continuous integration", "scheduled and triggered build/test steps", "release builds across worker matrices", "web UI status and reporters"]
  config_files: ["master.cfg (Python)", "worker configuration/credentials"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Buildbot

## Overview
Buildbot is a GPL-2.0 Python continuous-integration framework: a master server (configured by `master.cfg`) watches change sources, schedules builds, and dispatches steps to workers that check out code and run builds/tests/releases; results surface in its web UI and reporters (email, chat, GitHub status, etc.). It is the self-hosted, programmable alternative when pipelines need custom worker topologies.

## When to use
- You want a self-hosted, programmable (Python) CI master/worker system for complex build/test/release matrices across machines you operate.

## When to avoid
- You want a hosted SaaS CI with marketplace actions and zero master/worker operations, or tiny one-repo pipelines a hosted service already covers.

## Installation and setup
Install the master and a worker (pin compatible versions), create a master directory, and configure it in `master.cfg` per official docs:

```bash
pip install "buildbot==<pinned>" "buildbot-worker==<pinned>"
buildbot create-master ~/buildbot-master
buildbot start ~/buildbot-master
```

## Configuration and usage
Python in `master.cfg` declares workers, builders, schedulers, and reporters — review it like application code because it defines what runs where:

```python
c = BuildmasterConfig = {}
c['workers'] = [Worker("worker1", "pass", max_builds=5)]
c['builders'] = [util.BuilderConfig(name="build", workernames=["worker1"], builddir="build", factory=factory)]
c['schedulers'] = [schedulers.AnyBranchScheduler(name="all", builderNames=["build"])]
```

## Limitations and trade-offs
- You operate masters, workers, upgrades, and the web UI; hosted CI trades that away for per-minute billing and vendor runner constraints.
- Python-defined pipelines are flexible but bespoke: steps, secrets handling, and caching patterns are yours to build and secure.

## Security and trust
- Workers execute repository code: isolate them in VMs/containers without production credentials, authenticate master/worker connections, and rotate worker passwords.
- Webhooks/change sources must verify signatures; a forged push trigger should never reach privileged release builders.

## Version notes
- Buildbot follows semver for master/worker packages; the exact latest stable release is not pinned — check GitHub releases and pin master/worker versions together.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The buildbot/buildbot repository LICENSE is the GNU General Public License version 2 text. | github.com | 2026-12-11 |
| `ev-002` | Official Buildbot documentation covers masters/workers, master.cfg configuration, schedulers/builders/steps, change sources, reporters, and deployment. | docs.buildbot.net | 2026-12-11 |

**Unknowns:** Latest stable Buildbot release numbers are not pinned here; check buildbot/buildbot releases and pin master/worker versions together.
