---
schema_version: "2.0.0"
id: tech:pipecat
record_revision: 2
kind: framework
name: Pipecat
aliases: []
summary: "Open-source Python framework for realtime voice and multimodal AI agents, composing speech, LLM, and transport pipelines from Daily."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [open-source, python, agent-framework, llm-sdk]
maintainer:
  name: Daily
  type: company
  url: https://pipecat.ai
external_ids:
  github_repo: pipecat-ai/pipecat
  pypi_package: pipecat-ai
links:
  official_site: https://pipecat.ai
  documentation: https://docs.pipecat.ai
  repository: https://github.com/pipecat-ai/pipecat
  changelog: https://github.com/pipecat-ai/pipecat/blob/main/CHANGELOG.md
  pricing: null
  security_advisories: null
license:
  spdx: BSD-2-Clause
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "BSD-2-Clause licensed open-source framework is free to run with your own provider keys and transport."
  status: verified
platforms: [linux, macos, windows]
languages: ["Python"]
software_status:
  state: active
  replaced_by: null
  note: "Python realtime voice/multimodal framework maintained by Daily and the community; exact latest version was not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.18.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2024-05-13"
    - major: '1'
      status: current
      released_at: "2026-04-14"
fit:
  use_when:
  - statement: You are building a realtime voice or multimodal agent as a composable pipeline of frames and services in Python.
    evidence_ids: ["ev-002"]
  - statement: You need transport flexibility (WebRTC, telephony, WebSocket) around your own speech and LLM providers.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You want a fully hosted voice platform with managed telephony instead of a pipeline framework you operate.
    evidence_ids: ["ev-002"]
  - statement: Your agent is text-only and needs no realtime media pipeline.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Pipeline composability and transport choice trade against assembling and operating each provider and media stage yourself.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:livekit
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both support realtime voice agents; Pipecat is a transport-agnostic Python pipeline framework, LiveKit centres its own WebRTC platform and Agents SDK.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:python"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "Pipecat is a Python framework whose agents are built as composable Python pipelines."
  status: "verified"
  evidence_ids: ["ev-002", "ev-004"]
- target_id: "tech:webrtc"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Pipecat voice agents run over WebRTC transports for realtime audio interaction."
  status: "conditional"
  evidence_ids: ["ev-002", "ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [llm_provider_api_keys, speech_provider_credentials, outbound_https]
  trust_notes: "Voice pipelines process live audio and invoke tools with your credentials; scope provider keys, disclose AI/recording use as required, and review tool actions."
evidence:
- id: ev-001
  claim: pipecat-ai/pipecat is licensed under BSD-2-Clause and describes an open-source framework for voice and multimodal agents.
  source_url: https://github.com/pipecat-ai/pipecat/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Pipecat documentation describes building realtime voice and multimodal agents as composable Python pipelines.
  source_url: https://docs.pipecat.ai
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official pipecat-ai/pipecat release v1.18.0 confirms latest stable version 1.18.0."
  source_url: "https://github.com/pipecat-ai/pipecat/releases/tag/v1.18.0"
  source_tier: "tier1_official_primary"
  version_scope: "1.18.0"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official Python site describes Python as a programming language that lets you work quickly and integrate systems effectively."
  source_url: "https://www.python.org/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official WebRTC site describes WebRTC technologies for real-time communication in browsers and apps."
  source_url: "https://webrtc.org/"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Additional plan, pricing, and limit details were not pinned here.
spec:
  domain: realtime_voice_agent_framework
  primary_languages: [Python]
  rendering_or_execution_model: Realtime voice and multimodal pipelines processed in Python
  install_command: pip install pipecat-ai
  routing_model: null
  deployment_targets: [local, cloud]
  built_in_capabilities: [tool_use, realtime_voice, workflow_orchestration]
  starter_cli: null
---

# Pipecat

## Overview
Pipecat is an open-source Python framework, maintained by Daily and the community, for realtime voice and multimodal AI applications. Applications compose frame-processing pipelines for speech recognition, LLM reasoning, speech synthesis, and tools, and attach them to transports such as WebRTC, telephony, or WebSocket.

This record pins the pipecat-ai/pipecat framework. Hosted voice platforms and LiveKit's own Agents SDK are separate products and alternatives.

## When to use
- You are building a realtime voice or multimodal agent as a composable pipeline of frames and services in Python.
- You need transport flexibility (WebRTC, telephony, WebSocket) around your own speech and LLM providers.

## When to avoid
- You want a fully hosted voice platform with managed telephony instead of a pipeline framework you operate.
- Your agent is text-only and needs no realtime media pipeline.

## Installation and setup
Install the framework from PyPI into your Python project environment, with your speech and LLM provider packages/keys added per the docs:

```bash
pip install pipecat-ai
```

## Configuration and usage
Assemble a pipeline and run it behind your chosen transport per the official quickstart:

```text
python bot.py  # pipeline: transport -> speech -> LLM -> speech synthesis per official docs
```

## Limitations and trade-offs
- You operate transports and every speech/LLM provider; Pipecat supplies the pipeline framework, not hosted telephony.
- Pipeline behaviour, latency, and interruption handling depend on your chosen services and configuration.

## Security and trust
- Voice pipelines process live audio and invoke tools with your credentials; scope provider keys, disclose AI/recording use as required, and review tool actions.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | pipecat-ai/pipecat is licensed under BSD-2-Clause and describes an open- | Official primary source | 2026-12-11 |
| `ev-002` | Official Pipecat documentation describes building realtime voice and mul | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
