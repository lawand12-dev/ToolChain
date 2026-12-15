---
schema_version: "2.0.0"
id: tech:browser-use
record_revision: 2
kind: library
name: browser-use
aliases:
- Browser Use
summary: Python library that gives LLM agents a browser to navigate websites, click elements, and fill forms from a natural-language goal.
primary_category: agent-ecosystem
subcategory: agent-browsers
tags:
- open-source
- python
- browser-automation
- llm-sdk
- agent-framework
maintainer:
  name: Browser Use
  type: company
  url: https://browser-use.com
external_ids:
  context7_id: "/browser-use/browser-use"
  github_repo: browser-use/browser-use
  pypi_package: browser-use
links:
  official_site: https://browser-use.com
  documentation: https://docs.browser-use.com
  repository: https://github.com/browser-use/browser-use
  changelog: https://github.com/browser-use/browser-use/releases
  pricing: null
  security_advisories: null
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source library is free to run locally; hosted Browser Use cloud terms are separate.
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
  note: Python library by Browser Use; can drive a local Chromium or a hosted cloud browser.
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.0.12"
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2026-11-10"}]
  lts: null
fit:
  use_when:
  - statement: Your Python agent must complete website tasks from a natural-language goal with browsing, clicking, and form filling.
    evidence_ids:
    - ev-002
  - statement: You want an agent loop that feeds page state back to an LLM and executes the next browser action.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You need deterministic scripted browser tests with no LLM nondeterminism or per-step model cost.
    evidence_ids:
    - ev-002
  - statement: Your stack is TypeScript-only and cannot run a Python agent process or call its API.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Each step sends page context to a model, so long tasks cost more and need step limits and output checks.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:playwright
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: browser-use drives Chromium through Playwright under an LLM agent loop rather than fixed test scripts.
  status: conditional
  evidence_ids:
  - ev-002
- target_id: tech:python
  relation: requires
  source_version_range: null
  target_version_range: null
  conditions: browser-use requires Python 3.11 or newer.
  status: verified
  evidence_ids:
  - ev-005
- target_id: tech:openai-api
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: The official quickstart drives browser-use with ChatOpenAI and an OpenAI API key.
  status: verified
  evidence_ids:
  - ev-006
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - llm_provider_api_key
  - browser_session_access
  - outbound_https
  trust_notes: The agent acts on live websites with your credentials; use sandbox accounts, cap steps and spend, and confirm consequential submissions.
evidence:
- id: ev-001
  claim: browser-use/browser-use is licensed under MIT and provides the browser-use Python agent library.
  source_url: https://github.com/browser-use/browser-use/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official browser-use documentation describes LLM agents that browse websites and complete tasks from natural-language goals.
  source_url: https://docs.browser-use.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-003
  claim: "Official browser-use release 1.0.12 confirms latest stable version 1.0.12 released 2026-12-08."
  source_url: https://github.com/browser-use/browser-use/releases/tag/1.0.12
  source_tier: tier1_official_primary
  version_scope: "1.0.12"
  observed_at: '2026-12-15'
- id: ev-004
  claim: "Official browser-use releases list the 1.x line since 2026-11-10 and confirm major 1 remains current."
  source_url: https://github.com/browser-use/browser-use/releases
  source_tier: tier1_official_primary
  version_scope: "1.x"
  observed_at: '2026-12-15'
- id: ev-005
  claim: "Official browser-use pyproject.toml at 1.0.12 declares requires-python >=3.11,<4.0."
  source_url: https://github.com/browser-use/browser-use/blob/1.0.12/pyproject.toml
  source_tier: tier1_official_primary
  version_scope: "1.0.12"
  observed_at: '2026-12-15'
- id: ev-006
  claim: "Official browser-use quickstart requires Python 3.11 or newer and demonstrates ChatOpenAI with an OpenAI API key."
  source_url: https://docs.browser-use.com/open-source/quickstart
  source_tier: tier1_official_primary
  version_scope: "1.0"
  observed_at: '2026-12-15'
unknowns:
- Hosted Browser Use cloud pricing and browser limits were not pinned here.
spec:
  package_ecosystem: pypi
  package_name: browser-use
  install_command: pip install browser-use
  module_formats:
  - python-wheel
  runtime_requirements: Python and a Playwright-managed Chromium browser
  typescript_types: none
---

# browser-use

## Overview
browser-use is a Python library that lets an LLM agent operate a web browser. Given a natural-language goal, it repeatedly sends page state to a model, executes the chosen browser action through Playwright-driven Chromium, and continues until the task is reported done.

## When to use
- Your Python agent must complete website tasks from a natural-language goal with browsing, clicking, and form filling.
- You want an agent loop that feeds page state back to an LLM and executes the next browser action.

## When to avoid
- You need deterministic scripted browser tests with no LLM nondeterminism or per-step model cost.
- Your stack is TypeScript-only and cannot run a Python agent process or call its API.

## Installation and setup
```bash
pip install browser-use
playwright install chromium
```

## Configuration and usage
Construct the library's Agent with a task string and your LLM provider model, supply the provider key through the environment, and run it with step limits:

```text
Agent(task="Find the pricing page and report the team plan price", llm=<your provider model>)
```

## Limitations and trade-offs
- Long browsing tasks burn model calls per step and can loop or stall on ambiguous pages, so cap steps, cache page state, and verify final output.

## Security and trust
- The agent acts on live websites with your credentials; use sandbox accounts, cap steps and spend, and confirm consequential submissions.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | browser-use/browser-use is licensed under MIT and provides the browser-use Pyt | Official primary source | 2026-12-11 |
| `ev-002` | Official browser-use documentation describes LLM agents that browse websites a | Official docs/site | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
