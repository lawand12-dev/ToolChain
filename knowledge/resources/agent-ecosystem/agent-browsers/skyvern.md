---
schema_version: "2.0.0"
id: tech:skyvern
record_revision: 2
kind: developer_tool
name: Skyvern
aliases:
- skyvern-ai/skyvern
summary: Open-source AI browser-automation platform that runs LLM and vision workflows for web tasks such as form filling, extraction, and site navigation.
primary_category: agent-ecosystem
subcategory: agent-browsers
tags:
- open-source
- self-hosted
- python
- browser-automation
- web-scraping
maintainer:
  name: Skyvern
  type: company
  url: https://www.skyvern.com
external_ids:
  github_repo: Skyvern-AI/skyvern
  pypi_package: skyvern
links:
  official_site: https://www.skyvern.com
  documentation: https://www.skyvern.com/docs
  repository: https://github.com/Skyvern-AI/skyvern
  changelog: https://github.com/Skyvern-AI/skyvern/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source project is free to self-host; hosted Skyvern Cloud terms are separate.
  status: verified
platforms:
- linux
- macos
- windows
languages:
- Python
software_status:
  state: active
  replaced_by: null
  note: Open-source self-hostable browser automation with a hosted cloud offering; cloud pricing was not pinned here.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.0.58"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2025-02-06"
    - major: '1'
      status: current
      released_at: "2025-11-15"
fit:
  use_when:
  - statement: Your team needs repeatable AI workflows for web tasks such as filling forms, extracting data, or navigating changing sites.
    evidence_ids:
    - ev-002
  - statement: You want to self-host the browser automation service while keeping LLM calls under your own provider keys.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your browser checks are deterministic end-to-end tests that must never depend on LLM or vision-model behaviour.
    evidence_ids:
    - ev-002
  - statement: You cannot accept an additional automation service process plus LLM and vision model costs per workflow.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Natural-language workflows adapt to site changes but cost more per run and need monitoring of model-driven steps.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:playwright
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both drive browsers from code; Skyvern automates tasks with LLMs and vision, Playwright runs deterministic scripted automation.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: "tech:browser-use"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both automate browsers for AI agents; Browser Use provides hosted stealth browser infrastructure while Skyvern runs open-source LLM/vision workflows."
  status: "conditional"
  evidence_ids: ["ev-002", "ev-004"]
- target_id: "tech:notte"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both provide browser automation platforms for AI agents with cloud sessions and agent functions."
  status: "conditional"
  evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_keys
  - outbound_https_to_target_sites
  trust_notes: AI workflows act on live websites; sandbox credentials, confirm consequential submissions, and treat page content as untrusted prompt surface.
evidence:
- id: ev-001
  claim: Skyvern-AI/skyvern is licensed under MIT and provides the open-source Skyvern browser automation platform.
  source_url: https://github.com/Skyvern-AI/skyvern/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Skyvern site and docs describe AI browser workflows that use LLMs and vision to complete web tasks.
  source_url: https://www.skyvern.com/docs
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official Skyvern-AI/skyvern release v1.0.58 confirms latest stable version 1.0.58 published 2026-11-15."
  source_url: https://github.com/Skyvern-AI/skyvern/releases/tag/v1.0.58
  source_tier: "tier1_official_primary"
  version_scope: "1.0.58"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Browser Use documentation describes stealth browser infrastructure and hosted agents for AI browser automation."
  source_url: https://docs.browser-use.com/
  source_tier: "tier1_official_primary"
  version_scope: "rolling"
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official Notte documentation describes browser automation for AI agents with Playwright, Puppeteer, and Browser Use integrations."
  source_url: https://docs.notte.cc/
  source_tier: "tier1_official_primary"
  version_scope: "rolling"
  observed_at: "2026-12-15"
unknowns:
- Hosted Skyvern Cloud pricing and plan limits were not pinned here.
spec:
  interface: browser
  install_methods:
  - pip
  - docker
  primary_workflows:
  - ai_browser_automation
  - form_filling
  - data_extraction
  config_files: []
  ci_integration: null
  offline_capable: false
  lsp_or_ide_support: null
---

# Skyvern

## Overview
Skyvern is an open-source platform for AI-driven browser automation. It combines LLM reasoning with computer vision to carry out web workflows such as form filling, data extraction, and multi-step navigation, and it can be self-hosted or run through Skyvern Cloud.

## When to use
- Your team needs repeatable AI workflows for web tasks such as filling forms, extracting data, or navigating changing sites.
- You want to self-host the browser automation service while keeping LLM calls under your own provider keys.

## When to avoid
- Your browser checks are deterministic end-to-end tests that must never depend on LLM or vision-model behaviour.
- You cannot accept an additional automation service process plus LLM and vision model costs per workflow.

## Installation and setup
Install the Python package or run the Docker deployment described in the official docs, then configure your LLM provider keys:

```bash
pip install skyvern
```

## Configuration and usage
Define a workflow task in natural language, let Skyvern plan and execute the browser steps, and review the recorded steps and outputs before reusing the workflow in production:

```text
Provide LLM provider keys through environment variables; never commit them
```

## Limitations and trade-offs
- Model-driven browsing is adaptive but less predictable than scripted automation, so production workflows need step review, retries, and cost monitoring.

## Security and trust
- AI workflows act on live websites; sandbox credentials, confirm consequential submissions, and treat page content as untrusted prompt surface.

## Version notes
`latest_stable` is pinned to 1.0.58 from the official Skyvern-AI/skyvern release tag.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Skyvern-AI/skyvern is licensed under MIT and provides the open-source Skyvern b | Official primary source | 2026-12-11 |
| `ev-002` | Official Skyvern site and docs describe AI browser workflows that use LLMs and | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
