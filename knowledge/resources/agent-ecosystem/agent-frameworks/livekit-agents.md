---
schema_version: "2.0.0"
id: tech:livekit-agents
record_revision: 3
kind: framework
name: LiveKit Agents
aliases: []
summary: "Open-source framework for building realtime voice AI agents over LiveKit WebRTC sessions, with speech, LLM, and tool pipelines in Python."
primary_category: agent-ecosystem
subcategory: agent-frameworks
tags: [open-source, python, agent-framework, llm-sdk]
maintainer:
  name: LiveKit
  type: company
  url: https://livekit.io
external_ids:
  github_repo: livekit/agents
  pypi_package: livekit-agents
links:
  official_site: https://livekit.io
  documentation: https://docs.livekit.io/agents
  repository: https://github.com/livekit/agents
  changelog: https://github.com/livekit/agents/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache-2.0 licensed open-source framework is free to run; LiveKit Cloud or your own LiveKit deployment is billed separately."
  status: verified
platforms: [linux, macos, windows]
languages: ["Python"]
software_status:
  state: active
  replaced_by: null
  note: "Python realtime voice-agent framework from LiveKit; exact latest version was not pinned here."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "1.9.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-11-14"
    - major: '1'
      status: current
      released_at: "2025-04-10"
fit:
  use_when:
  - statement: You are building a realtime voice agent that talks over WebRTC with speech-to-text, LLM, and text-to-speech stages.
    evidence_ids: ["ev-002"]
  - statement: You already use LiveKit rooms and media transport and want agents as first-class participants.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You want a fully hosted voice-agent platform with telephony numbers and dashboards managed for you.
    evidence_ids: ["ev-002"]
  - statement: Your agent is text-only and needs no realtime audio pipeline.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: A media-pipeline framework gives low-level realtime control, at the cost of operating LiveKit infrastructure and each speech provider yourself.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:livekit
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: LiveKit Agents workers join LiveKit rooms and media sessions provided by the LiveKit platform.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:python"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "LiveKit Agents is installed with pip and its examples are Python modules importing livekit.agents."
  status: "verified"
  evidence_ids: ["ev-004"]
- target_id: "tech:openai-api"
  relation: "integrates_with"
  source_version_range: null
  target_version_range: null
  conditions: "LiveKit Agents provides an OpenAI plugin (livekit.plugins.openai) for LLM inference."
  status: "verified"
  evidence_ids: ["ev-005"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [llm_provider_api_keys, livekit_credentials, outbound_https]
  trust_notes: "Voice agents process live audio and call tools with your credentials; scope LiveKit tokens, disclose recording/AI use as required, and review tool calls on calls."
evidence:
- id: ev-001
  claim: livekit/agents is licensed under Apache-2.0 and provides the LiveKit Agents framework for realtime voice AI.
  source_url: https://github.com/livekit/agents/blob/main/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official LiveKit Agents documentation describes building realtime voice agents with speech, LLM, and tool pipelines.
  source_url: https://docs.livekit.io/agents
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official livekit/agents release livekit-agents@1.9.2 confirms latest stable version 1.9.2."
  source_url: "https://github.com/livekit/agents/releases/tag/livekit-agents%401.9.2"
  source_tier: "tier1_official_primary"
  version_scope: "1.9.2"
  observed_at: "2026-12-15"
- id: "ev-004"
  claim: "Official LiveKit Agents README installs the Agents library with pip extras and shows Python agent code importing from livekit.agents."
  source_url: "https://github.com/livekit/agents"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official LiveKit Agents README shows installing the openai plugin extra and constructing llm=openai.LLM(...) from livekit.plugins."
  source_url: "https://github.com/livekit/agents"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Additional plan, pricing, and limit details were not pinned here.
spec:
  domain: realtime_voice_agent_framework
  primary_languages: [Python]
  rendering_or_execution_model: Realtime voice agents over WebRTC media sessions executed in Python
  install_command: pip install livekit-agents
  routing_model: null
  deployment_targets: [local, cloud]
  built_in_capabilities: [tool_use, realtime_voice, workflow_orchestration]
  starter_cli: null
---

# LiveKit Agents

## Overview
LiveKit Agents is LiveKit's open-source framework for building realtime voice AI agents. Applications compose speech-to-text, LLM, text-to-speech, and tool stages into an agent worker that joins LiveKit WebRTC rooms as a participant and converses in realtime.

This record pins the livekit/agents framework itself. Hosted LiveKit Cloud media infrastructure is the separate LiveKit platform record, and hosted voice platforms such as Vapi are alternatives.

## When to use
- You are building a realtime voice agent that talks over WebRTC with speech-to-text, LLM, and text-to-speech stages.
- You already use LiveKit rooms and media transport and want agents as first-class participants.

## When to avoid
- You want a fully hosted voice-agent platform with telephony numbers and dashboards managed for you.
- Your agent is text-only and needs no realtime audio pipeline.

## Installation and setup
Install the framework from PyPI into your Python project environment, and configure LiveKit credentials plus your speech/LLM providers:

```bash
pip install livekit-agents
```

## Configuration and usage
Run your agent worker per the official quickstart; it connects to a LiveKit room when a participant joins:

```text
python agent.py console  # local console/dev session per official LiveKit docs
```

## Limitations and trade-offs
- You operate the LiveKit deployment (or pay for LiveKit Cloud) and each speech/LLM provider separately.
- Realtime audio quality and latency depend on your media pipeline and providers, not only on the framework.

## Security and trust
- Voice agents process live audio and call tools with your credentials; scope LiveKit tokens, disclose recording/AI use as required, and review tool calls on calls.

## Version notes
Recorded with `latest_stable: null`: no exact stable version was pinned during verification, so none is invented. Check the official package/repository releases before budgeting an upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | livekit/agents is licensed under Apache-2.0 and provides the LiveKit Age | Official primary source | 2026-12-11 |
| `ev-002` | Official LiveKit Agents documentation describes building realtime voice  | Official primary source | 2026-12-11 |

**Unknowns:** Exact latest stable version was not pinned during this verification; check the official package or repository releases.
