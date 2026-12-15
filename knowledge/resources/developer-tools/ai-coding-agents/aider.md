---
schema_version: 2.0.0
id: tech:aider
record_revision: 5
kind: developer_tool
name: Aider
aliases:
- aider
- aider-chat
summary: Open-source AI pair-programming tool in the terminal that edits files in Git-aware workflows, builds a repo map for context, and commits changes with your message.
primary_category: developer-tools
subcategory: ai-coding-agents
tags:
- coding-agent
- cli-first
- open-source
- git
maintainer:
  name: Aider-AI
  type: community
  url: https://aider.chat/
external_ids:
  github_repo: Aider-AI/aider
  pypi_package: aider-chat
  purl: pkg:pypi/aider-chat
  context7_id: /Aider-AI/aider
links:
  official_site: https://aider.chat/
  documentation: https://aider.chat/docs/
  repository: https://github.com/Aider-AI/aider
  changelog: https://github.com/Aider-AI/aider/releases
  security_advisories: https://github.com/Aider-AI/aider/security/advisories
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: Apache-2.0 open-source CLI; LLM provider API usage (or local models) is configured and billed by you separately.
  status: verified
  evidence_ids:
  - ev-001
  - ev-002
platforms:
- linux
- macos
- windows
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Mature terminal pair-programming agent; GitHub release tags lag PyPI patch releases.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 0.86.2
  lts: null
  tracked_majors:
  - major: '0'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You pair-program in a terminal and want Git-aware edits with automatic commits and a repo map for context.
    evidence_ids:
    - ev-001
    - ev-003
  - statement: You need a model-agnostic Python agent CLI you can pin (pip/pipx) across hosted or local models.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You want a GUI IDE assistant with inline autocomplete and chat panes.
    evidence_ids:
    - ev-003
  - statement: Repositories must never be auto-committed by agent tooling without review gates.
    evidence_ids:
    - ev-003
  tradeoffs:
  - statement: Surgical Git-integrated edits and model freedom, traded against terminal-only UX and bring-your-own-keys setup.
    evidence_ids:
    - ev-002
    - ev-003
relationships:
- target_id: tech:python
  relation: requires
  source_version_range: null
  target_version_range: null
  conditions: Aider is a Python package (aider-chat on PyPI) run via pip/pipx.
  status: verified
  evidence_ids:
  - ev-002
- target_id: plugin:continue
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both are open-source coding assistants; Aider is a Git-aware terminal CLI, Continue is a VS Code/JetBrains extension.
  status: verified
  evidence_ids:
  - ev-003
- target_id: "tech:git"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Aider integrates with Git and automatically commits changes per official documentation."
  status: "verified"
  evidence_ids: ["ev-004"]
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
  - workspace_filesystem
  - git_invocation
  - llm_provider_api_keys
  trust_notes: Aider edits files and can commit with your Git identity; review diffs/keys, keep provider keys in env/config outside VCS, and disable auto-commits where policy requires.
  advisories:
  - id: GHSA-7w7m-v5vp-w699
    severity: low
    cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:L"
    cvss_score: 6.3
    fixed_in: null
    url: https://osv.dev/vulnerability/GHSA-7w7m-v5vp-w699
  - id: GHSA-hchg-qm84-cj9p
    severity: low
    cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:L"
    cvss_score: 6.3
    fixed_in: null
    url: https://osv.dev/vulnerability/GHSA-hchg-qm84-cj9p
  - id: PYSEC-2026-2335
    severity: null
    cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:L"
    cvss_score: 6.3
    fixed_in: null
    url: https://osv.dev/vulnerability/PYSEC-2026-2335
  - id: PYSEC-2026-2336
    severity: null
    cvss_vector: "CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:L"
    cvss_score: 6.3
    fixed_in: null
    url: https://osv.dev/vulnerability/PYSEC-2026-2336
  advisories_checked_at: "2026-12-11"
evidence:
- id: ev-001
  claim: GitHub repository Aider-AI/aider is Apache-2.0 with latest GitHub release v0.86.0; 50k+ stars at check time.
  source_url: https://github.com/Aider-AI/aider/releases/tag/v0.86.0
  source_tier: tier1_official_primary
  version_scope: 0.86.0
  observed_at: '2026-12-11'
- id: "ev-002"
  claim: "Official Aider-AI/aider release v0.86.2 confirms latest stable version 0.86.2."
  source_url: "https://github.com/Aider-AI/aider/releases/tag/v0.86.2"
  source_tier: "tier1_official_primary"
  version_scope: "0.86.2"
  observed_at: "2026-12-15"
- id: ev-003
  claim: Official site describes Aider as AI pair programming in your terminal, editing files in your repo and committing work.
  source_url: https://aider.chat/
  source_tier: tier1_official_primary
  version_scope: 0.x
  observed_at: '2026-12-11'
- id: "ev-004"
  claim: "Official Aider documentation describes its Git integration: Aider is tightly integrated with git and automatically commits changes."
  source_url: "https://aider.chat/docs/git.html"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- GitHub releases lag PyPI patch releases (v0.86.0 tag vs 0.86.2 on PyPI); pin the PyPI version intended.
spec:
  interface: cli
  install_methods:
  - pip
  - pipx
  primary_workflows:
  - terminal_pair_programming
  - git_aware_editing
  - repo_mapping
  config_files:
  - .aider.conf.yml
  - aider.conf.yml
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: false
---

# Aider

## Overview
Aider is an open-source (Apache-2.0) AI pair-programming tool that runs in the terminal. You add files to a session, describe changes, and Aider edits them, builds a repository map so the model sees relevant context, runs commands you approve, and commits the result to Git with a generated message. It is model-agnostic: hosted APIs and local models are both supported via your own keys.

## When to use
- Git-centric terminal workflows where reviewed, auto-committed diffs are desirable.
- Model-agnostic setups routing to hosted or local LLMs with a pinned Python CLI.

## When to avoid
- GUI editor workflows needing inline completion/chat panes.
- Repos where agents must never write Git history unattended.

## Installation and setup
```bash
pipx install aider-chat==0.86.2
aider --model <your-model>
```

## Configuration and usage
Start `aider` in a Git repository, add files with `/add`, and instruct changes in chat. Configure model/keys in `.aider.conf.yml` or environment variables; review each proposed diff before accepting commits.

## Limitations and trade-offs
- GitHub tags lag PyPI: install from PyPI (0.86.2) rather than assuming the GitHub tag is newest.
- Terminal-only UX; no IDE autocomplete or graphical diff review.

## Security and trust
- Aider runs with your filesystem/Git credentials; inspect diffs and commit messages.
- Keep provider API keys in environment or user config, never committed files.

## Version notes
Latest verified stable is `0.86.2` on PyPI (GitHub release `v0.86.0` is the newest GitHub tag checked; PyPI patch train is ahead).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Apache-2.0; GitHub release v0.86.0 | Aider-AI/aider releases | 2026-12-11 |
| `ev-002` | PyPI latest 0.86.2 | pypi.org/project/aider-chat | 2026-12-11 |
| `ev-003` | Terminal pair-programming purpose | aider.chat | 2026-12-11 |

**Unknowns:** PyPI/GitHub version trains differ; pin explicitly.
