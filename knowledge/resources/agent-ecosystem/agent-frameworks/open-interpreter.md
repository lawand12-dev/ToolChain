---
schema_version: "2.0.0"
id: tech:open-interpreter
record_revision: 3
kind: framework
name: Open Interpreter
aliases: []
summary: "Open-source natural-language computer interface that lets an LLM run code and shell commands on your machine from a terminal chat session."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [open-source, python, coding-agent, cli-first, llm-sdk]
maintainer:
  name: Open Interpreter contributors
  type: community
  url: https://www.openinterpreter.com
external_ids:
  github_repo: openinterpreter/open-interpreter
  pypi_package: open-interpreter
links:
  official_site: https://www.openinterpreter.com
  documentation: https://docs.openinterpreter.com
  repository: https://github.com/openinterpreter/open-interpreter
  changelog: https://github.com/openinterpreter/open-interpreter/releases
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: unknown
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 licensed open-source coding agent repository per official GitHub repository (now openinterpreter/openinterpreter)."
  status: verified
platforms: [linux, macos, windows]
languages: ["Python"]
software_status:
  state: active
  replaced_by: null
  note: "Python natural-language computer interface; exact latest version and license were not pinned here, so no SPDX identifier is claimed."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "0.4.3"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-07-14"
fit:
  use_when:
  - statement: You want a ready terminal agent that turns natural-language requests into code and shell commands on your own machine.
    evidence_ids: ["ev-002"]
  - statement: You need a conversational way to analyse data files and run Python interactively with an LLM in the loop.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You are embedding an agent loop in a product service and need a programmatic SDK rather than an interactive CLI.
    evidence_ids: ["ev-002"]
  - statement: Code must never execute on a developer machine without an isolated sandbox and command-by-command confirmation.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Immediate natural-language control of a real computer, at the cost of running LLM-generated code locally and reviewing every command.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:openai-agents-sdk
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both drive LLM tool/code execution; Open Interpreter is a ready interactive computer CLI, the OpenAI Agents SDK is a library for building your own agents.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:python"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Install the Python Open Interpreter via pip and use it from Python with from interpreter import interpreter."
  status: "verified"
  evidence_ids: ["ev-006"]
- target_id: "tech:ollama"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Point Open Interpreter at a local Ollama OpenAI-compatible server via api_base, or use local mode."
  status: "verified"
  evidence_ids: ["ev-007"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [llm_provider_api_keys, shell_execution, filesystem_write]
  trust_notes: "The agent proposes and runs shell/Python code with your user permissions; use confirmation settings, work in a disposable directory or VM, and never let it loose on production data."
evidence:
- id: ev-001
  claim: The official Open Interpreter site presents a natural-language computer interface for running code from chat.
  source_url: https://www.openinterpreter.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Open Interpreter documentation describes installing the interpreter CLI and running tasks in Python and shell from natural language.
  source_url: https://docs.openinterpreter.com
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "The endolith/open-interpreter releases page publishes releases for the community-maintained Python continuation of Open Interpreter, which the canonical openinterpreter/openinterpreter README identifies as where the original Python project lives on."
  source_url: "https://github.com/endolith/open-interpreter/releases"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Canonical openinterpreter/openinterpreter LICENSE contains Apache-2.0 text; original URL redirects here and README notes the Python project lives on at endolith/open-interpreter."
  source_url: "https://raw.githubusercontent.com/openinterpreter/openinterpreter/main/LICENSE"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: ev-005
  claim: "Official pricing page states: Apache-2.0 licensed open-source coding agent repository per official GitHub repository (now openinterpreter/openinterpreter). (accessed 2026-12-12)."
  source_url: https://github.com/openinterpreter/open-interpreter
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-006"
  claim: "Community-maintained Python Open Interpreter README states it lets LLMs run code and shell commands locally including Python, installs via pip, and provides a Python package used as from interpreter import interpreter."
  source_url: "https://raw.githubusercontent.com/endolith/open-interpreter/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-007"
  claim: "Community-maintained Python Open Interpreter README describes running locally against OpenAI-compatible servers including Ollama, LM Studio and Jan.ai via api_base, or with --local."
  source_url: "https://raw.githubusercontent.com/endolith/open-interpreter/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- License SPDX identifier was not pinned here (MIT was not evidenced in this verification), so license.spdx is null rather than guessed.
spec:
  domain: natural_language_computer_interface
  primary_languages: [Python]
  rendering_or_execution_model: Interactive LLM-driven code and shell execution in a terminal session
  install_command: pip install open-interpreter
  routing_model: null
  deployment_targets: [local]
  built_in_capabilities: [tool_use, code_execution, shell_execution]
  starter_cli: interpreter
---

# Open Interpreter

## Overview
Open Interpreter is a natural-language interface to a computer: you describe a task in chat, and it writes and runs Python, shell, and other code on your machine, iteratively, until the task is done. It is aimed at interactive data analysis and ad-hoc computer tasks rather than embedding in a product.

This record pins the openinterpreter/open-interpreter CLI. Agent SDKs for building your own embedded agents are a different shape: library versus finished interactive tool.

## When to use
- You want a ready terminal agent that turns natural-language requests into code and shell commands on your own machine.
- You need a conversational way to analyse data files and run Python interactively with an LLM in the loop.

## When to avoid
- You are embedding an agent loop in a product service and need a programmatic SDK rather than an interactive CLI.
- Code must never execute on a developer machine without an isolated sandbox and command-by-command confirmation.

## Installation and setup
Install the CLI from PyPI into your Python environment, then configure an LLM provider key per the official docs:

```bash
pip install open-interpreter
```

## Configuration and usage
Start the interpreter and describe the task; approve generated code before it runs per your confirmation settings:

```bash
interpreter  # then describe the task in chat per official docs
```

## Limitations and trade-offs
- Interactive local execution is the product: generated commands are powerful and must be reviewed.
- No SPDX license is claimed in this record: MIT was not evidenced during this verification, so `license.spdx` stays null.

## Security and trust
- The agent proposes and runs shell/Python code with your user permissions; use confirmation settings, work in a disposable directory or VM, and never let it loose on production data.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check PyPI or the repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The official Open Interpreter site presents a natural-language comput | Official primary source | 2026-12-11 |
| `ev-002` | Official Open Interpreter documentation describes installing the inter | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check PyPI or repository releases.
