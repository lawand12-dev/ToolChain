---
schema_version: 2.0.0
id: skill:marketing-skills
record_revision: 2
kind: agent_skill
name: Marketing Skills
aliases:
- coreyhaines31/marketingskills
summary: Marketing agent skills for CRO, copywriting, SEO, analytics, and growth engineering, installable via npx skills.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- llm
- open-source
- markdown
maintainer:
  name: Corey Haines
  type: individual
  url: https://corey.co
external_ids:
  github_repo: coreyhaines31/marketingskills
links:
  official_site: null
  documentation: https://github.com/coreyhaines31/marketingskills/blob/main/README.md
  repository: https://github.com/coreyhaines31/marketingskills
  changelog: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed public skill collection.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- cross-platform
languages:
- Markdown
software_status:
  state: active
  replaced_by: null
  note: Community collection by Corey Haines; no version recorded during verification.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: 2.14.59
  lts: null
  tracked_majors:
  - major: "2"
    status: "current"
    released_at: null
fit:
  use_when:
  - statement: Your agent needs marketing CRO, copywriting, SEO, or analytics workflows.
    evidence_ids:
    - ev-001
  avoid_when:
  - statement: You need engineering skills; this pack is marketing-specialized.
    evidence_ids:
    - ev-001
  tradeoffs:
  - statement: 'Single-author pack: coherent voice, but review claims against your own analytics.'
    evidence_ids:
    - ev-001
relationships:
- target_id: resource:agentskills-spec
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Repository ships SKILL.md skills against the agentskills.io format.
  status: verified
  evidence_ids:
  - ev-001
- target_id: skill:anthropic-skills
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Same SKILL.md ecosystem as Anthropic's reference skills; complementary curated packs.
  status: verified
  evidence_ids:
  - ev-001
- target_id: "tech:claude-code"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "The skills in this collection are packaged for use with Claude Code and compatible agent harnesses."
  status: "verified"
  evidence_ids: ["ev-001"]
security:
  execution_model: prompt_instructions
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Skills execute with agent permissions; review each SKILL.md and any bundled script before global install and pin a commit hash for team rollouts.
evidence:
- id: ev-001
  claim: README presents marketing skills for Claude Code and AI agents (CRO, copywriting, SEO, analytics, growth) and documents `npx skills add coreyhaines31/marketingskills`.
  source_url: https://github.com/coreyhaines31/marketingskills/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: ev-002
  claim: GitHub repository metadata shows MIT license for coreyhaines31/marketingskills.
  source_url: https://github.com/coreyhaines31/marketingskills
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official coreyhaines31/marketingskills LICENSE file presents the MIT terms governing the project codebase."
  source_url: "https://github.com/coreyhaines31/marketingskills/blob/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Skills that connect marketing accounts use scoped credentials per the repo's tool-connection workflow; audit before granting access.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  trigger_summary: 'Marketing tasks: CRO, copywriting, SEO, analytics, or growth engineering help.'
  has_executable_scripts: true
  install_command: npx skills add coreyhaines31/marketingskills
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Marketing Skills

## Overview
Marketing Skills (`coreyhaines31/marketingskills`) is Corey Haines's collection of AI agent skills for technical marketers and founders: conversion rate optimization, copywriting, SEO, analytics, and growth engineering. Skills install directly with the `skills` CLI, individually or all at once.

## When to use
- Landing-page, email, SEO, and analytics work inside a coding agent.
- Installing single skills (e.g. `cro`, `copywriting`) à la carte with `--skill`.

## When to avoid
- Connecting real marketing accounts without the repo's scoped-credential workflow.
- Treating marketing playbooks as a substitute for your own funnel data.

## Installation and setup
Install all skills, or list/pick individual ones:

```bash
npx skills add coreyhaines31/marketingskills
# individual skills, e.g.:
npx skills add coreyhaines31/marketingskills --skill cro copywriting
```

## Configuration and usage
Use `--list` to inspect the catalog, and `-a claude-code` to target a specific agent. Tool-connection workflows for reading marketing accounts live in the repo's tools/SETUP.md.

## Limitations and trade-offs
- Marketing-specialized; no engineering or data-platform skills.
- Account-connecting skills need credential scoping review.

## Security and trust
- Review any tool-connection skill before granting account access; prefer read-only scopes.
- Pin a commit for shared team installs.

## Version notes
Recorded as `unversioned` with no `latest_stable`: no GitHub release version was recorded during verification, so none is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | README presents marketing skills for Claude Code and AI agents (CRO, copywriting, SEO, analytics, growth) and documents `npx skills add coreyhaines31/marketingskills`. | github.com/coreyhaines31/marketingskills/blob/main/README.md | 2026-12-11 |
| `ev-002` | GitHub repository metadata shows MIT license for coreyhaines31/marketingskills. | github.com/coreyhaines31/marketingskills | 2026-12-11 |

**Unknowns:** Skills that connect marketing accounts use scoped credentials per the repo's tool-connection workflow; audit before granting access.
